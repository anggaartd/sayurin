# 🚀 Sayurin MySQL - Quick Start Guide

## ✅ **Status: READY TO USE!**

Database connection berhasil dan API sudah working! 

## 🏃‍♂️ **Quick Start (2 Terminal)**

### **Terminal 1 - Backend Server:**
```bash
cd C:\Users\Public\sayurin
node server/index.js
```
*Atau gunakan server test yang sudah diperbaiki:*
```bash
node server-test.js
```

### **Terminal 2 - Frontend:**
```bash
cd C:\Users\Public\sayurin
npm run dev
```

### **Akses Aplikasi:**
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:3001/api
- **Health Check**: http://localhost:3001/api/health

## 🎯 **Yang Sudah Berhasil:**

✅ **Database Connection**: MySQL connected  
✅ **Products API**: 6 produk berhasil diambil  
✅ **Orders API**: Working (compatible dengan MySQL versi lama)  
✅ **Field Mapping**: `isAvailable` dan `isPromo` sudah benar  
✅ **Error Handling**: Proper error messages  

## 🧪 **Test Commands:**

```bash
# Test database connection
node test-db.js

# Test API endpoints
node test-api.js
```

## 🔧 **Troubleshooting:**

### **Jika Frontend masih kosong:**
1. Pastikan backend server jalan di port 3001
2. Cek browser console untuk error
3. Test API manual: http://localhost:3001/api/products

### **Jika Backend error:**
1. Cek MySQL service running
2. Cek credentials di .env file
3. Pastikan database `sayurin_db` sudah dibuat

### **Jika Port conflict:**
```bash
# Kill process di port 3001
netstat -ano | findstr :3001
taskkill /PID <PID_NUMBER> /F
```

## 📊 **Database Info:**

- **Database**: sayurin_db
- **Products**: 6 items loaded
- **Orders**: 0 (akan bertambah saat ada checkout)
- **Tables**: products, orders, order_items, admin_sessions

## 🎉 **Next Steps:**

1. **Start both servers** (backend + frontend)
2. **Test frontend** - browse products dari database
3. **Test admin panel** - login dengan password `admin123`
4. **Test checkout** - buat pesanan dan lihat di admin dashboard

---

**Sayurin MySQL integration is now WORKING! 🌱**