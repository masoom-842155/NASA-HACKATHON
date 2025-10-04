# 🚀 User Database Setup Guide

This guide will help you set up user creation in your database using API endpoints instead of webhooks.

## 📋 Prerequisites

1. **Database Setup**: Make sure your PostgreSQL database is running
2. **Environment Variables**: Ensure your `.env` file has the correct `DATABASE_URL`
3. **Prisma**: Make sure Prisma is configured and the database is migrated

## 🔧 Setup Steps

### 1. Database Migration
```bash
# Generate Prisma client
npx prisma generate

# Push schema to database
npx prisma db push

# Optional: View your database
npx prisma studio
```

### 2. Test Database Connection
```bash
# Run the database setup script
node scripts/setup-database.js
```

### 3. Environment Variables
Make sure your `.env` file contains:
```env
DATABASE_URL="postgresql://username:password@localhost:5432/nasa_db"
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY="your_clerk_publishable_key"
CLERK_SECRET_KEY="your_clerk_secret_key"
```

## 🔄 How It Works

### User Creation Flow:
1. **User signs up/signs in** with Clerk
2. **UserInitializer component** detects authentication
3. **API call** to `/api/user/ensure` checks if user exists in database
4. **If user doesn't exist**: Creates new user in database
5. **If user exists**: Updates user info if needed
6. **Success notification** shown to user

### API Endpoints:

#### `POST /api/user/ensure`
- **Purpose**: Ensures user exists in database
- **Input**: User data from Clerk
- **Output**: User object and creation status
- **Usage**: Called automatically by UserInitializer

#### `GET /api/user/profile`
- **Purpose**: Gets user profile from database
- **Output**: User data from database
- **Usage**: For displaying user information

#### `PUT /api/user/profile`
- **Purpose**: Updates user profile
- **Input**: Updated user data
- **Output**: Updated user object
- **Usage**: For user profile updates

## 🧪 Testing

### 1. Test Database Connection
```bash
curl http://localhost:3000/api/health/database
```

### 2. Test User Creation
1. Sign up/sign in to your app
2. Check the browser console for logs
3. Check your database for the new user
4. You should see a success toast notification

### 3. Check Database
```bash
# View users in database
npx prisma studio
```

## 🐛 Troubleshooting

### Common Issues:

#### 1. "User not found in database"
- **Cause**: UserInitializer didn't run or failed
- **Solution**: Refresh the page or check console logs

#### 2. "Database connection failed"
- **Cause**: Wrong DATABASE_URL or database not running
- **Solution**: Check your DATABASE_URL and ensure PostgreSQL is running

#### 3. "Authentication error"
- **Cause**: Clerk configuration issue
- **Solution**: Check your Clerk environment variables

### Debug Steps:
1. **Check console logs** in browser developer tools
2. **Check database** using `npx prisma studio`
3. **Test API endpoints** using curl or Postman
4. **Check environment variables** are correct

## 📊 Monitoring

### Database Health Check:
```bash
curl http://localhost:3000/api/health/database
```

### User Count:
```sql
SELECT COUNT(*) FROM users;
```

### Recent Users:
```sql
SELECT * FROM users ORDER BY "createdAt" DESC LIMIT 10;
```

## 🎯 Key Features

- ✅ **Automatic user creation** when they first sign in
- ✅ **User data synchronization** between Clerk and database
- ✅ **Error handling** with user-friendly messages
- ✅ **Success notifications** for new users
- ✅ **Database health monitoring**
- ✅ **No webhooks required** - simple API-based approach

## 🔄 User Flow Diagram

```
User Signs In → UserInitializer → /api/user/ensure → Database Check
                                                      ↓
                                              User Exists? → Yes → Update Info
                                                      ↓
                                                     No → Create User
                                                      ↓
                                              Success Toast → User Ready
```

This approach is much simpler than webhooks and gives you full control over when and how users are created in your database!
