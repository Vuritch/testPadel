# Mal3aby Platform - Complete Logic Flow Documentation

## System Overview

Mal3aby is a sports court booking platform with three primary user roles: **Admin**, **Court Manager**, and **Player**. Each role has distinct capabilities and follows a specific workflow.

---

## User Roles & Responsibilities

### 1. ADMIN (System Administrator)
**Responsibilities:**
- Monitor all platform activity
- Manage court managers and verify licenses
- View system analytics and reports
- Handle disputes and escalations
- Manage system-wide settings

**Key Pages:**
- Dashboard: `/dashboard/admin`
- Manage Courts: `/dashboard/admin/courts`
- Manage Users: `/dashboard/admin/users`
- Audit Logs: `/dashboard/admin/audit-logs`

---

### 2. COURT MANAGER (Business Owner)
**Registration Flow:**
```
1. Click "Sign Up" → Select "Court Manager" tab
2. Fill Personal Info (Name, Email, Phone, Password)
3. Fill Business Info:
   - Business Name (Arabic & English)
   - License Number (Must be verified by admin)
   - Business Description (Arabic & English)
4. Select Subscription Plan:
   - Starter: 3 courts, 200 EGP/month
   - Pro: 10 courts, 500 EGP/month
   - Enterprise: Unlimited courts, 1200 EGP/month
5. Create Account
6. Redirected to Setup Page → Can start adding courts
```

**Subscription Benefits:**
| Feature | Starter | Pro | Enterprise |
|---------|---------|-----|-----------|
| Courts Limit | 3 | 10 | 50+ |
| Analytics | Basic | Advanced | Premium + Custom |
| Support | Email | Priority Email | 24/7 Phone |
| Custom Pricing | No | Yes | Yes + API |
| Branding | Default | Customizable | White-label |

**Manager Workflows:**

#### Court Creation
```
Manager Dashboard → My Courts → Add Court
↓
Form Fields:
- Court Name (AR + EN)
- City (Dropdown)
- Sport Type (Padel, Football, Basketball, Tennis, Volleyball)
- Location Details (AR + EN)
- Peak Price (Morning/Evening)
- Off-Peak Price (Afternoon)
- Description (AR + EN)
↓
Validation:
- All fields required
- Prices > 0
- Check court limit
↓
Success → Added to manager's courts list
```

#### Court Management
Each court card shows:
- Status Badge (Active/Inactive)
- Image Gallery
- Sport Type
- Operating Hours
- Rating (from players)
- Total Bookings
- Price per Hour

**Manager Actions:**
- **View**: See full court details
- **Edit**: Update court information and pricing
- **Schedule**: Set operating hours and peak times
- **Pricing**: Adjust seasonal/daily pricing
- **Delete**: Remove court (soft delete)

**Key Dashboard Metrics:**
- Total Revenue (Month/Year)
- Total Bookings
- Number of Courts
- Occupancy Rate
- Court Performance Chart
- Recent Bookings Table
- Today's Check-ins Alert

---

### 3. PLAYER (End User)
**Registration Flow:**
```
1. Click "Sign Up" → Select "Player" tab
2. Fill Info (Name, Email, Phone, Password)
3. Create Account
4. Redirected to Player Dashboard
```

**Player Workflows:**

#### Browse & Book Courts
```
Player Dashboard → Browse Courts
↓
Filter/Search Options:
- City
- Sport Type
- Date Range
- Price Range
- Ratings
↓
View Court Details:
- Images
- Description
- Amenities
- Schedule
- Pricing
- Reviews & Ratings
↓
Select Time Slot
↓
Choose Payment Method
↓
Confirm Booking
↓
Receive Check-in Code (QR)
```

#### Booking Status Flow
```
Pending Payment → Player completes payment
↓
Confirmed → Booking locked, check-in code generated
↓
On Date:
- Check-in with QR code or manual code
- Manager marks attendance
↓
Completed → Booking marked as completed
↓
Post-Booking:
- Can leave review
- Add to favorites
- Rebook if needed
```

**Player Dashboard Features:**
- Upcoming Bookings (with check-in codes)
- Booking Calendar
- Total Spending
- Completed Bookings
- Recommended Courts (based on history)
- Payment History
- Favorites List

---

## Subscription & Billing Logic

### Manager Subscription Lifecycle
```
New Manager Signs Up
↓
Select Plan (Starter/Pro/Enterprise)
↓
First 7 days = Trial (no charge)
↓
Auto-billing on Day 8
↓
Monthly Renewal:
  - Auto-renew if enabled
  - Email reminder before expiry
  - Graceful downgrade if not renewed
↓
Can upgrade/downgrade anytime
```

### Court Limit Enforcement
```
Manager has 3-court limit (Starter plan)
↓
Can create up to 3 courts
↓
When adding 4th court:
- Show warning: "You've reached your limit"
- Display "Upgrade Plan" button
- Suggest Pro or Enterprise plan
↓
After upgrade to Pro (10 courts):
- Can immediately add more courts
```

---

## Data Models & Relationships

### Core Entities

#### User
```typescript
{
  id: string
  name: string
  email: string
  phone: string
  role: "admin" | "manager" | "player"
  createdAt: Date
  managerAccount?: ManagerAccount (if manager)
  subscription?: Subscription (if manager)
  isSubscriptionActive: boolean
}
```

#### ManagerAccount
```typescript
{
  id: string
  userId: string
  businessName: string
  businessNameEn: string
  description: string
  descriptionEn: string
  license: string
  licenseVerified: boolean
  subscription: Subscription
  createdAt: Date
  isActive: boolean
  totalRevenue: number
}
```

#### Court
```typescript
{
  id: string
  name: string
  nameEn: string
  managerId: string
  city: string
  location: string
  sportType: "padel" | "football" | "basketball" | "tennis" | "volleyball"
  status: "active" | "inactive" | "maintenance"
  peakPrice: number
  offPeakPrice: number
  rating: number
  totalBookings: number
  schedule: {
    day: string
    openTime: string
    closeTime: string
    peakStart: string
    peakEnd: string
  }[]
  amenities: string[]
  images: string[]
  createdAt: Date
}
```

#### Booking
```typescript
{
  id: string
  courtId: string
  playerId: string
  date: Date
  startTime: string
  endTime: string
  status: "pending_payment" | "confirmed" | "cancelled" | "completed" | "no_show"
  amount: number
  checkInCode: string
  createdAt: Date
}
```

#### Subscription
```typescript
{
  id: string
  managerId: string
  plan: "starter" | "pro" | "enterprise"
  status: "active" | "cancelled" | "expired"
  startDate: Date
  endDate: Date
  courtsLimit: number
  price: number
  features: string[]
  renewalDate: Date
  autoRenew: boolean
}
```

---

## Backend API Endpoints (MongoDB with Node.js/Express)

### Authentication Endpoints
```
POST /api/auth/register
  Body: { email, password, name, phone, role }
  Returns: { user, token }

POST /api/auth/register-manager
  Body: { email, password, businessName, license, subscriptionPlan, ... }
  Returns: { user, subscription, token }

POST /api/auth/login
  Body: { email, password }
  Returns: { user, token }

POST /api/auth/logout
  Returns: { success }
```

### Manager Endpoints
```
GET /api/managers/:managerId
  Returns: ManagerAccount with subscription details

GET /api/managers/:managerId/courts
  Returns: Array of manager's courts

POST /api/managers/:managerId/courts
  Body: { name, city, sportType, pricing, ... }
  Returns: Created court object

PUT /api/managers/:managerId/courts/:courtId
  Body: { fields to update }
  Returns: Updated court

DELETE /api/managers/:managerId/courts/:courtId
  Returns: { success }

GET /api/managers/:managerId/bookings
  Returns: Array of bookings for manager's courts

GET /api/managers/:managerId/revenue
  Query: { startDate, endDate }
  Returns: { totalRevenue, breakdown, trends }

PUT /api/managers/:managerId/subscription
  Body: { plan, autoRenew }
  Returns: Updated subscription
```

### Court Endpoints
```
GET /api/courts
  Query: { city, sportType, date, priceRange }
  Returns: Filtered courts array

GET /api/courts/:courtId
  Returns: Court details with bookings and reviews

GET /api/courts/:courtId/availability
  Query: { date }
  Returns: Available time slots for that day

GET /api/courts/:courtId/reviews
  Returns: Court reviews and ratings
```

### Booking Endpoints
```
POST /api/bookings
  Body: { courtId, playerId, date, startTime, endTime, amount }
  Returns: Created booking with check-in code

GET /api/bookings/:bookingId
  Returns: Booking details

PUT /api/bookings/:bookingId
  Body: { status, payment_status }
  Returns: Updated booking

GET /api/players/:playerId/bookings
  Returns: Player's bookings with filters

POST /api/bookings/:bookingId/check-in
  Body: { code or qrData }
  Returns: { success, booking updated }
```

### Payment Endpoints
```
POST /api/payments
  Body: { bookingId, amount, method }
  Returns: Payment record

GET /api/payments/:paymentId
  Returns: Payment details

PUT /api/payments/:paymentId
  Body: { status }
  Returns: Updated payment
```

---

## State Management Flow

### Authentication State
```
Login → User set in context
↓
Check role → Route to appropriate dashboard
↓
Middleware validates token on protected routes
↓
User can logout → Clear context + localStorage + cookies
```

### Court Management State
```
Manager adds court → Form validation
↓
Create request to backend
↓
Backend:
  - Validate data
  - Check court limit
  - Create court object
  - Assign to manager
  - Return court with ID
↓
Frontend updates manager's courts list
↓
Show success toast
```

### Booking State
```
Player selects court
↓
View available slots (from backend)
↓
Select date/time
↓
Add to cart or direct payment
↓
Payment processing (Stripe integration)
↓
Backend creates booking with pending_payment status
↓
After payment confirmed → status = confirmed
↓
Manager notified of new booking
↓
Check-in code generated and sent to player
```

---

## Real-Time Features (WebSocket)

### Live Updates
```
Court Availability:
- When booking created → Update availability for that court
- When booking cancelled → Free up slots
- Manager updates pricing → Players see new rates

Notifications:
- New booking → Send to manager
- Booking cancelled → Notify player
- Payment received → Notify manager
- Approaching booking time → Remind player
```

---

## Validation & Security

### Input Validation
```
User Registration:
- Email: Valid format + unique check
- Password: Min 6 chars, must contain uppercase + number
- Phone: Valid phone format
- Name: 2-50 characters

Manager Registration:
- All above +
- Business Name: 3-100 characters
- License: Must be unique

Court Creation:
- Name: 2-100 characters
- City: Must exist in system
- Sport Type: One of allowed types
- Prices: Must be > 0 and < max allowed
- Schedule: Valid times (open < close)

Booking:
- Date: Must be future date
- Time: Must be within court hours
- Must not conflict with existing booking
- Player must have payment method on file
```

### Security Measures
```
Authentication:
- JWT tokens with 7-day expiration
- Refresh tokens for extended sessions
- Password hashing with bcrypt

Authorization:
- Middleware validates role on protected routes
- Manager can only access own courts
- Player can only view own bookings

Data Protection:
- HTTPS only
- Sensitive data encrypted in database
- Audit logs for all admin actions
- Payment data processed through Stripe (PCI compliant)

Rate Limiting:
- Login attempts: 5 per 15 minutes
- Booking creation: 10 per hour per user
- API calls: 100 per minute per authenticated user
```

---

## Error Handling

### Common Errors & Recovery

```
1. Subscription Expired
   → Manager can't add new courts
   → Show: "Upgrade your subscription"
   → Action: Redirect to upgrade page

2. Court Limit Reached
   → Can't create new court
   → Show: Warning with upgrade option
   → Action: Suggest Pro/Enterprise plan

3. Payment Failed
   → Booking status = pending_payment
   → Show: "Payment failed, please retry"
   → Action: Allow user to retry payment

4. Booking Conflict
   → Can't create overlapping booking
   → Show: "Time slot not available"
   → Action: Suggest nearby available times

5. Session Expired
   → Redirect to login
   → Show: "Session expired, please log in again"
   → Preserve redirect URL
```

---

## Dashboard Metrics & Analytics

### Manager Dashboard
```
KPIs:
- Total Revenue (Month/Year)
- Total Bookings
- Number of Courts
- Occupancy Rate (%)
- Average Rating

Charts:
- Monthly Revenue Trend
- Court Performance Comparison
- Booking Status Breakdown
- Peak Hours Analysis

Tables:
- Recent Bookings
- Top Performing Courts
- Player Reviews
- Payment Transactions
```

### Admin Dashboard
```
KPIs:
- Total Platform Revenue
- Total Courts
- Total Users
- Active Subscriptions
- Booking Success Rate

Charts:
- User Growth Trend
- Revenue by Manager
- Sport Type Distribution
- City-wise Performance
- Subscription Plan Distribution

Tables:
- Recent Registrations
- Top Performing Courts
- Pending Verifications
- Reported Issues
```

---

## Testing Credentials

### Demo Users (Static Data)

**Admin:**
- Email: `admin@mal3aby.com`
- Password: `demo123`

**Manager 1:**
- Email: `manager@mal3aby.com`
- Password: `demo123`
- Courts: 2 (Padel, Football)
- Subscription: Pro Plan

**Manager 2:**
- Email: `manager2@mal3aby.com`
- Password: `demo123`
- Courts: 1 (Basketball)
- Subscription: Starter Plan

**Player 1:**
- Email: `player@mal3aby.com`
- Password: `demo123`

**Player 2:**
- Email: `player2@mal3aby.com`
- Password: `demo123`

---

## Development Roadmap

### Phase 1 (Complete - Current)
- User authentication & roles
- Manager court creation
- Player court browsing
- Booking system
- Static data

### Phase 2 (Backend Development)
- MongoDB database setup
- API endpoints (all routes)
- Payment integration (Stripe)
- Email notifications
- Real-time updates (WebSocket)

### Phase 3 (Enhancements)
- QR check-in system
- Advanced analytics
- Reviews & ratings system
- Favorites & wishlists
- Admin verification workflow
- Subscription billing automation

### Phase 4 (Scaling)
- Performance optimization
- Admin dashboard redesign
- Mobile app
- 3rd party integrations
- White-label solution

---

## Deployment Checklist

- [ ] Frontend deployed to Vercel
- [ ] Backend API deployed to Railway/Render
- [ ] MongoDB Atlas database configured
- [ ] Environment variables set
- [ ] Stripe test keys configured
- [ ] SendGrid email service active
- [ ] HTTPS enabled
- [ ] Rate limiting enabled
- [ ] Error tracking (Sentry) configured
- [ ] CDN for static assets
- [ ] Database backups enabled
- [ ] Monitoring & alerting setup

---

## Support & Maintenance

For questions or clarifications on this logic, contact the development team.
