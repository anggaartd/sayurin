import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import mysql from 'mysql2/promise';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// MySQL Connection
const dbConfig = {
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'sayurin_db',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
};

const pool = mysql.createPool(dbConfig);

// Test database connection
async function testConnection() {
  try {
    const connection = await pool.getConnection();
    console.log('✅ Connected to MySQL database');
    connection.release();
  } catch (error) {
    console.error('❌ Database connection failed:', error.message);
    process.exit(1);
  }
}

// Health check route
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    timestamp: new Date().toISOString(),
    database: 'Connected'
  });
});

// Products route
app.get('/api/products', async (req, res) => {
  try {
    console.log('📦 Fetching products from database...');
    const [rows] = await pool.execute('SELECT * FROM products ORDER BY created_at DESC');
    
    // Convert database format to frontend format
    const products = rows.map(row => ({
      id: row.id,
      name: row.name,
      category: row.category,
      price: parseFloat(row.price),
      unit: row.unit,
      description: row.description,
      image: row.image,
      benefits: row.benefits,
      isAvailable: Boolean(row.is_available),
      isPromo: Boolean(row.is_promo)
    }));
    
    console.log(`✅ Found ${products.length} products`);
    console.log('📋 Sample product fields:', Object.keys(products[0] || {}));
    res.json(products);
  } catch (error) {
    console.error('❌ Error fetching products:', error);
    res.status(500).json({ error: error.message });
  }
});

// Orders route
app.get('/api/orders', async (req, res) => {
  try {
    console.log('📋 Fetching orders from database...');
    
    // Get orders first
    const [orders] = await pool.execute(`
      SELECT id, customer_name, address, total_price, status, created_at
      FROM orders 
      ORDER BY created_at DESC
    `);
    
    // Get order items for each order
    const formattedOrders = [];
    
    for (const order of orders) {
      const [items] = await pool.execute(`
        SELECT product_id as id, product_name as name, quantity, price, unit
        FROM order_items 
        WHERE order_id = ?
      `, [order.id]);
      
      formattedOrders.push({
        id: order.id,
        customerName: order.customer_name,
        address: order.address,
        totalPrice: parseFloat(order.total_price),
        status: order.status,
        date: new Date(order.created_at).toLocaleString('id-ID'),
        items: items
      });
    }
    
    console.log(`✅ Found ${formattedOrders.length} orders`);
    res.json(formattedOrders);
  } catch (error) {
    console.error('❌ Error fetching orders:', error);
    res.status(500).json({ error: error.message });
  }
});

// Add product endpoint
app.post('/api/products', async (req, res) => {
  try {
    console.log('📦 Received product data:', req.body);
    
    const { id, name, category, price, unit, description, image, benefits, isAvailable, isPromo } = req.body;
    
    // Generate ID if not provided
    const productId = id || Date.now().toString();
    
    // Handle undefined values - convert to null for MySQL
    const cleanData = [
      productId,
      name || null,
      category || null,
      price || 0,
      unit || null,
      description || null,
      image || null,
      benefits || null,
      isAvailable !== undefined ? isAvailable : true,
      isPromo !== undefined ? isPromo : false
    ];
    
    console.log('📤 Sending to database:', cleanData);
    
    await pool.execute(
      `INSERT INTO products (id, name, category, price, unit, description, image, benefits, is_available, is_promo) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      cleanData
    );
    
    console.log(`✅ Product added: ${name} (ID: ${productId})`);
    res.status(201).json({ message: 'Product created successfully', id: productId });
  } catch (error) {
    console.error('❌ Error adding product:', error);
    res.status(500).json({ error: error.message });
  }
});

// Add order endpoint
app.post('/api/orders', async (req, res) => {
  const connection = await pool.getConnection();
  
  try {
    await connection.beginTransaction();
    
    const { id, customerName, address, items, totalPrice, status } = req.body;
    
    // Insert order
    await connection.execute(
      'INSERT INTO orders (id, customer_name, address, total_price, status) VALUES (?, ?, ?, ?, ?)',
      [id, customerName, address, totalPrice, status || 'Menunggu Konfirmasi']
    );
    
    // Insert order items
    for (const item of items) {
      await connection.execute(
        'INSERT INTO order_items (order_id, product_id, product_name, quantity, price, unit) VALUES (?, ?, ?, ?, ?, ?)',
        [id, item.id, item.name, item.quantity, item.price, item.unit]
      );
    }
    
    await connection.commit();
    console.log(`✅ Order created: ${id} for ${customerName}`);
    res.status(201).json({ message: 'Order created successfully' });
    
  } catch (error) {
    await connection.rollback();
    console.error('❌ Error creating order:', error);
    res.status(500).json({ error: error.message });
  } finally {
    connection.release();
  }
});

// Start server
async function startServer() {
  try {
    await testConnection();
    
    app.listen(PORT, () => {
      console.log(`🚀 Sayurin API Server running on http://localhost:${PORT}`);
      console.log(`📊 Database: ${dbConfig.database}`);
      console.log(`🔗 Health check: http://localhost:${PORT}/api/health`);
      console.log(`📦 Products API: http://localhost:${PORT}/api/products`);
    });
  } catch (error) {
    console.error('❌ Failed to start server:', error);
    process.exit(1);
  }
}

startServer();