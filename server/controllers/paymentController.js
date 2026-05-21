import Stripe from 'stripe';
import { pool } from '../utils/db.js';
import { Product, Order, User } from '../models/index.js';
import { NotFoundError, AppError } from '../utils/errors.js';

const stripe = process.env.STRIPE_SECRET_KEY
  ? new Stripe(process.env.STRIPE_SECRET_KEY)
  : null;

class PaymentController {
  static async createPaymentIntent(req, res, next) {
    if (!stripe) return res.status(500).json({ error: 'Stripe not configured' });
    const conn = await pool.getConnection();
    try {
      const { items, notes, delivery } = req.body;
      const userId = req.user.id;

      await conn.beginTransaction();

      const productIds = items.map((item) => item.product_id);
      const products = await Product.findByIds(productIds);

      if (products.length !== productIds.length) {
        throw new AppError('One or more products are not available', 400);
      }

      const priceMap = Object.fromEntries(products.map((p) => [p.id, p.price]));

      const totalPrice = items.reduce((sum, item) => {
        return sum + priceMap[item.product_id] * item.quantity;
      }, 0);

      if (totalPrice <= 0) {
        throw new AppError('Order total must be greater than zero', 400);
      }

      const amountInCents = Math.round(totalPrice * 100);

      const paymentIntent = await stripe.paymentIntents.create({
        amount: amountInCents,
        currency: 'usd',
        automatic_payment_methods: { enabled: true },
        metadata: {
          userId: String(userId),
          itemCount: String(items.length),
        },
      });

      const orderId = await Order.create({
        userId,
        totalPrice,
        notes,
        delivery,
        paymentIntentId: paymentIntent.id,
        paymentStatus: 'processing',
      });

      await Order.addItems(
        orderId,
        items.map((item) => ({
          product_id: item.product_id,
          quantity: item.quantity,
          unit_price: priceMap[item.product_id],
        }))
      );

      await conn.commit();

      res.status(201).json({
        clientSecret: paymentIntent.client_secret,
        orderId,
        totalPrice,
      });
    } catch (error) {
      await conn.rollback();
      next(error);
    } finally {
      conn.release();
    }
  }

  static async confirmPayment(req, res, next) {
    try {
      const { orderId } = req.body;
      const userId = req.user.id;

      const order = await Order.findByIdAndUser(orderId, userId);
      if (!order) {
        throw new NotFoundError('Order');
      }

      if (!order.payment_intent_id) {
        throw new AppError('No payment intent found for this order', 400);
      }

      const paymentIntent = await stripe.paymentIntents.retrieve(order.payment_intent_id);

      if (paymentIntent.status === 'succeeded') {
        await Order.updatePaymentStatus(orderId, 'succeeded');
        await PaymentController._recordPayment({
          orderId,
          userId,
          stripePaymentId: paymentIntent.id,
          amount: order.total_price,
          currency: 'usd',
          status: 'succeeded',
          paymentMethod: paymentIntent.payment_method_types?.[0] ?? null,
          receiptUrl: paymentIntent.latest_charge
            ? `https://dashboard.stripe.com/receipts/${paymentIntent.latest_charge}`
            : null,
        });

        const starsEarned = Math.floor(order.total_price * 2);
        await User.updateStars(userId, starsEarned);

        return res.json({
          success: true,
          orderId,
          totalPrice: order.total_price,
          starsEarned,
          message: 'Payment confirmed successfully',
        });
      }

      res.json({
        success: false,
        status: paymentIntent.status,
        message: `Payment status: ${paymentIntent.status}`,
      });
    } catch (error) {
      next(error);
    }
  }

  static async webhook(req, res, next) {
    const sig = req.headers['stripe-signature'];
    let event;

    try {
      event = stripe.webhooks.constructEvent(req.body, sig, process.env.STRIPE_WEBHOOK_SECRET);
    } catch (err) {
      return next(new AppError(`Webhook signature verification failed: ${err.message}`, 400));
    }

    try {
      switch (event.type) {
        case 'payment_intent.succeeded': {
          const paymentIntent = event.data.object;
          await PaymentController._handlePaymentSuccess(paymentIntent);
          break;
        }
        case 'payment_intent.payment_failed': {
          const paymentIntent = event.data.object;
          await PaymentController._handlePaymentFailure(paymentIntent);
          break;
        }
        case 'charge.refunded': {
          const charge = event.data.object;
          await PaymentController._handleRefund(charge);
          break;
        }
        default:
          break;
      }

      res.json({ received: true });
    } catch (error) {
      next(error);
    }
  }

  static async _handlePaymentSuccess(paymentIntent) {
    const conn = await pool.getConnection();
    try {
      await conn.beginTransaction();

      const [orders] = await conn.query(
        'SELECT id, user_id, total_price FROM orders WHERE payment_intent_id = ?',
        [paymentIntent.id]
      );

      if (orders.length === 0) return;

      const order = orders[0];

      await conn.query('UPDATE orders SET payment_status = ?, status = ? WHERE id = ?', [
        'succeeded',
        'preparing',
        order.id,
      ]);

      await conn.query(
        `INSERT INTO payments (order_id, user_id, stripe_payment_id, amount, currency, status, payment_method, receipt_url)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          order.id,
          order.user_id,
          paymentIntent.id,
          order.total_price,
          'usd',
          'succeeded',
          paymentIntent.payment_method_types?.[0] ?? null,
          paymentIntent.latest_charge
            ? `https://dashboard.stripe.com/receipts/${paymentIntent.latest_charge}`
            : null,
        ]
      );

      const starsEarned = Math.floor(order.total_price * 2);
      await User.updateStars(order.user_id, starsEarned);

      await conn.commit();
    } catch (error) {
      await conn.rollback();
      throw error;
    } finally {
      conn.release();
    }
  }

  static async _handlePaymentFailure(paymentIntent) {
    const conn = await pool.getConnection();
    try {
      await conn.query('UPDATE orders SET payment_status = ? WHERE payment_intent_id = ?', [
        'failed',
        paymentIntent.id,
      ]);
    } finally {
      conn.release();
    }
  }

  static async _handleRefund(charge) {
    const conn = await pool.getConnection();
    try {
      await conn.query(`UPDATE payments SET status = 'refunded' WHERE stripe_payment_id = ?`, [
        charge.payment_intent,
      ]);
      await conn.query(
        `UPDATE orders SET payment_status = 'refunded' WHERE payment_intent_id = ?`,
        [charge.payment_intent]
      );
    } finally {
      conn.release();
    }
  }

  static async _recordPayment({
    orderId,
    userId,
    stripePaymentId,
    amount,
    currency,
    status,
    paymentMethod,
    receiptUrl,
  }) {
    await pool.query(
      `INSERT INTO payments (order_id, user_id, stripe_payment_id, amount, currency, status, payment_method, receipt_url)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [orderId, userId, stripePaymentId, amount, currency, status, paymentMethod, receiptUrl]
    );
  }

  static async getPaymentStatus(req, res, next) {
    try {
      const { orderId } = req.params;
      const userId = req.user.id;

      const [rows] = await pool.query(
        `SELECT o.id, o.total_price, o.payment_status, o.payment_intent_id,
                p.stripe_payment_id, p.receipt_url, p.payment_method
         FROM orders o
         LEFT JOIN payments p ON p.order_id = o.id
         WHERE o.id = ? AND o.user_id = ?`,
        [orderId, userId]
      );

      if (rows.length === 0) {
        throw new NotFoundError('Order');
      }

      res.json(rows[0]);
    } catch (error) {
      next(error);
    }
  }
}

export { PaymentController };
