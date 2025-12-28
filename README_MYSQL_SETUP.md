# 🚀 Sayurin MySQL Setup Guide

## 📋 Quick Setup Instructions

### 1. Install Dependencies
```bash
npm install axios express mysql2 cors dotenv concurrently multer
```

### 2. Setup MySQL Database
```bash
# Login to MySQL
mysql -u root -p

# Create database
CREATE DATABASE sayurin_db;

# Run setup script
source database/setup.sql
```

### 3. Configure Environment
```bash
# Create .env file
cp .env.example .env

# Edit .env with your settings
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=sayurin_db
ADMIN_PASSWORD=admin123
GEMINI_API_KEY=your_gemini_key
PORT=3001
```

### 4. Start Application
```bash
# Install all dependencies first
npm install

# Start both frontend and backend
npm run dev:full
```

## 🔧 Manual Setup (if npm run dev:full doesn't work)

### Terminal 1 - Backend Server
```bash
node server/index.js
```

### Terminal 2 - Frontend Development
```bash
npm run dev
```

## 🌐 Access Points

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:3001/api
- **Health Check**: http://localhost:3001/api/health

## 🗄️ Database Schema

The application will automatically create these tables:
- `products` - Product catalog
- `orders` - Customer orders  
- `order_items` - Order line items
- `admin_sessions` - Admin authentication

## ✅ Verification Steps

1. **Database Connection**: Check server logs for "✅ Connected to MySQL database"
2. **API Health**: Visit http://localhost:3001/api/health
3. **Frontend**: Visit http://localhost:3000 and see products loading
4. **Admin Panel**: Login with password from .env file

## 🐛 Troubleshooting

### MySQL Connection Issues
```bash
# Check MySQL service
sudo systemctl status mysql

# Start MySQL if stopped
sudo systemctl start mysql
```

### Port Conflicts
```bash
# Kill process on port 3001
lsof -ti:3001 | xargs kill -9

# Or change PORT in .env file
```

### Missing Dependencies
```bash
# Install missing packages
npm install axios express mysql2 cors dotenv concurrently multer
```

## 🎯 Key Features Now Available

- ✅ **Database Persistence**: All data stored in MySQL
- ✅ **Image Upload**: File upload to server with base64 fallback  
- ✅ **Real-time Updates**: Changes reflect immediately
- ✅ **Error Handling**: Proper error states and loading indicators
- ✅ **Admin Authentication**: Secure admin panel access
- ✅ **Order Management**: Complete order tracking system

## 📱 Usage

1. **Browse Products**: View catalog with real-time data from database
2. **Add to Cart**: Items stored in browser session
3. **Checkout**: Orders saved to database and sent via WhatsApp
4. **Admin Panel**: Manage products and view orders
5. **Image Upload**: Upload product images directly or use URLs

The application now runs with a proper database backend while maintaining all existing functionality!