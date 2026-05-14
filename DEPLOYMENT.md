# Deployment Guide

## Prerequisites

- Node.js 18+
- PostgreSQL database
- npm or yarn

## Setup Steps

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment

Copy `.env.example` to `.env` and update the values:

```env
DATABASE_URL="postgresql://user:password@host:5432/database"
JWT_SECRET="generate-a-strong-random-string"
NEXT_PUBLIC_APP_URL="https://your-production-domain.com"
```

### 3. Setup Database

```bash
# Generate Prisma client
npm run db:generate

# Push schema to database
npm run db:push

# Seed initial data (optional)
npm run db:seed
```

### 4. Build for Production

```bash
npm run build
```

### 5. Start Production Server

```bash
npm start
```

## Production Checklist

- [ ] Set secure JWT_SECRET (use `openssl rand -base64 32`)
- [ ] Configure DATABASE_URL with production database
- [ ] Set NEXT_PUBLIC_APP_URL to your production domain
- [ ] Enable HTTPS/SSL
- [ ] Set up proper database backup strategy
- [ ] Configure environment variables in deployment platform

## Deployment Platforms

### Vercel (Recommended)
1. Connect your GitHub repository to Vercel
2. Add environment variables in Vercel dashboard
3. Deploy automatically on push

### Docker
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

### PM2 (Self-hosted)
```bash
npm install -g pm2
pm2 start npm --name "insticomm" -- start
```

## Default Login Credentials (after seeding)

- **Super Admin:** superadmin@insticomm.com / superadmin123
- **Institution Admin:** admin@harvard.com / admin123