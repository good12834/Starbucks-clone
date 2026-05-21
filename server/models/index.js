import { pool } from '../utils/db.js';

// User Model - handles all database operations for users
class User {
  static async create({ name, email, password }) {
    const [result] = await pool.query(
      'INSERT INTO users (name, email, password) VALUES (?, ?, ?)',
      [name, email, password]
    );
    return result.insertId;
  }

  static async findByEmail(email) {
    const [rows] = await pool.query('SELECT * FROM users WHERE email = ?', [email]);
    return rows[0];
  }

  static async findById(id) {
    const [rows] = await pool.query('SELECT * FROM users WHERE id = ?', [id]);
    return rows[0];
  }

  static async updateStars(id, stars) {
    await pool.query('UPDATE users SET stars = stars + ? WHERE id = ?', [stars, id]);
  }

  static async getProfile(id) {
    const [rows] = await pool.query(
      'SELECT id, name, email, stars, created_at FROM users WHERE id = ?',
      [id]
    );
    return rows[0];
  }
}

// Product Model - handles all database operations for products
class Product {
  static async findAll({ category, search } = {}) {
    let sql =
      'SELECT id, name, price, category, description, image_url AS image, badge FROM products WHERE is_active = 1';
    const params = [];

    if (category && category !== 'All') {
      sql += ' AND category = ?';
      params.push(category);
    }
    if (search) {
      sql += ' AND name LIKE ?';
      params.push(`%${search}%`);
    }
    sql += ' ORDER BY id ASC';

    const [rows] = await pool.query(sql, params);
    return rows;
  }

  static async findById(id) {
    const [rows] = await pool.query(
      'SELECT id, name, price, category, description, image_url AS image, badge FROM products WHERE id = ? AND is_active = 1',
      [id]
    );
    return rows[0];
  }

  static async findByIds(ids) {
    const placeholders = ids.map(() => '?').join(',');
    const [rows] = await pool.query(
      `SELECT id, price FROM products WHERE id IN (${placeholders}) AND is_active = 1`,
      ids
    );
    return rows;
  }

  static async getCategories() {
    const [rows] = await pool.query(
      'SELECT DISTINCT category FROM products WHERE is_active = 1 ORDER BY category'
    );
    return ['All', ...rows.map((r) => r.category)];
  }
}

// Order Model - handles all database operations for orders
class Order {
  static async create({ userId, totalPrice, notes, delivery, paymentIntentId, paymentStatus }) {
    const [result] = await pool.query(
      'INSERT INTO orders (user_id, total_price, notes, delivery_name, delivery_email, delivery_address, delivery_city, delivery_zip, payment_intent_id, payment_status) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
      [
        userId,
        totalPrice,
        notes || '',
        delivery?.fullName || null,
        delivery?.email || null,
        delivery?.address || null,
        delivery?.city || null,
        delivery?.zipCode || null,
        paymentIntentId || null,
        paymentStatus || 'pending',
      ]
    );
    return result.insertId;
  }

  static async addItems(orderId, items) {
    const orderItems = items.map((item) => [
      orderId,
      item.product_id,
      item.quantity,
      item.unit_price,
    ]);
    await pool.query(
      'INSERT INTO order_items (order_id, product_id, quantity, unit_price) VALUES ?',
      [orderItems]
    );
  }

  static async findByUserId(userId) {
    const [orders] = await pool.query(
      `SELECT o.id, o.total_price, o.status, o.notes, o.created_at,
         JSON_ARRAYAGG(
           JSON_OBJECT('product_id', oi.product_id, 'name', p.name, 'quantity', oi.quantity, 'unit_price', oi.unit_price)
         ) AS items
       FROM orders o
       JOIN order_items oi ON oi.order_id = o.id
       JOIN products p ON p.id = oi.product_id
       WHERE o.user_id = ?
       GROUP BY o.id
       ORDER BY o.created_at DESC`,
      [userId]
    );
    return orders.map((order) => ({
      ...order,
      items: typeof order.items === 'string' ? JSON.parse(order.items) : order.items,
    }));
  }

  static async findByIdAndUser(orderId, userId) {
    const [rows] = await pool.query(
      `SELECT o.*, JSON_ARRAYAGG(
         JSON_OBJECT('product_id', oi.product_id, 'name', p.name, 'quantity', oi.quantity, 'unit_price', oi.unit_price)
       ) AS items
       FROM orders o
       JOIN order_items oi ON oi.order_id = o.id
       JOIN products p ON p.id = oi.product_id
       WHERE o.id = ? AND o.user_id = ?
       GROUP BY o.id`,
      [orderId, userId]
    );
    if (!rows.length) return null;
    return {
      ...rows[0],
      items: typeof rows[0].items === 'string' ? JSON.parse(rows[0].items) : rows[0].items,
    };
  }

  static async cancel(orderId, userId) {
    const [result] = await pool.query(
      "UPDATE orders SET status = 'cancelled' WHERE id = ? AND user_id = ? AND status = 'pending'",
      [orderId, userId]
    );
    return result.affectedRows > 0;
  }

  static async updatePaymentStatus(orderId, paymentStatus) {
    await pool.query('UPDATE orders SET payment_status = ? WHERE id = ?', [paymentStatus, orderId]);
  }
}

export { User, Product, Order };
