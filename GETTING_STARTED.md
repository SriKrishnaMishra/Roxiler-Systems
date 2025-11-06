# Getting Started - Store Rating Web App

## 📋 Prerequisites

Before you start, make sure you have:

1. **Node.js** (v14 or higher)
   - Download: https://nodejs.org/
   - Verify: Open Command Prompt and run `node --version`

2. **PostgreSQL** (v12 or higher)
   - Download: https://www.postgresql.org/download/windows/
   - Remember the password you set for `postgres` user
   - Default port: 5432

3. **Git** (optional, for version control)
   - Download: https://git-scm.com/

## 🚀 Installation (Choose One Method)

### Method 1: Automatic Installation (Recommended)

1. Double-click `install.bat` in the project folder
2. Wait for installation to complete
3. Follow the on-screen instructions

### Method 2: Manual Installation

#### Step 1: Create Database

1. Open Command Prompt
2. Run:
```bash
psql -U postgres
```
3. Enter your PostgreSQL password
4. Run:
```sql
CREATE DATABASE store_rating_db;
\q
```

#### Step 2: Setup Backend

1. Open Command Prompt
2. Navigate to project:
```bash
cd "c:\Users\Sri krishna mishra\OneDrive\Desktop\react js\New folder\Store Rating Web App\backend"
```

3. Create `.env` file with your database credentials:
```
DATABASE_URL="postgresql://postgres:YOUR_PASSWORD@localhost:5432/store_rating_db"
JWT_SECRET="super_secret_key_12345"
PORT=5000
NODE_ENV="development"
```

Replace `YOUR_PASSWORD` with your PostgreSQL password.

4. Install dependencies:
```bash
npm install
```

5. Run database migrations:
```bash
npm run prisma:migrate
```

When prompted, enter a name for the migration (e.g., "init")

6. Start backend:
```bash
npm run dev
```

You should see: `Server running on port 5000`

#### Step 3: Setup Frontend

1. Open NEW Command Prompt
2. Navigate to project:
```bash
cd "c:\Users\Sri krishna mishra\OneDrive\Desktop\react js\New folder\Store Rating Web App\frontend"
```

3. Install dependencies:
```bash
npm install
```

4. Start frontend:
```bash
npm start
```

Browser will open at `http://localhost:3000`

## ✅ Verify Installation

1. **Backend is running:**
   - Open browser and go to `http://localhost:5000/api/health`
   - You should see: `{"status":"OK","message":"Server is running"}`

2. **Frontend is running:**
   - Go to `http://localhost:3000`
   - You should see the Store Rating App homepage

3. **Database is connected:**
   - Backend terminal should show no errors
   - You can create users and stores

## 🧪 First Time Setup

### Create Admin User

1. Keep backend running
2. Open new Command Prompt:
```bash
cd "c:\Users\Sri krishna mishra\OneDrive\Desktop\react js\New folder\Store Rating Web App\backend"
npm run prisma:studio
```

3. Prisma Studio opens at `http://localhost:5555`

4. Click on "User" table

5. Click "Add record" button

6. Fill in the form:
   - **id**: Leave empty (auto-generated)
   - **name**: "Administrator User Name Here" (must be 20+ chars)
   - **email**: "admin@example.com"
   - **password**: "$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcg7b3XeKeUxWdeS86E36P4/KFm"
   - **address**: "123 Admin Street, City, State 12345"
   - **role**: "ADMIN"
   - **createdAt**: Leave empty (auto-generated)
   - **updatedAt**: Leave empty (auto-generated)

7. Click "Save"

### Login as Admin

1. Go to `http://localhost:3000/login`
2. Email: `admin@example.com`
3. Password: `Test@1234`
4. Click "Login"

You're now logged in as admin!

## 📚 Next Steps

### 1. Create Test Data

In Admin Dashboard:
- **Manage Users**: Add store owners and normal users
- **Manage Stores**: Add stores and assign owners
- **View Dashboard**: See statistics

### 2. Test as Different Roles

**As Normal User:**
1. Logout
2. Go to `/signup`
3. Create account
4. Browse stores and submit ratings

**As Store Owner:**
1. Logout
2. Login with store owner account
3. Go to "My Store"
4. View ratings and analytics

### 3. Explore Features

- **Search & Filter**: Find stores by name or address
- **Sorting**: Sort users/stores by name, email, etc.
- **Pagination**: Navigate through large lists
- **Change Password**: Update your password anytime

## 🎯 Common Tasks

### Add a New Store Owner

1. Login as admin
2. Go to "Manage Users"
3. Click "+ Add New User"
4. Fill in details
5. Select role: "Store Owner"
6. Click "Add User"

### Create a Store

1. Login as admin
2. Go to "Manage Stores"
3. Click "+ Add New Store"
4. Fill in store details
5. Select owner from dropdown
6. Click "Add Store"

### Rate a Store

1. Login as normal user
2. Go to "Browse Stores"
3. Find a store
4. Click "Rate Store"
5. Select rating (1-5 stars)
6. Click "Submit Rating"

### View Store Ratings

1. Login as store owner
2. Go to "My Store"
3. See all ratings and analytics
4. View rating distribution chart

## 🔧 Useful Commands

### Backend
```bash
cd backend

# Start development server
npm run dev

# Run database migrations
npm run prisma:migrate

# Open Prisma Studio (database GUI)
npm run prisma:studio

# Generate Prisma client
npm run prisma:generate
```

### Frontend
```bash
cd frontend

# Start development server
npm start

# Build for production
npm run build

# Run tests
npm test
```

## 📁 Project Structure

```
Store Rating Web App/
├── backend/                 # Express.js backend
│   ├── src/
│   │   ├── index.js        # Main server file
│   │   ├── db.js           # Prisma client
│   │   ├── middleware/     # Auth & validation
│   │   └── routes/         # API routes
│   ├── prisma/
│   │   └── schema.prisma   # Database schema
│   ├── .env                # Environment variables
│   └── package.json
│
├── frontend/               # React.js frontend
│   ├── src/
│   │   ├── api/           # API client
│   │   ├── components/    # React components
│   │   ├── context/       # Auth context
│   │   ├── pages/         # Page components
│   │   ├── App.js         # Main app
│   │   └── index.css      # Styles
│   ├── public/
│   │   └── index.html     # HTML template
│   └── package.json
│
├── README.md              # Full documentation
├── QUICK_START.md         # Quick setup guide
├── TROUBLESHOOTING.md     # Common issues
├── install.bat            # Auto installer
└── start.bat              # Startup script
```

## 🆘 Need Help?

1. **Check QUICK_START.md** for 5-minute setup
2. **Check TROUBLESHOOTING.md** for common issues
3. **Check README.md** for detailed documentation
4. **Check browser console** (F12) for errors
5. **Check backend terminal** for error messages

## 🔐 Security Notes

- **Never commit .env file** to version control
- **Change JWT_SECRET** in production
- **Use strong passwords** for PostgreSQL
- **Enable HTTPS** in production
- **Validate all inputs** on backend

## 🚀 Deployment

When ready to deploy:

1. **Backend**: Deploy to Render, Heroku, or AWS
2. **Frontend**: Deploy to Vercel, Netlify, or AWS
3. **Database**: Use managed PostgreSQL service
4. **Update API URL** in frontend for production

See README.md for deployment instructions.

## 📞 Support

- **Documentation**: See README.md
- **Quick Start**: See QUICK_START.md
- **Troubleshooting**: See TROUBLESHOOTING.md
- **Setup Guide**: See SETUP_GUIDE.md

---

**You're all set! Start building! 🎉**
