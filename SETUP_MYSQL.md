# 🗄️ Setup MySQL untuk Sayurin

## 📋 **Langkah-langkah Setup MySQL**

### **1. Install MySQL (jika belum ada)**

#### **Windows:**
```bash
# Download MySQL dari: https://dev.mysql.com/downloads/mysql/
# Atau gunakan Chocolatey:
choco install mysql

# Start MySQL service
net start mysql
```

#### **macOS:**
```bash
# Install via Homebrew
brew install mysql

# Start MySQL service
brew services start mysql
```

#### **Ubuntu/Linux:**
```bash
# Install MySQL
sudo apt update
sudo apt install mysql-server

# Start MySQL service
sudo systemctl start mysql
sudo systemctl enable mysql
```

### **2. Setup Database**

#### **Login ke MySQL:**
```bash
mysql -u root -p
```

#### **Buat Database:**
```sql
CREATE DATABASE sayurin_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE sayurin_db;
```

#### **Run Setup Script:**
```sql
-- Copy paste isi dari database/setup.sql
-- Atau jalankan:
source database/setup.sql;
```

### **3. Konfigurasi Environment**

Edit file `.env` dengan kredensial MySQL Anda:
```env
# Database Configuration
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password_here
DB_NAME=sayurin_db

# Admin Configuration
ADMIN_PASSWORD=admin123

# Gemini AI Configuration (optional)
GEMINI_API_KEY=your_gemini_api_key

# Server Configuration
PORT=3001
```

### **4. Install Dependencies**

```bash
# Install semua dependencies yang diperlukan
npm install
```

### **5. Jalankan Aplikasi**

#### **Opsi 1: Jalankan Frontend + Backend sekaligus**
```bash
npm run dev:full
```

#### **Opsi 2: Jalankan terpisah**

**Terminal 1 - Backend:**
```bash
npm run server
```

**Terminal 2 - Frontend:**
```bash
npm run dev
```

### **6. Akses Aplikasi**

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:3001/api
- **Health Check**: http://localhost:3001/api/health

## 🔧 **Troubleshooting**

### **Error: MySQL Connection Failed**
```bash
# Cek status MySQL service
# Windows:
net start mysql

# macOS:
brew services start mysql

# Linux:
sudo systemctl status mysql
```

### **Error: Access Denied**
```bash
# Reset MySQL password
mysql -u root -p
ALTER USER 'root'@'localhost' IDENTIFIED BY 'new_password';
FLUSH PRIVILEGES;
```

### **Error: Database doesn't exist**
```sql
-- Login ke MySQL dan buat database
CREATE DATABASE sayurin_db;
```

### **Error: Port 3001 already in use**
```bash
# Kill process di port 3001
# Windows:
netstat -ano | findstr :3001
taskkill /PID <PID_NUMBER> /F

# macOS/Linux:
lsof -ti:3001 | xargs kill -9
```

## ✅ **Verifikasi Setup**

### **1. Cek Database Connection**
Buka: http://localhost:3001/api/health
Harus return: `{"status":"OK","timestamp":"..."}`

### **2. Cek Products API**
Buka: http://localhost:3001/api/products
Harus return array produk dari database

### **3. Cek Frontend**
Buka: http://localhost:3000
Harus tampil website Sayurin dengan produk loading dari database

## 🎯 **Fitur yang Akan Berfungsi**

Setelah setup MySQL berhasil:

✅ **Database Persistence**: Semua data tersimpan di MySQL
✅ **Real-time Updates**: Perubahan langsung tersimpan
✅ **Multi-user Support**: Bisa diakses bersamaan
✅ **Admin Dashboard**: Kelola produk tersimpan di database
✅ **Order Management**: Pesanan tersimpan di database
✅ **Image Upload**: Support upload file ke server
✅ **Backup & Recovery**: Standard database backup tools

## 📊 **Database Schema**

Setelah setup, akan terbuat 4 tabel:
- `products` - Katalog produk
- `orders` - Data pesanan
- `order_items` - Detail item pesanan  
- `admin_sessions` - Session admin

## 🚀 **Production Tips**

Untuk production deployment:
1. Gunakan MySQL user khusus (bukan root)
2. Setup SSL connection
3. Configure proper backup strategy
4. Use environment variables untuk credentials
5. Setup monitoring dan logging

---

**Setelah setup selesai, aplikasi Sayurin akan menggunakan MySQL database yang scalable dan production-ready!** 🌱