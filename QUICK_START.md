# Quick Start Guide - Store Rating Web App

## ⚡ 5-Minute Setup

### Prerequisites
- Node.js installed (https://nodejs.org/)
- PostgreSQL installed (https://www.postgresql.org/)

### Step 1: Create Database (2 minutes)

**Windows - Using Command Prompt:**
```bash
psql -U postgres
```

When prompted for password, enter your PostgreSQL password.

Then run:
```sql
CREATE DATABASE store_rating_db;
\q
```

### Step 2: Setup Backend (2 minutes)

**Open Command Prompt/PowerShell:**

```bash
cd "c:\Users\Sri krishna mishra\OneDrive\Desktop\react js\New folder\Store Rating Web App\backend"
```

**Create .env file** (copy-paste this):
```
DATABASE_URL="postgresql://postgres:YOUR_PASSWORD@localhost:5432/store_rating_db"
JWT_SECRET="super_secret_key_12345"
PORT=5000
NODE_ENV="development"
```

Replace `YOUR_PASSWORD` with your PostgreSQL password.

**Install and run:**
```bash
npm install
npm run prisma:migrate
npm run dev
```

✅ You should see: `Server running on port 5000`

### Step 3: Setup Frontend (1 minute)

**Open NEW Command Prompt/PowerShell:**

```bash
cd "c:\Users\Sri krishna mishra\OneDrive\Desktop\react js\New folder\Store Rating Web App\frontend"
npm install
npm start
```

✅ Browser will open at `http://localhost:3000`

---

## 🧪 Test the App (2 minutes)

### 1. Create Admin User

Keep backend running. In a new terminal:

```bash
cd "c:\Users\Sri krishna mishra\OneDrive\Desktop\react js\New folder\Store Rating Web App\backend"
npm run prisma:studio
```

This opens a GUI at `http://localhost:5555`

**In Prisma Studio:**
1. Click on "User" table
2. Click "Add record"
3. Fill in:
   - **name**: "Administrator User Name Here" (at least 20 chars)
   - **email**: "admin@example.com"
   - **password**: "$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcg7b3XeKeUxWdeS86E36P4/KFm" (pre-hashed "Test@1234")
   - **address**: "123 Admin Street, City, State 12345"
   - **role**: "ADMIN"
4. Click Save

### 2. Login as Admin

Go to `http://localhost:3000/login`
- Email: `admin@example.com`
- Password: `Test@1234`

### 3. Create Store Owner

In Admin Dashboard:
1. Click "Manage Users"
2. Click "+ Add New User"
3. Fill in:
   - **Name**: "Store Owner User Name Here" (20+ chars)
   - **Email**: "owner@example.com"
   - **Address**: "456 Owner Street"
   - **Password**: "Owner@1234"
   - **Role**: "Store Owner"
4. Click "Add User"

### 4. Create Store

1. Click "Manage Stores"
2. Click "+ Add New Store"
3. Fill in:
   - **Store Name**: "Amazing Store Name Here" (20+ chars)
   - **Email**: "store@example.com"
   - **Address**: "789 Store Street"
   - **Owner**: Select the owner you created
4. Click "Add Store"

### 5. Create Normal User

1. Logout (click "Logout")
2. Go to `http://localhost:3000/signup`
3. Fill in:
   - **Name**: "Normal User Name Here" (20+ chars)
   - **Email**: "user@example.com"
   - **Address**: "321 User Street"
   - **Password**: "User@1234"
4. Click "Sign Up"

### 6. Rate a Store

1. You're now logged in as normal user
2. Click "Browse Stores"
3. Click "Rate Store"
4. Select 5 stars
5. Click "Submit Rating"

### 7. View as Store Owner

1. Logout
2. Login with owner account:
   - Email: `owner@example.com`
   - Password: `Owner@1234`
3. Click "My Store"
4. See your store's ratings!

---

## 🐛 Common Issues & Fixes

### Issue: "Cannot connect to database"
**Fix:**
- Make sure PostgreSQL is running
- Check DATABASE_URL in backend/.env
- Verify password is correct

### Issue: "Port 5000 already in use"
**Fix:**
```bash
# Change PORT in backend/.env to 5001
PORT=5001
```

### Issue: "Port 3000 already in use"
**Fix:**
```bash
# Kill the process or use different port
# In frontend, before npm start:
set PORT=3001
npm start
```

### Issue: "npm: command not found"
**Fix:**
- Install Node.js from https://nodejs.org/
- Restart terminal after installation

### Issue: "psql: command not found"
**Fix:**
- Install PostgreSQL from https://www.postgresql.org/
- Add PostgreSQL to PATH or use pgAdmin GUI

### Issue: "CORS error in browser console"
**Fix:**
- Make sure backend is running on port 5000
- Check that frontend is on port 3000

### Issue: "Cannot POST /api/auth/signup"
**Fix:**
- Backend is not running
- Run `npm run dev` in backend folder

---

## 📝 Test Credentials

After setup, use these to test:

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@example.com | Test@1234 |
| Store Owner | owner@example.com | Owner@1234 |
| Normal User | user@example.com | User@1234 |

---

## 🎯 What Each Role Can Do

### Admin
- ✅ View dashboard with stats
- ✅ Add/delete users
- ✅ Add/delete stores
- ✅ Filter and sort users/stores

### Normal User
- ✅ Browse stores
- ✅ Search stores
- ✅ Submit ratings (1-5 stars)
- ✅ Update ratings
- ✅ Change password

### Store Owner
- ✅ View their store's ratings
- ✅ See average rating
- ✅ See rating distribution
- ✅ Change password

---

## 🚀 Next Steps

1. **Customize styling**: Edit `frontend/src/index.css`
2. **Add more features**: Check README.md for API endpoints
3. **Deploy**: Use Vercel (frontend) + Render (backend)
4. **Add tests**: Create test files in `__tests__` folder

---

## 📞 Need Help?

1. Check browser console (F12) for errors
2. Check backend terminal for error messages
3. Read README.md for detailed documentation
4. Check SETUP_GUIDE.md for advanced setup

---

## ✅ Verification Checklist

- [ ] PostgreSQL is running
- [ ] Database `store_rating_db` is created
- [ ] Backend .env file has correct DATABASE_URL
- [ ] Backend is running on port 5000
- [ ] Frontend is running on port 3000
- [ ] Can access http://localhost:3000
- [ ] Can login with admin credentials
- [ ] Can create users and stores
- [ ] Can rate stores as normal user
- [ ] Can view ratings as store owner

Once all checked, your app is working! 🎉
