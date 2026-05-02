# Multi-stage build for RESTART London
# Stage 1: Build React frontend
FROM node:18-alpine AS frontend-builder

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy source
COPY src ./src
COPY public ./public
COPY index.html vite.config.ts tsconfig.json tailwind.config.js postcss.config.js ./

# Build frontend
RUN npm run build

# Stage 2: Runtime with Python and Node
FROM python:3.11-slim

WORKDIR /app

# Install Node.js
RUN apt-get update && apt-get install -y nodejs npm && rm -rf /var/lib/apt/lists/*

# Copy built frontend from stage 1
COPY --from=frontend-builder /app/dist ./dist

# Copy backend
COPY backend ./backend
COPY backend/requirements.txt ./

# Install Python dependencies
RUN pip install --no-cache-dir -r requirements.txt

# Expose port
EXPOSE 5000

# Set environment
ENV FLASK_ENV=production

# Start Flask server
CMD ["python", "backend/app.py"]
