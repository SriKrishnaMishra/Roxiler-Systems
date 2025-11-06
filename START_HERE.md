# 🚀 START HERE - Store Rating Web App

Welcome! This is your complete Full Stack web application. Follow this guide to get started.

## ⚡ Quick Navigation

### 🆕 First Time? Start Here
1. **[GETTING_STARTED.md](./GETTING_STARTED.md)** - Complete setup guide (15 minutes)
2. **[QUICK_START.md](./QUICK_START.md)** - Fast setup (5 minutes)

### 📚 Documentation
- **[README.md](./README.md)** - Full project documentation
- **[PROJECT_SUMMARY.md](./PROJECT_SUMMARY.md)** - Project overview
- **[SETUP_GUIDE.md](./SETUP_GUIDE.md)** - Advanced setup

### 🆘 Having Issues?
- **[TROUBLESHOOTING.md](./TROUBLESHOOTING.md)** - Common problems & solutions

### 🔧 Automation Scripts
- **[install.bat](./install.bat)** - Auto installer (Windows)
- **[start.bat](./start.bat)** - Quick startup (Windows)

---

## 📋 What You Need

Before starting, make sure you have:

- ✅ **Node.js** (v14+) - https://nodejs.org/
- ✅ **PostgreSQL** (v12+) - https://www.postgresql.org/
- ✅ **Git** (optional) - https://git-scm.com/

---

## 🎯 Choose Your Setup Method

### Option 1: Automatic (Easiest) ⭐
```bash
# Just double-click this file:
install.bat
```
Then follow the on-screen instructions.

### Option 2: Quick Manual (5 minutes)
Follow [QUICK_START.md](./QUICK_START.md)

### Option 3: Detailed Manual (15 minutes)
Follow [GETTING_STARTED.md](./GETTING_STARTED.md)

---

## ✅ Verify Installation

After setup, verify everything works:

1. **Backend running?**
   - Open: http://localhost:5000/api/health
   - Should see: `{"status":"OK","message":"Server is running"}`

2. **Frontend running?**
   - Open: http://localhost:3000
   - Should see: Store Rating App homepage

3. **Database connected?**
   - No errors in backend terminal
   - Can create users and stores

---

## 🧪 Test the App

### 1. Create Admin User
- Use Prisma Studio: `npm run prisma:studio` (in backend folder)
- Or follow QUICK_START.md

### 2. Login as Admin
- Email: `admin@example.com`
- Password: `Test@1234`

### 3. Create Test Data
- Add store owners
- Add stores
- Create normal users

### 4. Test Features
- Browse stores as normal user
- Submit ratings
- View ratings as store owner
- See analytics as admin

---

## 📁 Project Structure

```
Store Rating Web App/
├── backend/              # Express.js API
├── frontend/             # React.js UI
├── Documentation/
│   ├── README.md
│   ├── QUICK_START.md
│   ├── GETTING_STARTED.md
│   ├── TROUBLESHOOTING.md
│   └── PROJECT_SUMMARY.md
├── install.bat           # Auto installer
└── start.bat             # Quick startup
```

---

## 🎓 Key Features

### 👤 User Roles
- **Admin**: Manage users, stores, view stats
- **Normal User**: Browse stores, submit ratings
- **Store Owner**: View store ratings, analytics

### ⭐ Rating System
- Submit ratings (1-5 stars)
- Update ratings
- View average ratings
- See rating distribution

### 🔐 Security
- Secure login with JWT
- Password hashing
- Role-based access control
- Input validation

### 📊 Analytics
- Admin dashboard with stats
- Store owner dashboard with ratings
- Rating distribution charts
- User activity tracking

---

## 🚀 Common Tasks

### Start the App
```bash
# Terminal 1 - Backend
cd backend
npm run dev

# Terminal 2 - Frontend
cd frontend
npm start
```

### Or use startup script
```bash
# Just double-click:
start.bat
```

### View Database
```bash
cd backend
npm run prisma:studio
```

### Run Migrations
```bash
cd backend
npm run prisma:migrate
```

---

## 🆘 Troubleshooting

### "Cannot connect to database"
- Check PostgreSQL is running
- Verify DATABASE_URL in backend/.env
- See [TROUBLESHOOTING.md](./TROUBLESHOOTING.md)

### "Port already in use"
- Change PORT in backend/.env
- Or kill the process using that port
- See [TROUBLESHOOTING.md](./TROUBLESHOOTING.md)

### "CORS error"
- Make sure backend is running on port 5000
- Check frontend API URL
- See [TROUBLESHOOTING.md](./TROUBLESHOOTING.md)

### More issues?
👉 Check [TROUBLESHOOTING.md](./TROUBLESHOOTING.md)

---

## 📞 Need Help?

1. **Read the docs** - Start with GETTING_STARTED.md
2. **Check troubleshooting** - See TROUBLESHOOTING.md
3. **Check logs** - Look at backend terminal and browser console (F12)
4. **Check database** - Use Prisma Studio to inspect data

---

## 🎯 Next Steps

### After Setup
1. ✅ Create admin user
2. ✅ Login as admin
3. ✅ Create store owners
4. ✅ Create stores
5. ✅ Create normal users
6. ✅ Test rating system

### After Testing
1. 📝 Customize styling (frontend/src/index.css)
2. 🔧 Add more features
3. 🚀 Deploy to production
4. 📊 Monitor and maintain

---

## 📚 Documentation Map

```
START_HERE.md (You are here)
    ↓
GETTING_STARTED.md (Detailed setup)
    ↓
README.md (Full documentation)
    ↓
PROJECT_SUMMARY.md (Overview)
    ↓
QUICK_START.md (Fast setup)
    ↓
TROUBLESHOOTING.md (Common issues)
    ↓
SETUP_GUIDE.md (Advanced setup)
```

---

## ✨ What's Included

✅ Complete backend with 20+ API endpoints
✅ Complete frontend with all pages
✅ PostgreSQL database with proper schema
✅ JWT authentication
✅ Role-based access control
✅ Form validation
✅ Error handling
✅ Responsive design
✅ Comprehensive documentation
✅ Auto-installer script
✅ Startup script
✅ Troubleshooting guide

---

## 🔐 Important Notes

- **Never commit .env file** to version control
- **Change JWT_SECRET** in production
- **Use strong passwords** for PostgreSQL
- **Enable HTTPS** in production
- **Validate all inputs** on backend

---

## 🎉 You're Ready!

Choose your setup method above and get started. The app is fully functional and ready to use!

### Quick Links
- 🚀 [QUICK_START.md](./QUICK_START.md) - 5 minute setup
- 📖 [GETTING_STARTED.md](./GETTING_STARTED.md) - Detailed setup
- 📚 [README.md](./README.md) - Full documentation
- 🆘 [TROUBLESHOOTING.md](./TROUBLESHOOTING.md) - Common issues

---

**Happy coding! 🚀**
