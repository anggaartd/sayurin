# 🚀 Panduan Deployment Sayurin dengan Docker Compose

## 📁 Struktur File Deployment

```
sayurin/
├── docker-compose.yml          # Konfigurasi utama
├── docker-compose.prod.yml     # Override untuk production
├── Dockerfile.backend          # Build backend
├── Dockerfile.frontend         # Build frontend
├── nginx.conf                  # Konfigurasi web server
├── .env.production            # Environment variables
├── deploy.sh                  # Script deployment
├── backup.sh                  # Script backup database
└── ssl/                       # SSL certificates
    ├── cert.pem
    └── key.pem
```

## 🔧 Langkah-langkah Deployment

### 1. Persiapan Environment Variables

Buat file `.env.production`:
```env
# Database
DB_HOST=mysql
DB_USER=sayurin_user
DB_PASSWORD=your_secure_password_here
DB_NAME=sayurin_db

# Backend
NODE_ENV=production
PORT=3001
JWT_SECRET=your_jwt_secret_here

# Domain
DOMAIN=sayurin.com
```

### 2. Build dan Deploy

```bash
# Clone repository
git clone https://github.com/username/sayurin.git
cd sayurin

# Copy environment file
cp .env.production .env

# Deploy
chmod +x deploy.sh
./deploy.sh
```

### 3. Setup SSL Certificate (Let's Encrypt)

```bash
# Install certbot
sudo apt install certbot -y

# Generate SSL certificate
sudo certbot certonly --standalone -d sayurin.com -d www.sayurin.com

# Copy certificates
sudo cp /etc/letsencrypt/live/sayurin.com/fullchain.pem ./ssl/cert.pem
sudo cp /etc/letsencrypt/live/sayurin.com/privkey.pem ./ssl/key.pem
sudo chown $USER:$USER ./ssl/*

# Restart services
docker-compose restart frontend
```

## 📊 Monitoring & Maintenance

### Health Check
```bash
# Check service status
docker-compose ps

# Check logs
docker-compose logs -f backend
docker-compose logs -f frontend
docker-compose logs -f mysql

# Check website
curl -I http://sayurin.com/health
```

### Backup Database
```bash
# Manual backup
./backup.sh

# Setup automatic backup (crontab)
crontab -e
# Add: 0 2 * * * /path/to/sayurin/backup.sh
```

### Update Aplikasi
```bash
# Pull latest code
git pull origin main

# Rebuild and restart
docker-compose down
docker-compose build --no-cache
docker-compose up -d
```

## 🔒 Security Checklist

- [ ] SSL Certificate aktif
- [ ] Database password kuat
- [ ] JWT secret random
- [ ] Firewall configured (port 80, 443, 22 only)
- [ ] Regular backup setup
- [ ] Log monitoring setup

## 🚨 Troubleshooting

### Service tidak start
```bash
# Check logs
docker-compose logs service_name

# Restart specific service
docker-compose restart service_name
```

### Database connection error
```bash
# Check MySQL status
docker-compose exec mysql mysql -u root -p -e "SHOW DATABASES;"

# Reset database
docker-compose down -v
docker-compose up -d
```

### SSL issues
```bash
# Renew certificate
sudo certbot renew
cp /etc/letsencrypt/live/sayurin.com/* ./ssl/
docker-compose restart frontend
```