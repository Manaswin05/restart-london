# Multi-stage build for RESTART London
# Stage 1: Build React frontend
FROM node:20-alpine AS frontend-builder

WORKDIR /app

# Copy package files
COPY package.json ./

# Install dependencies (clean install, no lock file to avoid native binding issues)
RUN npm install

# Copy all source files needed for build
COPY src ./src
COPY index.html ./
COPY vite.config.ts ./
COPY tsconfig.json ./
COPY metadata.json ./

# Build frontend
RUN npm run build

# Stage 2: Runtime with Python
FROM python:3.11-slim

WORKDIR /app

# Copy built frontend from stage 1
COPY --from=frontend-builder /app/dist ./dist

# Copy backend
COPY backend ./backend

# Install Python dependencies
RUN pip install --no-cache-dir -r backend/requirements.txt

# Expose port
EXPOSE 5000

# Set environment
ENV FLASK_ENV=production

# Start Flask server
CMD ["python", "backend/app.py"]
