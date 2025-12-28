-- Sayurin Database Setup
-- Run this script to create the database and tables

-- Create database
CREATE DATABASE IF NOT EXISTS sayurin_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE sayurin_db;

-- Create products table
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
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  
  INDEX idx_category (category),
  INDEX idx_available (is_available),
  INDEX idx_promo (is_promo),
  INDEX idx_created (created_at)
);

-- Create orders table
CREATE TABLE IF NOT EXISTS orders (
  id VARCHAR(50) PRIMARY KEY,
  customer_name VARCHAR(255) NOT NULL,
  address TEXT NOT NULL,
  total_price DECIMAL(10,2) NOT NULL,
  status ENUM('Menunggu Konfirmasi', 'Diproses', 'Selesai') DEFAULT 'Menunggu Konfirmasi',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  
  INDEX idx_status (status),
  INDEX idx_created (created_at),
  INDEX idx_customer (customer_name)
);

-- Create order_items table
CREATE TABLE IF NOT EXISTS order_items (
  id INT AUTO_INCREMENT PRIMARY KEY,
  order_id VARCHAR(50) NOT NULL,
  product_id VARCHAR(50) NOT NULL,
  product_name VARCHAR(255) NOT NULL,
  quantity INT NOT NULL,
  price DECIMAL(10,2) NOT NULL,
  unit VARCHAR(50) NOT NULL,
  
  FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
  FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE,
  
  INDEX idx_order (order_id),
  INDEX idx_product (product_id)
);

-- Create admin_sessions table
CREATE TABLE IF NOT EXISTS admin_sessions (
  id INT AUTO_INCREMENT PRIMARY KEY,
  session_token VARCHAR(255) UNIQUE NOT NULL,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  expires_at TIMESTAMP DEFAULT (CURRENT_TIMESTAMP + INTERVAL 24 HOUR),
  
  INDEX idx_token (session_token),
  INDEX idx_active (is_active),
  INDEX idx_expires (expires_at)
);

-- Insert initial product data
INSERT INTO products (id, name, category, price, unit, image, description, is_available, is_promo) VALUES
('1', 'Bayam Hijau Segar', 'Sayuran', 3500.00, 'ikat', 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?q=80&w=800&auto=format&fit=crop', 'Bayam petik pagi hari, bebas pestisida berlebih.', true, false),
('p1', 'Paket Sayur Sop Lengkap', 'Paket Masak', 12000.00, 'paket', 'https://images.unsplash.com/photo-1547592166-23ac45744acd?q=80&w=800&auto=format&fit=crop', 'Isi: Wortel, Kentang, Buncis, Seledri, Daun Bawang, dan Kol. Cukup untuk 3-4 porsi.', true, true),
('2', 'Tahu Putih Sutra', 'Lauk Pauk', 5000.00, 'bungkus', 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=800&auto=format&fit=crop', 'Tahu lembut isi 10 kotak kecil, cocok untuk digoreng atau sup.', true, false),
('3', 'Tempe Papan Organik', 'Lauk Pauk', 4500.00, 'papan', 'https://images.unsplash.com/photo-1620706857370-e1b977f7f13d?q=80&w=800&auto=format&fit=crop', 'Tempe kedelai lokal pilihan dengan fermentasi sempurna.', true, false),
('p2', 'Paket Lodeh Mantap', 'Paket Masak', 15000.00, 'paket', 'https://images.unsplash.com/photo-11512621776951-a57141f2eefd?q=80&w=800&auto=format&fit=crop', 'Isi: Terong, Labu Siam, Kacang Panjang, Jagung, Daun Melinjo, dan Bumbu Lodeh Instan.', true, true),
('4', 'Beras Pandan Wangi', 'Sembako', 15000.00, 'kg', 'https://images.unsplash.com/photo-1586201375761-83865001e31c?q=80&w=800&auto=format&fit=crop', 'Beras pulen harum alami tanpa pemutih.', true, false)
ON DUPLICATE KEY UPDATE 
  name = VALUES(name),
  category = VALUES(category),
  price = VALUES(price),
  unit = VALUES(unit),
  description = VALUES(description),
  image = VALUES(image),
  is_available = VALUES(is_available),
  is_promo = VALUES(is_promo);

-- Create user for application (optional, for security)
-- CREATE USER IF NOT EXISTS 'sayurin_user'@'localhost' IDENTIFIED BY 'secure_password_here';
-- GRANT SELECT, INSERT, UPDATE, DELETE ON sayurin_db.* TO 'sayurin_user'@'localhost';
-- FLUSH PRIVILEGES;

SELECT 'Database setup completed successfully!' as message;