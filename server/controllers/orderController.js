import { pool } from '../utils/db.js';
import { Product, Order, User } from '../models/index.js';
import { NotFoundError, AppError } from '../utils/errors.js';

// Order Controller - handles order-related business logic
class OrderController {
  static async createOrder(req, res, next) {
    const conn = await pool.getConnection();
    try {
      await conn.beginTransaction();

      const { items, notes } = req.body;
      const userId = req.user.id;

      // Validate and get product prices
      const productIds = items.map((item) => item.product_id);
      const products = await Product.findByIds(productIds);

      if (products.length !== productIds.length) {
        throw new AppError('One or more products are not available', 400);
      }

      const priceMap = Object.fromEntries(products.map((p) => [p.id, p.price]));

      // Calculate total price
      const totalPrice = items.reduce((sum, item) => {
        return sum + priceMap[item.product_id] * item.quantity;
      }, 0);

      // Create order
      const orderId = await Order.create({ userId, totalPrice, notes });

      // Add order items
      await Order.addItems(
        orderId,
        items.map((item) => ({
          product_id: item.product_id,
          quantity: item.quantity,
          unit_price: priceMap[item.product_id],
        }))
      );

      // Award stars (2 stars per $1 spent)
      const starsEarned = Math.floor(totalPrice * 2);
      await User.updateStars(userId, starsEarned);

      await conn.commit();

      res.status(201).json({ orderId, totalPrice, starsEarned });
    } catch (error) {
      await conn.rollback();
      next(error);
    } finally {
      conn.release();
    }
  }

  static async getUserOrders(req, res, next) {
    try {
      const orders = await Order.findByUserId(req.user.id);
      res.json(orders);
    } catch (error) {
      next(error);
    }
  }

  static async getOrderById(req, res, next) {
    try {
      const order = await Order.findByIdAndUser(req.params.id, req.user.id);
      if (!order) {
        throw new NotFoundError('Order');
      }
      res.json(order);
    } catch (error) {
      next(error);
    }
  }

  static async cancelOrder(req, res, next) {
    try {
      const cancelled = await Order.cancel(req.params.id, req.user.id);
      if (!cancelled) {
        throw new AppError(
          'Cannot cancel this order. It may already be processed or completed.',
          400
        );
      }
      res.json({ message: 'Order cancelled successfully' });
    } catch (error) {
      next(error);
    }
  }
}

export { OrderController };
