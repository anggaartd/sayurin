# 🥬 Sayurin - Platform E-commerce Sayuran Segar

![Sayurin Logo](https://images.unsplash.com/photo-1576045057995-568f588f82fb?q=80&w=800&auto=format&fit=crop)

**Sayurin** adalah platform e-commerce modern untuk penjualan sayuran segar dan bahan pangan berkualitas. Menghubungkan petani lokal dengan keluarga Indonesia melalui teknologi web yang mudah digunakan.

## ✨ **Fitur Utama**

### 🛒 **Customer Features**
- **Katalog Produk** - Browse sayuran segar dengan kategori
- **Keranjang Belanja** - Add to cart dengan quantity management
- **WhatsApp Checkout** - Checkout langsung via WhatsApp
- **Search & Filter** - Cari produk berdasarkan nama dan kategori
- **Responsive Design** - Mobile-friendly untuk semua device

### 👨‍💼 **Admin Features**
- **Dashboard Admin** - Kelola produk dan pesanan
- **Upload Gambar** - Upload foto produk (file/URL)
- **Manajemen Inventori** - CRUD produk dengan real-time update
- **Order Management** - Lihat dan kelola pesanan masuk
- **Statistik Penjualan** - Analytics sederhana untuk bisnis

### 🔧 **Technical Features**
- **MySQL Database** - Persistent data storage
- **REST API** - Backend dengan Express.js
- **Real-time Updates** - State management dengan React hooks
- **Docker Ready** - Containerized deployment
- **SSL Support** - HTTPS dengan Let's Encrypt

## 🛠️ **Tech Stack**

### Frontend
- **React 18** + TypeScript
- **Vite** - Fast build tool
- **Tailwind CSS** - Utility-first styling
- **Font Awesome** - Icons

### Backend
- **Node.js** + Express.js
- **MySQL 8.0** - Database
- **Axios** - HTTP client
- **dotenv** - Environment management

### DevOps
- **Docker** + Docker Compose
- **Nginx** - Web server & reverse proxy
- **Let's Encrypt** - SSL certificates
- **GitHub Actions** - CI/CD (coming soon)

## 🚀 **Quick Start**

### Prerequisites
- Node.js 18+
- MySQL 8.0+
- Git

### Development Setup

1. **Clone Repository**
```bash
git clone https://github.com/username/sayurin.git
cd sayurin
```

2. **Install Dependencies**
```bash
npm install
```

3. **Setup Database**
```bash
# Create MySQL database
mysql -u root -p < database/setup.sql
```

4. **Environment Variables**
```bash
cp .env.example .env
# Edit .env with your database credentials
```

5. **Start Development Servers**
```bash
# Terminal 1: Backend
node server-test.js

# Terminal 2: Frontend
npm run dev
```

6. **Access Application**
- Frontend: http://localhost:3000
- Backend API: http://localhost:3001
- Admin Login: Use password from constants.ts

## 🐳 **Production Deployment**

### Docker Compose (Recommended)

1. **Setup Environment**
```bash
cp .env.production .env
# Edit .env with production values
```

2. **Deploy with Docker**
```bash
docker-compose -f docker-compose.yml -f docker-compose.prod.yml up -d --build
```

3. **Setup SSL Certificate**
```bash
sudo certbot certonly --standalone -d yourdomain.com
cp /etc/letsencrypt/live/yourdomain.com/* ./ssl/
docker-compose restart frontend
```

### Manual Deployment
See [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md) for detailed instructions.

## 📁 **Project Structure**

```
sayurin/
├── 📄 Core Files
│   ├── App.tsx                 # Main React component
│   ├── index.html             # HTML template
│   ├── package.json           # Dependencies
│   └── vite.config.ts         # Vite configuration
│
├── 📁 Frontend
│   ├── components/            # React components
│   ├── hooks/                # Custom React hooks
│   ├── services/             # API services
│   ├── types.ts              # TypeScript types
│   └── constants.ts          # App constants
│
├── 🗄️ Backend & Database
│   ├── server-test.js        # Express.js server
│   └── database/setup.sql    # MySQL schema
│
├── 🚀 Deployment
│   ├── docker-compose.yml    # Docker services
│   ├── Dockerfile.*          # Container builds
│   ├── nginx.prod.conf       # Nginx config
│   └── deploy.sh            # Deployment script
│
└── 📚 Documentation
    ├── README.md             # This file
    ├── DEPLOYMENT_GUIDE.md   # Deployment guide
    └── *.md                  # Feature documentation
```

## 🔧 **Configuration**

### Environment Variables

| Variable | Description | Example |
|----------|-------------|---------|
| `DB_HOST` | MySQL host | `localhost` |
| `DB_USER` | MySQL username | `sayurin_user` |
| `DB_PASSWORD` | MySQL password | `secure_password` |
| `DB_NAME` | Database name | `sayurin_db` |
| `WA_NUMBER` | WhatsApp number | `6281234567890` |
| `ADMIN_PASSWORD` | Admin login password | `admin123` |

### API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/health` | Health check |
| GET | `/api/products` | Get all products |
| POST | `/api/products` | Create product |
| PUT | `/api/products/:id` | Update product |
| DELETE | `/api/products/:id` | Delete product |
| GET | `/api/orders` | Get all orders |
| POST | `/api/orders` | Create order |

## 🤝 **Contributing**

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

## 📝 **License**

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👥 **Team**

- **Developer** - Full-stack development
- **Designer** - UI/UX design with Tailwind CSS
- **DevOps** - Docker containerization & deployment

## 🆘 **Support**

- 📧 Email: support@sayurin.com
- 💬 WhatsApp: +62 812-3456-7890
- 🐛 Issues: [GitHub Issues](https://github.com/username/sayurin/issues)

## 🎯 **Roadmap**

- [ ] Payment Gateway Integration (Midtrans/Xendit)
- [ ] Mobile App (React Native)
- [ ] Inventory Management System
- [ ] Multi-vendor Support
- [ ] Analytics Dashboard
- [ ] Push Notifications
- [ ] SEO Optimization

---

**Made with ❤️ for Indonesian UMKM**

*Menghubungkan Petani Lokal dengan Keluarga Indonesia*