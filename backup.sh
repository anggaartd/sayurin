#!/bin/bash

# Sayurin Database Backup Script
DATE=$(date +%Y%m%d_%H%M%S)
BACKUP_DIR="./backups"
DB_NAME="sayurin_db"

# Create backup directory
mkdir -p $BACKUP_DIR

echo "🗄️ Starting database backup..."

# Backup database
docker-compose exec -T mysql mysqldump -u root -p${DB_PASSWORD} ${DB_NAME} > ${BACKUP_DIR}/sayurin_${DATE}.sql

# Backup uploads folder
tar -czf ${BACKUP_DIR}/uploads_${DATE}.tar.gz uploads/

# Keep only last 7 days of backups
find ${BACKUP_DIR} -name "sayurin_*.sql" -mtime +7 -delete
find ${BACKUP_DIR} -name "uploads_*.tar.gz" -mtime +7 -delete

echo "✅ Backup completed: sayurin_${DATE}.sql"
echo "📁 Files backed up to: ${BACKUP_DIR}"

# Optional: Upload to cloud storage
# aws s3 cp ${BACKUP_DIR}/sayurin_${DATE}.sql s3://your-backup-bucket/
# aws s3 cp ${BACKUP_DIR}/uploads_${DATE}.tar.gz s3://your-backup-bucket/