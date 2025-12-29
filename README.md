# Asset Freak - Production-Ready Asset Marketplace

A professional, dark-themed asset marketplace built with Node.js, Express, MySQL, and EJS. Features subscription-based access control, donation-based payment model, and comprehensive admin panel.

## 🚀 Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MySQL** - Database
- **Sequelize** - ORM
- **bcrypt** - Password hashing
- **express-session** - Session management

### Frontend
- **EJS** - Server-side templating
- **Vanilla CSS** - Dark theme styling
- **Vanilla JavaScript** - Client-side interactivity

## 📋 Features

### Public Features
- Browse assets with category filtering
- View detailed asset information
- Free & paid asset classification
- Responsive dark theme UI
- Donation-based subscription model

### User Features
- Registration with automatic free subscription
- Session-based authentication
- User dashboard with subscription status
- Download tracking and history
- Daily download limits based on tier

### Admin Features
- Comprehensive admin panel
- User management (view, edit, delete, change subscriptions)
- Asset management (create, edit, delete with Google Drive links)
- Donation request approval system
- Site settings (branding, pricing, limits)
- Statistics dashboard
- Feature toggles

### Subscription Tiers
- **Free**: 3 free assets per day, no paid assets
- **Starter**: $5 for 5 days, 5 downloads per day, access to paid assets
- **Premium**: $10 for 30 days, 5 downloads per day, access to paid assets

## 🛠️ Installation

### Prerequisites
- Node.js (v14 or higher)
- MySQL (v5.7 or higher)
- npm or yarn

### Step 1: Clone & Install

```bash
cd a:\X1
npm install
```

### Step 2: Configure Environment

Edit `.env` file:

```env
NODE_ENV=development
PORT=3000
SESSION_SECRET=your-unique-secret-key-change-this

# Database Configuration
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=asset_freak
DB_DIALECT=mysql

# Site Configuration
SITE_NAME=Asset Freak
```

### Step 3: Create Database

```sql
CREATE DATABASE asset_freak;
```

### Step 4: Sync Database & Seed Data

```bash
# Create all tables
npm run sync

# Seed initial data (admin user, categories, sample assets, settings)
npm run seed
```

**Default Admin Credentials:**
- Username: `admin`
- Password: `admin123`

**Test User Credentials:**
- Username: `testuser`
- Password: `test123`

### Step 5: Start Server

```bash
# Development mode (with nodemon)
npm run dev

# Production mode
npm start
```

Server will run on `http://localhost:3000`

## 📁 Project Structure

```
a:\X1\
├── config/
│   └── database.js          # Sequelize configuration
├── models/
│   ├── index.js             # Model initialization & associations
│   ├── User.js
│   ├── Asset.js
│   ├── Category.js
│   ├── Subscription.js
│   ├── Download.js
│   ├── AdminSettings.js
│   └── DonationRequest.js
├── middleware/
│   ├── auth.js              # Authentication middleware
│   └── admin.js             # Admin access middleware
├── routes/
│   ├── auth.js              # Login, register, logout
│   ├── assets.js            # Public asset browsing
│   ├── user.js              # User dashboard routes
│   ├── admin.js             # Admin panel routes
│   └── api.js               # API endpoints
├── controllers/
│   ├── authController.js
│   ├── assetController.js
│   ├── userController.js
│   └── adminController.js
├── views/
│   ├── layouts/             # Main layout
│   ├── partials/            # Header, footer, asset card
│   ├── home.ejs
│   ├── asset-detail.ejs
│   ├── login.ejs
│   ├── register.ejs
│   ├── pricing.ejs
│   ├── user/                # User dashboard pages
│   ├── admin/               # Admin panel pages
│   └── errors/              # Error pages
├── public/
│   ├── css/
│   │   └── style.css        # Dark theme styles
│   ├── js/
│   │   ├── main.js
│   │   ├── admin.js
│   │   └── downloads.js
│   └── images/
├── scripts/
│   ├── syncDatabase.js      # Database sync script
│   └── seedData.js          # Seed data script
├── .env
├── .gitignore
├── package.json
└── index.js                 # Express server entry point
```

## 🔐 User Roles

### Regular User
- Browse and download assets
- Access user dashboard
- View download history
- Request subscription upgrades

### Admin
- Full access to admin panel
- Manage users and subscriptions
- Create/edit/delete assets
- Approve/deny donation requests
- Configure site settings
- View statistics

## 🎨 Design Philosophy

- **Dark Theme**: Professional black/dark UI inspired by Unreal Engine Marketplace
- **Minimalist**: Clean, consistent spacing and typography
- **Responsive**: Mobile-friendly grid layouts
- **Professional**: Premium asset marketplace aesthetic

## 💳 Donation-Based Model

1. User clicks "Request Subscription" on pricing page
2. User donates via configured donation link (Buy Me a Coffee, PayPal, etc.)
3. User submits donation request (optional transaction proof)
4. Admin reviews and approves in admin panel
5. Admin grants subscription for specified duration
6. User receives subscription access

## 🗄️ Database Schema

### Tables
- `users` - User accounts
- `categories` - Asset categories
- `assets` - Asset listings (with Google Drive links)
- `subscriptions` - User subscription status
- `downloads` - Download tracking
- `admin_settings` - Site configuration
- `donation_requests` - Subscription requests
- `sessions` - Express session store

## 🚀 Deployment (Hostinger)

### File Upload
1. Upload all files via FTP or Git
2. Ensure `.env` is properly configured for production

### Database Setup
1. Create MySQL database in Hostinger cPanel
2. Update `.env` with production database credentials
3. Run database sync: `node scripts/syncDatabase.js`
4. Run seed script: `node scripts/seedData.js`

### Start Application
```bash
npm install --production
node index.js
```

### Environment Variables (Production)
```env
NODE_ENV=production
PORT=3000
SESSION_SECRET=strong-random-secret-for-production
DB_HOST=your-hostinger-db-host
DB_USER=your-db-user
DB_PASSWORD=your-db-password
DB_NAME=your-db-name
DB_DIALECT=mysql
SITE_NAME=Asset Freak
```

## 🔧 Configuration

### Admin Settings (via Admin Panel)

Access `/admin/settings` to configure:

**Site & Branding:**
- Website name
- Donation link

**Download Limits:**
- Free daily limit (default: 3)
- Starter daily limit (default: 5)
- Premium daily limit (default: 5)

**Subscription Pricing:**
- Starter price (default: $5)
- Premium price (default: $10)
- Starter duration (default: 5 days)
- Premium duration (default: 30 days)

**Feature Toggles:**
- Enable/disable registration
- Maintenance mode

## 📝 API Endpoints

### Public
- `GET /` - Home page
- `GET /asset/:id` - Asset detail
- `GET /pricing` - Pricing page
- `GET /login` - Login page
- `GET /register` - Register page
- `POST /auth/login` - Login
- `POST /auth/register` - Register
- `GET /auth/logout` - Logout

### User (Authenticated)
- `GET /user/dashboard` - User dashboard
- `GET /user/profile` - User profile
- `GET /user/downloads` - Download history
- `POST /api/download/:assetId` - Download asset
- `POST /api/donation-request` - Submit donation request

### Admin (Admin Only)
- `GET /admin` - Admin dashboard
- `GET /admin/users` - User management
- `GET /admin/assets` - Asset management
- `GET /admin/donations` - Donation requests
- `GET /admin/settings` - Settings
- `POST /api/admin/assets` - Create asset
- `PUT /api/admin/assets/:id` - Update asset
- `DELETE /api/admin/assets/:id` - Delete asset
- `PUT /api/admin/users/:id/subscription` - Update subscription
- `DELETE /api/admin/users/:id` - Delete user
- `PUT /api/admin/donations/:id` - Approve/deny donation
- `PUT /api/admin/settings` - Update settings

## 🐛 Troubleshooting

### Database Connection Error
- Verify MySQL is running
- Check `.env` database credentials
- Ensure database exists

### Session Issues
- Clear browser cookies
- Check `SESSION_SECRET` is set
- Verify sessions table exists

### Download Limits Not Working
- Check server time zone
- Verify subscription dates
- Review admin settings values

## 📄 License

MIT License - Feel free to use for commercial or personal projects.

## 🤝 Support

For issues or questions, contact the admin or check the GitHub repository.

---

**Asset Freak** - Professional Asset Marketplace Solution
