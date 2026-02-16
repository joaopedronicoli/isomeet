#!/bin/bash
set -e

cd /opt/apps/isomeet
git pull

echo "Building Docker image..."
docker build --no-cache -t isomeet:latest .

echo "Running database migrations..."
docker run --rm \
  --network network_public \
  -e DATABASE_URL="postgresql://${DB_USER}:${DB_PASS}@${DB_HOST}:5432/isomeet" \
  isomeet:latest \
  npx prisma migrate deploy

echo "Updating service..."
docker service update --force isomeet_app

echo "Deploy complete!"
