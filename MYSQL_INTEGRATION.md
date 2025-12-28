# 🗄️ MySQL Database Integration - Sayurin

## 🎯 **Database Migration Overview**

Sayurin telah diupgrade dari localStorage ke MySQL database untuk performa dan skalabilitas yang lebih baik.

## 📋 **Prerequisites**

### **1. Install MySQL**
```bash
# Windows (using Chocolatey)
choco install mysql

# macOS (using Homebrew)
brew install mysql

# Ubuntu/Debian
sudo apt update
sudo apt install mysql-server

# Start MySQL service
sudo systemctl start mysql
```

### **2. Install Node.js Dependencies**
```bash
npm install
```

## 🚀 **Setup Instructions**

### **Step 1: Database Setup**
```bash
# Login to MySQL
mysql -u root -p

# Run the setup script
source database/setup.sql

# Or manually create database
CREATE DATABASE sayurin_db;
```

### **Step 2: Environment Configuration**
```bash
# Copy environment template
cp .env.example .env

# Edit .env file with your database credentials
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=sayurin_db
ADMIN_PASSWORD=admin123
GEMINI_API_KEY=your_gemini_api_key
PORT=3001
```

### **Step 3: Start the Application**
```bash
# Start both backend and frontend
npm run dev:full

# Or start separately
npm run server    # Backend API (port 3001)
npm run dev       # Frontend (port 3000)
```

## 🏗️ **Database Structure**

### **Tables Created:**

#### **1. products**
```sql
- id (VARCHAR(50), PRIMARY KEY)
- name (VARCHAR(255), NOT NULL)
- category (ENUM, NOT NULL)
- price (DECIMAL(10,2), NOT NULL)
- unit (VARCHAR(50), NOT NULL)
- description (TEXT)
- image (LONGTEXT)
- benefits (TEXT)
- is_available (BOOLEAN, DEFAULT true)
- is_promo (BOOLEAN, DEFAULT false)
- created_at (TIMESTAMP)
- updated_at (TIMESTAMP)
```

#### **2. orders**
```sql
- id (VARCHAR(50), PRIMARY KEY)
- customer_name (VARCHAR(255), NOT NULL)
- address (TEXT, NOT NULL)
- total_price (DECIMAL(10,2), NOT NULL)
- status (ENUM, DEFAULT 'Menunggu Konfirmasi')
- created_at (TIMESTAMP)
- updated_at (TIMESTAMP)
```

#### **3. order_items**
```sql
- id (INT, AUTO_INCREMENT, PRIMARY KEY)
- order_id (VARCHAR(50), FOREIGN KEY)
- product_id (VARCHAR(50), FOREIGN KEY)
- product_name (VARCHAR(255), NOT NULL)
- quantity (INT, NOT NULL)
- price (DECIMAL(10,2), NOT NULL)
- unit (VARCHAR(50), NOT NULL)
```

#### **4. admin_sessions**
```sql
- id (INT, AUTO_INCREMENT, PRIMARY KEY)
- session_token (VARCHAR(255), UNIQUE)
- is_active (BOOLEAN, DEFAULT true)
- created_at (TIMESTAMP)
- expires_at (TIMESTAMP)
```

## 🔧 **API Endpoints**

### **Products API**
```
GET    /api/products          # Get all products
GET    /api/products/:id      # Get single product
POST   /api/products          # Create new product
PUT    /api/products/:id      # Update product
DELETE /api/products/:id      # Delete product
```

### **Orders API**
```
GET    /api/orders            # Get all orders
POST   /api/orders            # Create new order
DELETE /api/orders            # Clear all orders
```

### **Upload API**
```
POST   /api/upload            # Upload image file
```

### **Admin API**
```
POST   /api/admin/login       # Admin login
POST   /api/admin/logout      # Admin logout
```

### **Health Check**
```
GET    /api/health            # Server health status
```

## 🔄 **Migration from localStorage**

### **Data Migration Process:**
1. **Automatic**: Server akan otomatis insert initial data jika table kosong
2. **Manual**: Jalankan `database/setup.sql` untuk reset data
3. **Backup**: Data localStorage masih bisa diakses untuk migration manual

### **Compatibility:**
- ✅ Semua fitur existing tetap berfungsi
- ✅ UI/UX tidak berubah
- ✅ Admin dashboard tetap sama
- ✅ Cart masih menggunakan localStorage (user session)

## 🛠️ **Technical Implementation**

### **Backend Architecture:**
- **Express.js**: REST API server
- **MySQL2**: Database driver dengan connection pooling
- **Multer**: File upload handling
- **CORS**: Cross-origin resource sharing
- **dotenv**: Environment configuration

### **Frontend Integration:**
- **Axios**: HTTP client untuk API calls
- **Custom Hooks**: useProducts, useOrders, useImageUpload
- **Error Handling**: Proper error states dan loading indicators
- **Optimistic Updates**: UI updates sebelum API response

### **File Structure:**
```
├── server/
│   ├── index.js              # Express server
│   └── uploads/              # Uploaded images
├── src/
│   ├── services/
│   │   └── api.ts            # API client
│   ├── hooks/
│   │   ├── useProducts.ts    # Products state management
│   │   ├── useOrders.ts      # Orders state management
│   │   └── useImageUpload.ts # Image upload handling
│   └── components/           # React components
├── database/
│   └── setup.sql             # Database schema
└── .env.example              # Environment template
```

## 🔒 **Security Features**

### **Database Security:**
- **Prepared Statements**: SQL injection prevention
- **Connection Pooling**: Efficient connection management
- **Input Validation**: Server-side validation
- **File Upload Limits**: 5MB max file size

### **Admin Security:**
- **Session Tokens**: Secure admin authentication
- **Password Protection**: Environment-based admin password
- **Session Expiry**: 24-hour token expiration

## 📊 **Performance Benefits**

### **Database Advantages:**
- **Scalability**: Handle ribuan produk dan pesanan
- **Concurrent Access**: Multiple users simultaneously
- **Data Integrity**: ACID transactions
- **Backup & Recovery**: Standard database backup tools
- **Indexing**: Fast queries dengan proper indexes

### **API Benefits:**
- **Caching**: Browser caching untuk static assets
- **Compression**: Gzip compression untuk responses
- **Error Handling**: Proper HTTP status codes
- **Logging**: Server-side request logging

## 🚀 **Production Deployment**

### **Environment Setup:**
```bash
# Production environment variables
NODE_ENV=production
DB_HOST=your_production_db_host
DB_USER=your_production_db_user
DB_PASSWORD=your_secure_password
DB_NAME=sayurin_production
ADMIN_PASSWORD=your_secure_admin_password
```

### **Deployment Checklist:**
- [ ] Setup production MySQL database
- [ ] Configure environment variables
- [ ] Setup SSL certificates
- [ ] Configure reverse proxy (Nginx)
- [ ] Setup database backups
- [ ] Configure monitoring and logging

## 🔧 **Development Commands**

```bash
# Development
npm run dev:full          # Start both frontend & backend
npm run dev               # Frontend only (port 3000)
npm run server            # Backend only (port 3001)

# Production
npm run build             # Build frontend
npm start                 # Start production server

# Database
mysql -u root -p sayurin_db < database/setup.sql
```

## 🐛 **Troubleshooting**

### **Common Issues:**

#### **Database Connection Error**
```bash
# Check MySQL service
sudo systemctl status mysql

# Check credentials in .env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=correct_password
```

#### **Port Already in Use**
```bash
# Kill process on port 3001
lsof -ti:3001 | xargs kill -9

# Or change port in .env
PORT=3002
```

#### **CORS Issues**
```bash
# Make sure frontend runs on port 3000
# Backend automatically allows CORS from localhost:3000
```

## 📈 **Future Enhancements**

### **Planned Features:**
- [ ] Redis caching layer
- [ ] Database connection clustering
- [ ] Image optimization and CDN
- [ ] Real-time notifications (WebSocket)
- [ ] Advanced analytics and reporting
- [ ] Multi-tenant support
- [ ] API rate limiting
- [ ] Automated database migrations

---

## ✅ **Status: IMPLEMENTED & READY**

MySQL integration sudah fully functional dengan:
- ✅ Complete database schema
- ✅ REST API endpoints
- ✅ Frontend integration dengan custom hooks
- ✅ File upload support
- ✅ Admin authentication
- ✅ Error handling dan loading states
- ✅ Production-ready architecture

Sayurin sekarang siap untuk production deployment dengan database yang scalable dan robust! 🚀