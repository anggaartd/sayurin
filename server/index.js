import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import mysql from 'mysql2/promise';
import multer from 'multer';
import path from 'path';
import { fileURLToPath } from 'url';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Static files for uploaded images
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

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

// Initialize database tables
async function initializeDatabase() {
  try {
    // Create products table
    await pool.execute(`
      CREATE TABLE IF NOT EXISTS products (
        id VARCHAR(50) PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        category ENUM('Sayuran', 'Buah', 'Sembako', 'Lauk Pauk', 'Bumbu', 'Paket Masak') NOT NULL,
        price DECIMAL(10,2) NOT NULL,
        unit VARCHAR(50) NOT NULL,
        description TEXT,
        image LONGTEXT,
        benefits TEXT,
        is_available BOOLEAN DEFAULT true,
        is_promo BOOLEAN DEFAULT false,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      )
    `);

    // Create orders table
    await pool.execute(`
      CREATE TABLE IF NOT EXISTS orders (
        id VARCHAR(50) PRIMARY KEY,
        customer_name VARCHAR(255) NOT NULL,
        address TEXT NOT NULL,
        total_price DECIMAL(10,2) NOT NULL,
        status ENUM('Menunggu Konfirmasi', 'Diproses', 'Selesai') DEFAULT 'Menunggu Konfirmasi',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      )
    `);

    // Create order_items table
    await pool.execute(`
      CREATE TABLE IF NOT EXISTS order_items (
        id INT AUTO_INCREMENT PRIMARY KEY,
        order_id VARCHAR(50) NOT NULL,
        product_id VARCHAR(50) NOT NULL,
        product_name VARCHAR(255) NOT NULL,
        quantity INT NOT NULL,
        price DECIMAL(10,2) NOT NULL,
        unit VARCHAR(50) NOT NULL,
        FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
        FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
      )
    `);

    // Create admin_sessions table
    await pool.execute(`
      CREATE TABLE IF NOT EXISTS admin_sessions (
        id INT AUTO_INCREMENT PRIMARY KEY,
        session_token VARCHAR(255) UNIQUE NOT NULL,
        is_active BOOLEAN DEFAULT true,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        expires_at TIMESTAMP DEFAULT (CURRENT_TIMESTAMP + INTERVAL 24 HOUR)
      )
    `);

    console.log('✅ Database tables initialized');
    
    // Insert initial products if table is empty
    const [rows] = await pool.execute('SELECT COUNT(*) as count FROM products');
    if (rows[0].count === 0) {
      await insertInitialData();
    }
    
  } catch (error) {
    console.error('❌ Database initialization failed:', error.message);
  }
}

// Insert initial product data
async function insertInitialData() {
  const initialProducts = [
    {
      id: '1',
      name: 'Bayam Hijau Segar',
      category: 'Sayuran',
      price: 3500,
      unit: 'ikat',
      image: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?q=80&w=800&auto=format&fit=crop',
      description: 'Bayam petik pagi hari, bebas pestisida berlebih.',
      is_available: true,
      is_promo: false
    },
    {
      id: 'p1',
      name: 'Paket Sayur Sop Lengkap',
      category: 'Paket Masak',
      price: 12000,
      unit: 'paket',
      image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?q=80&w=800&auto=format&fit=crop',
      description: 'Isi: Wortel, Kentang, Buncis, Seledri, Daun Bawang, dan Kol. Cukup untuk 3-4 porsi.',
      is_available: true,
      is_promo: true
    },
    {
      id: '2',
      name: 'Tahu Putih Sutra',
      category: 'Lauk Pauk',
      price: 5000,
      unit: 'bungkus',
      image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=800&auto=format&fit=crop',
      description: 'Tahu lembut isi 10 kotak kecil, cocok untuk digoreng atau sup.',
      is_available: true,
      is_promo: false
    },
    {
      id: '3',
      name: 'Tempe Papan Organik',
      category: 'Lauk Pauk',
      price: 4500,
      unit: 'papan',
      image: 'https://images.unsplash.com/photo-1620706857370-e1b977f7f13d?q=80&w=800&auto=format&fit=crop',
      description: 'Tempe kedelai lokal pilihan dengan fermentasi sempurna.',
      is_available: true,
      is_promo: false
    },
    {
      id: 'p2',
      name: 'Paket Lodeh Mantap',
      category: 'Paket Masak',
      price: 15000,
      unit: 'paket',
      image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=800&auto=format&fit=crop',
      description: 'Isi: Terong, Labu Siam, Kacang Panjang, Jagung, Daun Melinjo, dan Bumbu Lodeh Instan.',
      is_available: true,
      is_promo: true
    },
    {
      id: '4',
      name: 'Beras Pandan Wangi',
      category: 'Sembako',
      price: 15000,
      unit: 'kg',
      image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?q=80&w=800&auto=format&fit=crop',
      description: 'Beras pulen harum alami tanpa pemutih.',
      is_available: true,
      is_promo: false
    }
  ];

  for (const product of initialProducts) {
    await pool.execute(
      `INSERT INTO products (id, name, category, price, unit, image, description, is_available, is_promo) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [product.id, product.name, product.category, product.price, product.unit, 
       product.image, product.description, product.is_available, product.is_promo]
    );
  }
  
  console.log('✅ Initial product data inserted');
}

// Multer configuration for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, 'uploads'));
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, 'product-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({ 
  storage: storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Only image files are allowed'));
    }
  }
});

// API Routes

// Products Routes
app.get('/api/products', async (req, res) => {
  try {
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
    
    res.json(products);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/products/:id', async (req, res) => {
  try {
    const [rows] = await pool.execute('SELECT * FROM products WHERE id = ?', [req.params.id]);
    if (rows.length === 0) {
      return res.status(404).json({ error: 'Product not found' });
    }
    res.json(rows[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/products', async (req, res) => {
  try {
    console.log('📦 Creating new product:', req.body);
    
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
    
    console.log(`✅ Product created: ${name} (ID: ${productId})`);
    res.status(201).json({ message: 'Product created successfully', id: productId });
  } catch (error) {
    console.error('❌ Error creating product:', error);
    res.status(500).json({ error: error.message });
  }
});

app.put('/api/products/:id', async (req, res) => {
  try {
    console.log(`📝 Updating product ${req.params.id}:`, req.body);
    
    const { name, category, price, unit, description, image, benefits, isAvailable, isPromo } = req.body;
    
    await pool.execute(
      `UPDATE products SET name = ?, category = ?, price = ?, unit = ?, description = ?, 
       image = ?, benefits = ?, is_available = ?, is_promo = ? WHERE id = ?`,
      [name, category, price, unit, description, image, benefits || null, isAvailable, isPromo, req.params.id]
    );
    
    console.log(`✅ Product updated: ${name} (ID: ${req.params.id})`);
    res.json({ message: 'Product updated successfully' });
  } catch (error) {
    console.error('❌ Error updating product:', error);
    res.status(500).json({ error: error.message });
  }
});

app.delete('/api/products/:id', async (req, res) => {
  try {
    await pool.execute('DELETE FROM products WHERE id = ?', [req.params.id]);
    res.json({ message: 'Product deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Orders Routes
app.get('/api/orders', async (req, res) => {
  try {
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
    
    res.json(formattedOrders);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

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
    res.status(201).json({ message: 'Order created successfully' });
    
  } catch (error) {
    await connection.rollback();
    res.status(500).json({ error: error.message });
  } finally {
    connection.release();
  }
});

app.delete('/api/orders', async (req, res) => {
  try {
    await pool.execute('DELETE FROM orders');
    res.json({ message: 'All orders cleared successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Image upload route
app.post('/api/upload', upload.single('image'), (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }
    
    const imageUrl = `/uploads/${req.file.filename}`;
    res.json({ imageUrl: `http://localhost:${PORT}${imageUrl}` });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Admin authentication (simple token-based)
app.post('/api/admin/login', async (req, res) => {
  try {
    const { password } = req.body;
    
    // Simple password check (in production, use proper hashing)
    if (password === process.env.ADMIN_PASSWORD || password === 'admin123') {
      const sessionToken = 'admin_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
      
      await pool.execute(
        'INSERT INTO admin_sessions (session_token) VALUES (?)',
        [sessionToken]
      );
      
      res.json({ success: true, token: sessionToken });
    } else {
      res.status(401).json({ error: 'Invalid password' });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/admin/logout', async (req, res) => {
  try {
    const { token } = req.body;
    
    await pool.execute(
      'UPDATE admin_sessions SET is_active = false WHERE session_token = ?',
      [token]
    );
    
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Start server
async function startServer() {
  await testConnection();
  await initializeDatabase();
  
  app.listen(PORT, () => {
    console.log(`🚀 Sayurin API Server running on http://localhost:${PORT}`);
    console.log(`📊 Database: ${dbConfig.database}`);
    console.log(`📁 Uploads: http://localhost:${PORT}/uploads`);
  });
}

startServer().catch(console.error);