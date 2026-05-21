import { pool } from './db.js';
import logger from './logger.js';

export default async function initDB() {
  const conn = await pool.getConnection();
  try {
    await conn.query('SET FOREIGN_KEY_CHECKS = 0');

    await conn.query(`
      CREATE TABLE IF NOT EXISTS users (
        id         INT AUTO_INCREMENT PRIMARY KEY,
        name       VARCHAR(100)         NOT NULL,
        email      VARCHAR(150)         NOT NULL UNIQUE,
        password   VARCHAR(255)         NOT NULL,
        stars      INT                  NOT NULL DEFAULT 0,
        role       ENUM('user','admin') NOT NULL DEFAULT 'user',
        created_at TIMESTAMP            NOT NULL DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP            NOT NULL DEFAULT CURRENT_TIMESTAMP
                                                  ON UPDATE CURRENT_TIMESTAMP
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
    `);

    await conn.query(`
      CREATE TABLE IF NOT EXISTS products (
        id          INT AUTO_INCREMENT PRIMARY KEY,
        name        VARCHAR(200)  NOT NULL,
        price       DECIMAL(6,2)  NOT NULL,
        category    VARCHAR(100)  NOT NULL,
        description TEXT,
        image_url   VARCHAR(500),
        badge       VARCHAR(50),
        is_active   BOOLEAN       NOT NULL DEFAULT TRUE,
        created_at  TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP,
        updated_at  TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP
                                            ON UPDATE CURRENT_TIMESTAMP,
        INDEX idx_category (category),
        INDEX idx_active   (is_active)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
    `);

    await conn.query(`
      CREATE TABLE IF NOT EXISTS orders (
        id               INT AUTO_INCREMENT PRIMARY KEY,
        user_id          INT          NOT NULL,
        total_price      DECIMAL(8,2) NOT NULL,
        status           ENUM('pending','preparing','ready','completed','cancelled')
                                      NOT NULL DEFAULT 'pending',
        payment_status   ENUM('pending','processing','succeeded','failed','refunded')
                                      NOT NULL DEFAULT 'pending',
        payment_intent_id VARCHAR(255) DEFAULT NULL,
        delivery_name      VARCHAR(100) DEFAULT NULL,
        delivery_email     VARCHAR(150) DEFAULT NULL,
        delivery_address   VARCHAR(300) DEFAULT NULL,
        delivery_city      VARCHAR(100) DEFAULT NULL,
        delivery_zip       VARCHAR(10)  DEFAULT NULL,
        notes            TEXT,
        created_at       TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
        updated_at       TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP
                                               ON UPDATE CURRENT_TIMESTAMP,
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
        INDEX idx_user_status (user_id, status),
        INDEX idx_payment_intent (payment_intent_id),
        INDEX idx_created     (created_at)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
    `);

    await conn.query(`
      CREATE TABLE IF NOT EXISTS order_items (
        id         INT AUTO_INCREMENT PRIMARY KEY,
        order_id   INT          NOT NULL,
        product_id INT          NOT NULL,
        quantity   INT          NOT NULL DEFAULT 1,
        unit_price DECIMAL(6,2) NOT NULL,
        FOREIGN KEY (order_id)   REFERENCES orders(id)   ON DELETE CASCADE,
        FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE RESTRICT,
        INDEX idx_order (order_id)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
    `);

    await conn.query(`
      CREATE TABLE IF NOT EXISTS payments (
        id               INT AUTO_INCREMENT PRIMARY KEY,
        order_id         INT          NOT NULL,
        user_id          INT          NOT NULL,
        stripe_payment_id VARCHAR(255) NOT NULL UNIQUE,
        amount           DECIMAL(8,2) NOT NULL,
        currency         VARCHAR(3)   NOT NULL DEFAULT 'usd',
        status           ENUM('pending','succeeded','failed','refunded')
                                      NOT NULL DEFAULT 'pending',
        payment_method   VARCHAR(100) DEFAULT NULL,
        receipt_url      VARCHAR(500) DEFAULT NULL,
        created_at       TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
        updated_at       TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP
                                               ON UPDATE CURRENT_TIMESTAMP,
        FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
        INDEX idx_order (order_id),
        INDEX idx_user (user_id),
        INDEX idx_stripe_payment (stripe_payment_id)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
    `);

    await conn.query('SET FOREIGN_KEY_CHECKS = 1');

    // Migration: add delivery columns to orders table if missing
    const [existingColumns] = await conn.query(
      "SELECT COLUMN_NAME FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'orders'"
    );
    const columnNames = existingColumns.map((c) => c.COLUMN_NAME);
    const deliveryColumns = [
      { name: 'delivery_name', type: 'VARCHAR(100) DEFAULT NULL' },
      { name: 'delivery_email', type: 'VARCHAR(150) DEFAULT NULL' },
      { name: 'delivery_address', type: 'VARCHAR(300) DEFAULT NULL' },
      { name: 'delivery_city', type: 'VARCHAR(100) DEFAULT NULL' },
      { name: 'delivery_zip', type: 'VARCHAR(10) DEFAULT NULL' },
      { name: 'payment_intent_id', type: 'VARCHAR(255) DEFAULT NULL' },
      { name: 'payment_status', type: "ENUM('pending','processing','succeeded','failed','refunded') NOT NULL DEFAULT 'pending'" },
    ];
    for (const col of deliveryColumns) {
      if (!columnNames.includes(col.name)) {
        await conn.query(`ALTER TABLE orders ADD COLUMN ${col.name} ${col.type}`);
        logger.info(`✅  Added missing column orders.${col.name}`);
      }
    }

    // Migration: add index for payment_intent_id if missing
    if (columnNames.includes('payment_intent_id')) {
      const [existingIndexes] = await conn.query(
        "SELECT INDEX_NAME FROM INFORMATION_SCHEMA.STATISTICS WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'orders' AND INDEX_NAME = 'idx_payment_intent'"
      );
      if (existingIndexes.length === 0) {
        await conn.query('ALTER TABLE orders ADD INDEX idx_payment_intent (payment_intent_id)');
        logger.info('✅  Added missing index orders.idx_payment_intent');
      }
    }

    const [[{ cnt }]] = await conn.query('SELECT COUNT(*) AS cnt FROM products');
    if (cnt === 0) {
      await conn.query(`
        INSERT INTO products (name, price, category, description, image_url, badge) VALUES
         ('Iced Brown Sugar Oat Shaken Espresso', 6.45, 'Cold Coffee',
          'Blonde espresso, brown sugar syrup, oat milk, cinnamon.',
          'https://images.unsplash.com/photo-1611564494260-6f21b80af7ea?w=400', 'Fan Favorite'),
         ('Hot Brown Sugar Oat Shaken Espresso', 6.45, 'Hot Coffee',
          'Blonde espresso, brown sugar syrup, oat milk, cinnamon.',
          'https://images.unsplash.com/photo-1610889556528-9a770e32642f?w=400', NULL),
         ('Caramel Macchiato', 5.95, 'Hot Coffee',
         'Freshly steamed milk, vanilla syrup, es
         'https://images.unsplash.com/photo-1534778101976-62847782c213?w=400', 'Classic'),
        ('Matcha Latte', 5.75, 'Tea',
         'Ceremonial-grade matcha, steamed oat milk, honey.',
         'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400', 'New'),
        ('Dragon Drink', 5.45, 'Refreshers',
         'Mango dragonfruit refresher with coconut milk.',
         'https://images.unsplash.com/photo-1506372023823-741c83b836fe?w=400', 'Popular'),
        ('Pumpkin Spice Latte', 6.25, 'Hot Coffee',
         'Espresso, pumpkin spice sauce, steamed milk, whipped cream.',
         'https://images.unsplash.com/photo-1570968915860-54d5c301fa9f?w=400', 'Seasonal'),
         ('Cold Brew', 4.95, 'Cold Coffee',
          'Slow-steeped cold brew over ice.',
          'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400', NULL),
         ('Nitro Cold Brew', 5.25, 'Cold Coffee',
          'Slow-steeped cold brew infused with nitrogen for creamy texture.',
          'https://plus.unsplash.com/premium_photo-1663933534262-5de49eb4f59f?w=400', 'New'),
         ('Pink Drink', 5.45, 'Refreshers',
         'Strawberry acai refresher with coconut milk.',
         'https://images.unsplash.com/photo-1582746989042-5c025f70ff81?w=400', 'Popular'),
        ('Chai Tea Latte', 5.25, 'Tea',
         'Black tea infused with cinnamon, clove, ginger.',
         'https://images.unsplash.com/photo-1608198093002-ad4e005484ec?w=400', 'Classic'),
        ('Vanilla Sweet Cream Cold Brew', 5.95, 'Cold Coffee',
         'Cold brew topped with vanilla sweet cream.',
         'https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=400', 'Best Seller')
      `);
      logger.info('✅  Database seeded with 11 products');
    }

    logger.info('✅  Database schema ready');
  } finally {
    conn.release();
  }
}
