# Mal3aby Platform - Backend Development Guide

## Table of Contents
1. [Overview](#overview)
2. [Technology Stack](#technology-stack)
3. [Database Schema](#database-schema)
4. [API Endpoints](#api-endpoints)
5. [Authentication](#authentication)
6. [Setup Instructions](#setup-instructions)
7. [Deployment](#deployment)
8. [Best Practices](#best-practices)

---

## Overview

This guide provides comprehensive instructions for building the backend API for the Mal3aby sports court booking platform. The backend will replace the current mock authentication and static data with real data persistence, payment processing, and user management.

**Current State**: Frontend with static data and client-side authentication
**Target State**: Full-stack application with Node.js/Express backend, MongoDB database, and Stripe integration

---

## Technology Stack

### Recommended Backend Technologies

| Component | Technology | Reason |
|-----------|-----------|--------|
| **Runtime** | Node.js 18+ | JavaScript/TypeScript support, large ecosystem |
| **Framework** | Express.js or Fastify | Lightweight, fast, well-documented |
| **Database** | MongoDB 4.4+ | Document-based, flexible schema, great for sports court booking |
| **ODM** | Mongoose 7+ | Type-safe schemas, validation, middleware support |
| **Authentication** | JWT + bcrypt | Stateless, scalable, secure |
| **Payments** | Stripe API | Egypt support, PCI compliant |
| **File Storage** | AWS S3 or Vercel Blob | Scalable image/document storage |
| **Real-time** | Socket.io (optional) | Live availability updates |
| **Testing** | Jest + Supertest | Unit and integration tests |
| **API Docs** | Swagger/OpenAPI | Auto-generated API documentation |

### Recommended Deployment
- **Backend**: Railway, Render, or Fly.io
- **Database**: MongoDB Atlas (Cloud) or MongoDB Community Server
- **Frontend**: Vercel (already configured)

---

## Database Schema

### MongoDB Collections & Mongoose Schemas

#### 1. Users Collection
```javascript
// models/User.js
const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

const userSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
    index: true
  },
  password: {
    type: String,
    required: true,
    minlength: 8
  },
  firstName: {
    type: String,
    required: true
  },
  lastName: {
    type: String,
    required: true
  },
  phone: {
    type: String,
    trim: true
  },
  avatarUrl: String,
  role: {
    type: String,
    enum: ['admin', 'manager', 'player'],
    default: 'player',
    index: true
  },
  status: {
    type: String,
    enum: ['active', 'inactive', 'suspended'],
    default: 'active'
  },
  emailVerified: {
    type: Boolean,
    default: false
  },
  emailVerifiedAt: Date,
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  },
  deletedAt: Date
});

// Hash password before saving
userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 10);
  next();
});

// Method to compare passwords
userSchema.methods.comparePassword = async function(password) {
  return await bcrypt.compare(password, this.password);
};

module.exports = mongoose.model('User', userSchema);
```

#### 2. Courts Collection
```javascript
// models/Court.js
const mongoose = require('mongoose');

const courtSchema = new mongoose.Schema({
  managerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true
  },
  name: {
    type: String,
    required: true
  },
  nameEn: {
    type: String,
    required: true
  },
  description: String,
  descriptionEn: String,
  city: {
    type: String,
    required: true,
    index: true
  },
  cityEn: {
    type: String,
    required: true
  },
  location: {
    type: String,
    required: true
  },
  locationEn: String,
  coordinates: {
    type: {
      type: String,
      enum: ['Point'],
      default: 'Point'
    },
    coordinates: {
      type: [Number], // [longitude, latitude]
      required: true
    }
  },
  sportType: {
    type: String,
    enum: ['padel', 'football', 'basketball', 'tennis', 'volleyball'],
    required: true,
    index: true
  },
  size: String,
  maxPlayers: {
    type: Number,
    required: true
  },
  availableSlots: {
    type: Number,
    required: true
  },
  peakPrice: {
    type: Number,
    required: true
  },
  offPeakPrice: {
    type: Number,
    required: true
  },
  currency: {
    type: String,
    default: 'EGP'
  },
  openTime: {
    type: String,
    required: true // "06:00"
  },
  closeTime: {
    type: String,
    required: true // "23:00"
  },
  status: {
    type: String,
    enum: ['active', 'inactive', 'maintenance'],
    default: 'active',
    index: true
  },
  rating: {
    type: Number,
    default: 0,
    min: 0,
    max: 5
  },
  reviewCount: {
    type: Number,
    default: 0
  },
  totalBookings: {
    type: Number,
    default: 0
  },
  images: [{
    url: String,
    caption: String,
    isPrimary: Boolean
  }],
  amenities: [String], // ['WiFi', 'AC', 'Parking', 'Restaurant']
  schedule: [{
    day: {
      type: String,
      enum: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
    },
    open: String,
    close: String,
    isOpen: Boolean
  }],
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  },
  deletedAt: Date
});

// Create geospatial index
courtSchema.index({ 'coordinates': '2dsphere' });

module.exports = mongoose.model('Court', courtSchema);
```

#### 3. Bookings Collection
```javascript
// models/Booking.js
const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
  courtId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Court',
    required: true,
    index: true
  },
  playerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true
  },
  bookingDate: {
    type: Date,
    required: true,
    index: true
  },
  startTime: {
    type: String,
    required: true // "18:00"
  },
  endTime: {
    type: String,
    required: true // "19:00"
  },
  status: {
    type: String,
    enum: ['pending_payment', 'confirmed', 'cancelled', 'completed', 'no_show'],
    default: 'pending_payment',
    index: true
  },
  amount: {
    type: Number,
    required: true
  },
  currency: {
    type: String,
    default: 'EGP'
  },
  checkInCode: {
    type: String,
    unique: true,
    sparse: true
  },
  checkInVerified: {
    type: Boolean,
    default: false
  },
  checkedInAt: Date,
  notes: String,
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  },
  deletedAt: Date
});

// Ensure unique booking (one booking per court per time slot)
bookingSchema.index(
  { courtId: 1, bookingDate: 1, startTime: 1 },
  { unique: true, sparse: true, partialFilterExpression: { deletedAt: null, status: { $ne: 'cancelled' } } }
);

module.exports = mongoose.model('Booking', bookingSchema);
```

#### 4. Payments Collection
```javascript
// models/Payment.js
const mongoose = require('mongoose');

const paymentSchema = new mongoose.Schema({
  bookingId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Booking',
    required: true,
    unique: true,
    index: true
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true
  },
  amount: {
    type: Number,
    required: true
  },
  currency: {
    type: String,
    default: 'EGP'
  },
  status: {
    type: String,
    enum: ['pending', 'completed', 'failed', 'refunded'],
    default: 'pending',
    index: true
  },
  method: {
    type: String,
    enum: ['card', 'wallet', 'cash'],
    required: true
  },
  stripePaymentIntentId: String,
  stripeChargeId: String,
  refundedAt: Date,
  refundReason: String,
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Payment', paymentSchema);
```

#### 5. Reviews Collection
```javascript
// models/Review.js
const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema({
  courtId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Court',
    required: true,
    index: true
  },
  playerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true
  },
  rating: {
    type: Number,
    required: true,
    min: 1,
    max: 5
  },
  title: String,
  content: String,
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  },
  deletedAt: Date
});

// Ensure one review per user per court
reviewSchema.index({ courtId: 1, playerId: 1 }, { unique: true, sparse: true });

module.exports = mongoose.model('Review', reviewSchema);
```

#### 6. Favorites Collection
```javascript
// models/Favorite.js
const mongoose = require('mongoose');

const favoriteSchema = new mongoose.Schema({
  playerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true
  },
  courtId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Court',
    required: true,
    index: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Unique constraint on player and court
favoriteSchema.index({ playerId: 1, courtId: 1 }, { unique: true });

module.exports = mongoose.model('Favorite', favoriteSchema);
```

#### 7. Audit Logs Collection
```javascript
// models/AuditLog.js
const mongoose = require('mongoose');

const auditLogSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    index: true
  },
  action: {
    type: String,
    required: true
  },
  resource: {
    type: String,
    required: true,
    index: true
  },
  resourceId: mongoose.Schema.Types.ObjectId,
  details: mongoose.Schema.Types.Mixed,
  ipAddress: String,
  userAgent: String,
  createdAt: {
    type: Date,
    default: Date.now,
    index: true
  }
});

module.exports = mongoose.model('AuditLog', auditLogSchema);
```

---

## API Endpoints

### Authentication Endpoints

#### Register User
```
POST /api/auth/register
Content-Type: application/json

{
  "firstName": "Ahmed",
  "lastName": "Mohamed",
  "email": "ahmed@example.com",
  "phone": "+201234567890",
  "password": "SecurePassword123!",
  "role": "player"
}

Response: 201 Created
{
  "id": "507f1f77bcf86cd799439011",
  "email": "ahmed@example.com",
  "firstName": "Ahmed",
  "role": "player",
  "token": "eyJhbGc..."
}
```

#### Login
```
POST /api/auth/login
Content-Type: application/json

{
  "email": "ahmed@example.com",
  "password": "SecurePassword123!"
}

Response: 200 OK
{
  "id": "507f1f77bcf86cd799439011",
  "email": "ahmed@example.com",
  "firstName": "Ahmed",
  "role": "player",
  "token": "eyJhbGc...",
  "refreshToken": "eyJhbGc..."
}
```

#### Refresh Token
```
POST /api/auth/refresh
Content-Type: application/json

{
  "refreshToken": "eyJhbGc..."
}

Response: 200 OK
{
  "token": "new_jwt_token",
  "refreshToken": "new_refresh_token"
}
```

#### Logout
```
POST /api/auth/logout
Authorization: Bearer {token}

Response: 200 OK
{
  "message": "Logged out successfully"
}
```

### Courts Endpoints

#### Get All Courts (with filters)
```
GET /api/courts?city=Cairo&sport_type=padel&rating=4.5&page=1&limit=10
Authorization: Bearer {token}

Response: 200 OK
{
  "data": [...],
  "total": 85,
  "page": 1,
  "limit": 10
}
```

#### Get Court by ID
```
GET /api/courts/{courtId}
Authorization: Bearer {token}

Response: 200 OK
{
  "id": "507f1f77bcf86cd799439011",
  "name": "Al Ahly Club Court",
  "city": "Cairo",
  "sportType": "padel",
  "peakPrice": 450,
  "offPeakPrice": 300,
  "rating": 4.9,
  "reviews": [...],
  ...
}
```

#### Create Court (Manager only)
```
POST /api/courts
Authorization: Bearer {token}
Content-Type: application/json

{
  "name": "New Padel Court",
  "nameEn": "New Padel Court",
  "description": "...",
  "city": "Cairo",
  "location": "Nasr City",
  "sportType": "padel",
  "peakPrice": 450,
  "offPeakPrice": 300,
  "maxPlayers": 4,
  "openTime": "06:00",
  "closeTime": "23:00",
  "amenities": ["AC", "WiFi"]
}

Response: 201 Created
{
  "id": "507f1f77bcf86cd799439011",
  ...
}
```

#### Update Court (Manager only)
```
PUT /api/courts/{courtId}
Authorization: Bearer {token}
Content-Type: application/json

{
  "name": "Updated Court Name",
  "peakPrice": 500
}

Response: 200 OK
{
  "id": "507f1f77bcf86cd799439011",
  ...
}
```

#### Delete Court (Manager only)
```
DELETE /api/courts/{courtId}
Authorization: Bearer {token}

Response: 204 No Content
```

### Bookings Endpoints

#### Get User Bookings
```
GET /api/bookings?status=confirmed&sort=-bookingDate&page=1
Authorization: Bearer {token}

Response: 200 OK
{
  "data": [...],
  "total": 5,
  "page": 1
}
```

#### Create Booking
```
POST /api/bookings
Authorization: Bearer {token}
Content-Type: application/json

{
  "courtId": "507f1f77bcf86cd799439011",
  "bookingDate": "2025-02-15",
  "startTime": "18:00",
  "endTime": "19:00"
}

Response: 201 Created
{
  "id": "507f1f77bcf86cd799439012",
  "courtId": "507f1f77bcf86cd799439011",
  "status": "pending_payment",
  "amount": 450,
  "stripeCheckoutUrl": "https://stripe.com/..."
}
```

#### Cancel Booking
```
DELETE /api/bookings/{bookingId}
Authorization: Bearer {token}

Response: 200 OK
{
  "message": "Booking cancelled",
  "refund": { ... }
}
```

#### Check-in to Booking
```
POST /api/bookings/{bookingId}/check-in
Authorization: Bearer {token}
Content-Type: application/json

{
  "qrCode": "QR123456"
}

Response: 200 OK
{
  "message": "Checked in successfully"
}
```

### Payments Endpoints

#### Create Payment Intent
```
POST /api/payments/intent
Authorization: Bearer {token}
Content-Type: application/json

{
  "bookingId": "507f1f77bcf86cd799439012",
  "amount": 450,
  "currency": "EGP"
}

Response: 201 Created
{
  "clientSecret": "pi_...",
  "paymentIntentId": "pi_..."
}
```

#### Confirm Payment
```
POST /api/payments/confirm
Authorization: Bearer {token}
Content-Type: application/json

{
  "paymentIntentId": "pi_...",
  "bookingId": "507f1f77bcf86cd799439012"
}

Response: 200 OK
{
  "status": "succeeded",
  "booking": { ... }
}
```

### Reviews Endpoints

#### Get Court Reviews
```
GET /api/courts/{courtId}/reviews
Response: 200 OK
{
  "data": [...],
  "averageRating": 4.8,
  "total": 42
}
```

#### Create Review
```
POST /api/courts/{courtId}/reviews
Authorization: Bearer {token}
Content-Type: application/json

{
  "rating": 5,
  "title": "Excellent court!",
  "content": "Great facilities and friendly staff"
}

Response: 201 Created
```

### Favorites Endpoints

#### Get User Favorites
```
GET /api/favorites
Authorization: Bearer {token}

Response: 200 OK
{
  "data": [
    { "id": "507f...", "courtId": "507f...", "name": "Court Name" }
  ],
  "total": 3
}
```

#### Add Favorite
```
POST /api/favorites
Authorization: Bearer {token}
Content-Type: application/json

{
  "courtId": "507f1f77bcf86cd799439011"
}

Response: 201 Created
```

#### Remove Favorite
```
DELETE /api/favorites/{courtId}
Authorization: Bearer {token}

Response: 204 No Content
```

---

## Authentication

### JWT Implementation

```javascript
// utils/jwt.js
const jwt = require('jsonwebtoken');

function generateToken(userId, role, expiresIn = '24h') {
  return jwt.sign(
    { userId, role },
    process.env.JWT_SECRET,
    { expiresIn }
  );
}

function generateRefreshToken(userId) {
  return jwt.sign(
    { userId },
    process.env.JWT_REFRESH_SECRET,
    { expiresIn: '7d' }
  );
}

function verifyToken(token) {
  try {
    return jwt.verify(token, process.env.JWT_SECRET);
  } catch (error) {
    return null;
  }
}

function verifyRefreshToken(token) {
  try {
    return jwt.verify(token, process.env.JWT_REFRESH_SECRET);
  } catch (error) {
    return null;
  }
}

module.exports = {
  generateToken,
  generateRefreshToken,
  verifyToken,
  verifyRefreshToken
};
```

### Middleware: Protect Routes

```javascript
// middleware/auth.js
const { verifyToken } = require('../utils/jwt');

function authenticateToken(req, res, next) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'Access token required' });
  }

  const decoded = verifyToken(token);
  if (!decoded) {
    return res.status(403).json({ error: 'Invalid or expired token' });
  }

  req.userId = decoded.userId;
  req.role = decoded.role;
  next();
}

function authorizeRole(allowedRoles) {
  return (req, res, next) => {
    if (!allowedRoles.includes(req.role)) {
      return res.status(403).json({ error: 'Insufficient permissions' });
    }
    next();
  };
}

module.exports = { authenticateToken, authorizeRole };
```

---

## Setup Instructions

### Step 1: Initialize Backend Project

```bash
# Create directory
mkdir mal3aby-backend
cd mal3aby-backend

# Initialize Node.js project
npm init -y

# Install core dependencies
npm install express cors dotenv mongoose bcrypt jsonwebtoken

# Install Stripe
npm install stripe

# Dev dependencies
npm install --save-dev nodemon typescript ts-node @types/express @types/node

# Create src directory
mkdir src
```

### Step 2: Create Environment Variables

Create `.env.local` file in root:

```env
# MongoDB
MONGODB_URI="mongodb+srv://username:password@cluster.mongodb.net/mal3aby"
# For local: MONGODB_URI="mongodb://localhost:27017/mal3aby"

# JWT
JWT_SECRET="your_jwt_secret_key_here_min_32_chars_long"
JWT_REFRESH_SECRET="your_refresh_secret_key_here_min_32_chars_long"

# Stripe
STRIPE_SECRET_KEY="sk_test_..."
STRIPE_PUBLISHABLE_KEY="pk_test_..."
STRIPE_WEBHOOK_SECRET="whsec_..."

# Server
PORT=3000
NODE_ENV="development"

# Email (Optional)
SMTP_HOST="smtp.gmail.com"
SMTP_PORT="587"
SMTP_USER="your_email@gmail.com"
SMTP_PASSWORD="your_app_password"
```

### Step 3: Connect to MongoDB

```bash
# Option 1: Use MongoDB Atlas (Cloud) - Recommended
# 1. Go to https://www.mongodb.com/cloud/atlas
# 2. Create free account
# 3. Create a cluster
# 4. Get connection string
# 5. Add to .env.local as MONGODB_URI

# Option 2: Use Local MongoDB
# 1. Install MongoDB Community Server
# 2. Start MongoDB service
# 3. Use: MONGODB_URI="mongodb://localhost:27017/mal3aby"
```

### Step 4: Create Mongoose Connection

Create `src/config/database.js`:

```javascript
const mongoose = require('mongoose');

async function connectDB() {
  try {
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('MongoDB connected successfully');
  } catch (error) {
    console.error('MongoDB connection error:', error);
    process.exit(1);
  }
}

module.exports = connectDB;
```

### Step 5: Create Express Server

Create `src/server.js`:

```javascript
const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/database');

dotenv.config({ path: '.env.local' });

const app = express();

// Connect to MongoDB
connectDB();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/courts', require('./routes/courts'));
app.use('/api/bookings', require('./routes/bookings'));
app.use('/api/payments', require('./routes/payments'));
app.use('/api/reviews', require('./routes/reviews'));
app.use('/api/favorites', require('./routes/favorites'));

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.statusCode || 500).json({
    error: process.env.NODE_ENV === 'production'
      ? 'Internal server error'
      : err.message
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
```

### Step 6: Create Auth Routes

Create `src/routes/auth.js`:

```javascript
const express = require('express');
const User = require('../models/User');
const { generateToken, generateRefreshToken } = require('../utils/jwt');

const router = express.Router();

// Register
router.post('/register', async (req, res) => {
  try {
    const { email, password, firstName, lastName, phone, role } = req.body;

    // Check if user exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ error: 'Email already registered' });
    }

    // Create user
    const user = new User({
      email,
      password,
      firstName,
      lastName,
      phone,
      role: role || 'player'
    });

    await user.save();

    // Generate tokens
    const token = generateToken(user._id, user.role);
    const refreshToken = generateRefreshToken(user._id);

    res.status(201).json({
      id: user._id,
      email: user.email,
      firstName: user.firstName,
      role: user.role,
      token,
      refreshToken
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    const isValidPassword = await user.comparePassword(password);
    if (!isValidPassword) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    const token = generateToken(user._id, user.role);
    const refreshToken = generateRefreshToken(user._id);

    res.json({
      id: user._id,
      email: user.email,
      firstName: user.firstName,
      role: user.role,
      token,
      refreshToken
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
```

### Step 7: Update package.json

```json
{
  "name": "mal3aby-backend",
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "nodemon src/server.js",
    "start": "node src/server.js",
    "test": "jest"
  },
  "dependencies": {
    "express": "^4.18.2",
    "mongoose": "^7.5.0",
    "cors": "^2.8.5",
    "dotenv": "^16.3.1",
    "bcrypt": "^5.1.1",
    "jsonwebtoken": "^9.1.0",
    "stripe": "^12.13.0"
  },
  "devDependencies": {
    "nodemon": "^3.0.1",
    "typescript": "^5.2.2",
    "ts-node": "^10.9.1",
    "@types/express": "^4.17.18",
    "@types/node": "^20.5.9",
    "jest": "^29.7.0",
    "supertest": "^6.3.3"
  }
}
```

### Step 8: Start Development Server

```bash
# Install all dependencies
npm install

# Start dev server with hot reload
npm run dev

# Server will run on http://localhost:3000
```

---

## Frontend Integration

### Update Frontend Environment

Add to your Vercel project environment variables:

```
NEXT_PUBLIC_API_URL=http://localhost:3000/api (development)
NEXT_PUBLIC_API_URL=https://your-backend.railway.app/api (production)
```

### Create API Client

Create `lib/api-client.ts` in frontend:

```typescript
const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api';

export async function apiCall(
  endpoint: string,
  options: RequestInit = {}
) {
  const token = localStorage.getItem('authToken');
  
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    ...options.headers,
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE}${endpoint}`, {
    ...options,
    headers,
  });

  if (!response.ok) {
    throw new Error(await response.text());
  }

  return response.json();
}

export const authAPI = {
  login: (email: string, password: string) =>
    apiCall('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    }),
  register: (data: any) =>
    apiCall('/auth/register', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
};

export const courtsAPI = {
  getAll: (params?: Record<string, any>) => {
    const query = new URLSearchParams(params).toString();
    return apiCall(`/courts${query ? '?' + query : ''}`);
  },
  getById: (id: string) =>
    apiCall(`/courts/${id}`),
  create: (data: any) =>
    apiCall('/courts', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
};
```

---

## Deployment

### Deploy Backend to Railway

```bash
# Install Railway CLI
npm install -g @railway/cli

# Login
railway login

# Create new Railway project
railway init

# Deploy
railway up

# Set environment variables in Railway dashboard
# - MONGODB_URI
# - JWT_SECRET
# - JWT_REFRESH_SECRET
# - STRIPE_SECRET_KEY
# - STRIPE_WEBHOOK_SECRET
# - NODE_ENV=production
```

### Alternative: Deploy to Render

```bash
# 1. Push code to GitHub
# 2. Go to https://render.com
# 3. Create new Web Service
# 4. Connect GitHub repository
# 5. Set build command: npm install
# 6. Set start command: npm start
# 7. Add environment variables in dashboard
```

### Setup MongoDB Atlas

1. Go to https://www.mongodb.com/cloud/atlas
2. Create free account
3. Create cluster
4. Get connection string
5. Add to Vercel and Railway/Render environment variables as `MONGODB_URI`

### Setup Stripe Webhooks

```bash
# Install Stripe CLI
brew install stripe/stripe-cli/stripe

# Listen for webhook events
stripe listen --forward-to http://localhost:3000/api/webhooks/stripe

# Use signing secret from output in .env.local
STRIPE_WEBHOOK_SECRET="whsec_..."
```

---

## Best Practices

### 1. Error Handling

```javascript
class AppError extends Error {
  constructor(message, statusCode) {
    super(message);
    this.statusCode = statusCode;
  }
}

// Usage
if (!booking) {
  throw new AppError('Booking not found', 404);
}
```

### 2. Input Validation with Mongoose

```javascript
const courtSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Court name is required'],
    minlength: [3, 'Name must be at least 3 characters'],
    maxlength: [255, 'Name cannot exceed 255 characters']
  },
  peakPrice: {
    type: Number,
    required: true,
    min: [0, 'Price cannot be negative']
  }
});
```

### 3. Rate Limiting

```javascript
const rateLimit = require('express-rate-limit');

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
  message: 'Too many requests from this IP, please try again later.'
});

app.use('/api/', limiter);
```

### 4. Database Transactions

```javascript
const session = await mongoose.startSession();
session.startTransaction();

try {
  const booking = await Booking.create([bookingData], { session });
  const payment = await Payment.create([paymentData], { session });
  await session.commitTransaction();
} catch (error) {
  await session.abortTransaction();
  throw error;
} finally {
  session.endSession();
}
```

### 5. Pagination

```javascript
router.get('/courts', async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const skip = (page - 1) * limit;

  const total = await Court.countDocuments();
  const courts = await Court.find()
    .limit(limit)
    .skip(skip);

  res.json({
    data: courts,
    total,
    page,
    pages: Math.ceil(total / limit)
  });
});
```

### 6. Logging

```javascript
function logger(req, res, next) {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.path}`);
  next();
}

app.use(logger);
```

---

## Testing

### Setup Jest

```bash
npm install --save-dev jest supertest
npx jest --init
```

### Example Test

```javascript
// tests/auth.test.js
const request = require('supertest');
const app = require('../src/server');
const User = require('../src/models/User');

describe('Auth Endpoints', () => {
  beforeEach(async () => {
    await User.deleteMany({});
  });

  it('should register a new user', async () => {
    const response = await request(app)
      .post('/api/auth/register')
      .send({
        email: 'test@example.com',
        password: 'Test123456!',
        firstName: 'Test',
        lastName: 'User'
      });

    expect(response.status).toBe(201);
    expect(response.body).toHaveProperty('token');
    expect(response.body.email).toBe('test@example.com');
  });

  it('should login with valid credentials', async () => {
    // Create user first
    const user = new User({
      email: 'test@example.com',
      password: 'Test123456!',
      firstName: 'Test',
      lastName: 'User'
    });
    await user.save();

    const response = await request(app)
      .post('/api/auth/login')
      .send({
        email: 'test@example.com',
        password: 'Test123456!'
      });

    expect(response.status).toBe(200);
    expect(response.body).toHaveProperty('token');
  });
});
```

---

## Troubleshooting

| Issue | Solution |
|-------|----------|
| MongoDB connection error | Check MONGODB_URI, ensure cluster is accessible, whitelist IP in MongoDB Atlas |
| JWT verification fails | Ensure JWT_SECRET is same in .env across all environments |
| Stripe payments not working | Check Stripe keys, ensure webhook is set up, use test keys for development |
| CORS errors | Add frontend domain to cors() options: `cors({ origin: process.env.FRONTEND_URL })` |
| Port already in use | Change PORT in .env or kill process: `lsof -i :3000 && kill -9 <PID>` |
| Mongoose validation error | Check schema requirements and field types, ensure data matches schema |

---

## Useful MongoDB Queries

```javascript
// Count bookings by court
db.bookings.aggregate([
  { $group: { _id: "$courtId", count: { $sum: 1 } } }
])

// Get top-rated courts
db.courts.find().sort({ rating: -1 }).limit(10)

// Find bookings by date range
db.bookings.find({
  bookingDate: {
    $gte: new Date('2025-01-01'),
    $lt: new Date('2025-02-01')
  }
})

// Calculate total revenue
db.payments.aggregate([
  { $match: { status: 'completed' } },
  { $group: { _id: null, total: { $sum: "$amount" } } }
])
```

---

## Support & Resources

- **MongoDB Docs**: https://docs.mongodb.com
- **Mongoose Docs**: https://mongoosejs.com/docs
- **Express.js**: https://expressjs.com/
- **Stripe API**: https://stripe.com/docs/api
- **JWT**: https://jwt.io/
- **MongoDB Atlas**: https://www.mongodb.com/cloud/atlas

---

**Document Version**: 2.0 (MongoDB Edition)
**Last Updated**: January 2025
**For**: Mal3aby Backend Development Team
