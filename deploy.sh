#!/bin/bash

# Sayurin Deployment Script
echo "🚀 Deploying Sayurin E-commerce..."

# Pull latest code
git pull origin main

# Build and start services
docker-compose down
docker-compose build --no-cache
docker-compose up -d

# Wait for services to be ready
echo "⏳ Waiting for services to start..."
sleep 30

# Health check
echo "🔍 Checking service health..."
curl -f http://localhost/health && echo "✅ Frontend OK"
curl -f http://localhost:3001/api/health && echo "✅ Backend OK"

# Show status
docker-compose ps

echo "🎉 Deployment complete!"
echo "🌐 Website: http://your-domain.com"
echo "📊 Admin: http://your-domain.com (login as admin)"