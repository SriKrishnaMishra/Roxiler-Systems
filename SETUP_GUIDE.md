# Setup Guide - Store Rating Web App

## Quick Start (Windows)

### Step 1: Install PostgreSQL

1. Download PostgreSQL from https://www.postgresql.org/download/windows/
2. Run the installer and follow the setup wizard
3. Remember the password you set for the `postgres` user
4. Default port is 5432

### Step 2: Create Database

1. Open pgAdmin (comes with PostgreSQL) or use command line
2. Create a new database named `store_rating_db`

**Using pgAdmin:**
- Right-click on "Databases" → Create → Database
- Name: `store_rating_db`
- Click Save

**Using Command Line:**
```bash
psql -U postgres
CREATE DATABASE store_rating_db;
\q
```

### Step 3: Backend Setup

1. Open Command Prompt or PowerShell
2. Navigate to the backend folder:
```bash
cd "c:\Users\Sri krishna mishra\OneDrive\Desktop\react js\New folder\Store Rating Web App\backend"
```

3. Create `.env` file with your database credentials:
```env
DATABASE_URL="postgresql://postgres:your_password@localhost:5432/store_rating_db"
JWT_SECRET="your_super_secret_jwt_key_12345"
PORT=5000
NODE_ENV="development"
```

Replace `your_password` with the PostgreSQL password you set during installation.

4. Install dependencies:
```bash
npm install
```

5. Run database migrations:
```bash
npm run prisma:migrate
```

When prompted, enter a name for the migration (e.g., "init")

6. Generate Prisma client:
```bash
npm run prisma:generate
```

7. Start the backend server:
```bash
npm run dev
```

You should see: `Server running on port 5000`

### Step 4: Frontend Setup

1. Open a new Command Prompt or PowerShell
2. Navigate to the frontend folder:
```bash
cd "c:\Users\Sri krishna mishra\OneDrive\Desktop\react js\New folder\Store Rating Web App\frontend"
```

3. Install dependencies:
```bash
npm install
```

4. Start the frontend development server:
```bash
npm start
```

The app will automatically open in your browser at `http://localhost:3000`

## Testing the Application

### Create Test Data

1. **Login as Admin** (if you have admin credentials)
   - If not, you need to manually create an admin user in the database

2. **Create Admin User (Database)**

Open pgAdmin or command line:
```bash
psql -U postgres -d store_rating_db
```

Run this SQL to create an admin user:
```sql
INSERT INTO users (id, name, email, password, address, role, "createdAt", "updatedAt")
VALUES (
  'admin1',
  'Administrator User Name Here',
  'admin@example.com',
  '$2a$10$YourHashedPasswordHere',
  '123 Admin Street, City, State 12345',
  'ADMIN',
  NOW(),
  NOW()
);
```

**OR use the Prisma Studio:**
```bash
cd backend
npm run prisma:studio
```

This opens a GUI where you can add users directly.

### Test Workflow

1. **Sign Up as Normal User**
   - Go to http://localhost:3000/signup
   - Fill in the form with valid data
   - Name: At least 20 characters (e.g., "John Doe Test User Name")
   - Email: Valid email
   - Address: Any address (max 400 chars)
   - Password: Must have uppercase and special char (e.g., "Test@1234")

2. **Login as Admin**
   - Go to http://localhost:3000/login
   - Use admin credentials

3. **Admin: Add Store Owner**
   - Go to Admin Dashboard → Manage Users
   - Click "Add New User"
   - Role: Store Owner
   - Fill in details

4. **Admin: Add Store**
   - Go to Admin Dashboard → Manage Stores
   - Click "Add New Store"
   - Select the Store Owner you created
   - Fill in store details

5. **Login as Normal User**
   - Logout from admin
   - Login with the user you created in step 1
   - Go to "Browse Stores"
   - Click "Rate Store" and submit a rating

6. **Login as Store Owner**
   - Logout from normal user
   - Login with the store owner account
   - Go to "My Store"
   - See the ratings you submitted

## Troubleshooting

### Issue: "Cannot find module 'express'"
**Solution:** Run `npm install` in the backend folder

### Issue: "Database connection error"
**Solution:** 
- Check if PostgreSQL is running
- Verify DATABASE_URL in .env file
- Make sure database `store_rating_db` exists

### Issue: "Port 5000 already in use"
**Solution:** 
- Change PORT in backend/.env to another port (e.g., 5001)
- Or kill the process using port 5000

### Issue: "Port 3000 already in use"
**Solution:**
- Kill the process using port 3000
- Or set PORT=3001 before running npm start

### Issue: "CORS error"
**Solution:**
- Make sure backend is running on port 5000
- Check that frontend API_BASE_URL is correct in src/api/api.js

### Issue: "Cannot POST /api/auth/signup"
**Solution:**
- Make sure backend server is running
- Check that frontend is pointing to correct backend URL

## Environment Variables

### Backend (.env)
```env
DATABASE_URL="postgresql://username:password@localhost:5432/store_rating_db"
JWT_SECRET="your_secret_key_here"
PORT=5000
NODE_ENV="development"
```

### Frontend
No .env file needed. API URL is hardcoded in `src/api/api.js`

## Database Backup

To backup your database:
```bash
pg_dump -U postgres store_rating_db > backup.sql
```

To restore:
```bash
psql -U postgres store_rating_db < backup.sql
```

## Useful Commands

### Backend
```bash
npm run dev              # Start development server
npm run prisma:migrate  # Run database migrations
npm run prisma:studio   # Open Prisma Studio GUI
npm run prisma:generate # Generate Prisma client
```

### Frontend
```bash
npm start               # Start development server
npm run build          # Build for production
npm test               # Run tests
```

## Production Deployment

### Backend Deployment (Render, Heroku, etc.)
1. Set environment variables on hosting platform
2. Run migrations on deployment
3. Deploy the backend folder

### Frontend Deployment (Vercel, Netlify, etc.)
1. Build the frontend: `npm run build`
2. Deploy the `build` folder
3. Update API_BASE_URL to production backend URL

## Support

If you encounter any issues:
1. Check the README.md for more details
2. Verify all environment variables are set correctly
3. Ensure PostgreSQL is running
4. Check browser console for errors (F12)
5. Check backend console for error messages

## Next Steps

1. Customize the styling in `frontend/src/index.css`
2. Add more features as needed
3. Deploy to production
4. Set up CI/CD pipeline
5. Add unit and integration tests
