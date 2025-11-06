# Troubleshooting Guide

## Backend Issues

### 1. "Cannot find module '@prisma/client'"
**Error Message:**
```
Error: Cannot find module '@prisma/client'
```

**Solution:**
```bash
cd backend
npm install
npm run prisma:generate
```

---

### 2. "Database connection error"
**Error Message:**
```
Error: connect ECONNREFUSED 127.0.0.1:5432
```

**Solutions:**
1. **Check if PostgreSQL is running:**
   - Windows: Open Services and look for "PostgreSQL"
   - Or open pgAdmin and verify connection

2. **Verify DATABASE_URL in .env:**
   ```
   DATABASE_URL="postgresql://postgres:YOUR_PASSWORD@localhost:5432/store_rating_db"
   ```

3. **Check if database exists:**
   ```bash
   psql -U postgres -l
   ```
   Look for `store_rating_db` in the list

4. **Create database if missing:**
   ```bash
   psql -U postgres
   CREATE DATABASE store_rating_db;
   \q
   ```

---

### 3. "Port 5000 already in use"
**Error Message:**
```
Error: listen EADDRINUSE: address already in use :::5000
```

**Solutions:**

**Option 1: Change port in .env**
```
PORT=5001
```

**Option 2: Kill process using port 5000**
```bash
# Windows - Find and kill process
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Or use lsof on Mac/Linux
lsof -i :5000
kill -9 <PID>
```

---

### 4. "JWT_SECRET not set"
**Error Message:**
```
Error: JWT_SECRET is not defined
```

**Solution:**
Add to backend/.env:
```
JWT_SECRET="your_super_secret_key_here_change_in_production"
```

---

### 5. "Prisma migration error"
**Error Message:**
```
Error: P1000: Authentication failed
```

**Solutions:**
1. Check PostgreSQL password in DATABASE_URL
2. Verify user `postgres` exists
3. Reset PostgreSQL password if needed

**To reset PostgreSQL password (Windows):**
```bash
# Stop PostgreSQL service
net stop postgresql-x64-15

# Start in single-user mode and reset password
# (This varies by PostgreSQL version - check PostgreSQL docs)
```

---

### 6. "Cannot POST /api/auth/signup"
**Error Message:**
```
404 Not Found
```

**Solutions:**
1. Backend is not running - run `npm run dev`
2. Frontend is pointing to wrong URL - check `frontend/src/api/api.js`
3. Route not registered - check `backend/src/index.js`

---

### 7. "Validation error: Name must be between 20 and 60 characters"
**Error Message:**
```
{
  "errors": [
    {
      "msg": "Name must be between 20 and 60 characters"
    }
  ]
}
```

**Solution:**
Use a name with at least 20 characters:
- ❌ "John Doe" (8 chars)
- ✅ "John Doe Test User Name" (23 chars)

---

### 8. "Password must contain uppercase and special character"
**Error Message:**
```
{
  "errors": [
    {
      "msg": "Password must contain at least one uppercase letter"
    }
  ]
}
```

**Solution:**
Use password with:
- At least 1 uppercase letter (A-Z)
- At least 1 special character (!@#$%^&*(),.?":{}|<>)
- 8-16 characters total

Examples:
- ✅ "Test@1234"
- ✅ "MyPass!123"
- ✅ "Secure#Pass99"

---

## Frontend Issues

### 1. "Cannot find module 'react-router-dom'"
**Error Message:**
```
Module not found: Can't resolve 'react-router-dom'
```

**Solution:**
```bash
cd frontend
npm install
```

---

### 2. "Port 3000 already in use"
**Error Message:**
```
Something is already running on port 3000
```

**Solutions:**

**Option 1: Use different port**
```bash
set PORT=3001
npm start
```

**Option 2: Kill process using port 3000**
```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

---

### 3. "CORS error in browser console"
**Error Message:**
```
Access to XMLHttpRequest at 'http://localhost:5000/api/...' 
from origin 'http://localhost:3000' has been blocked by CORS policy
```

**Solutions:**
1. Make sure backend is running on port 5000
2. Check `frontend/src/api/api.js` has correct URL:
   ```javascript
   const API_BASE_URL = 'http://localhost:5000/api';
   ```
3. Verify backend has CORS enabled in `backend/src/index.js`:
   ```javascript
   app.use(cors());
   ```

---

### 4. "Cannot read property 'token' of undefined"
**Error Message:**
```
TypeError: Cannot read property 'token' of undefined
```

**Solution:**
- Clear browser localStorage: Press F12 → Application → LocalStorage → Clear All
- Logout and login again
- Check that login response includes `token` field

---

### 5. "Blank page or white screen"
**Solutions:**
1. Open browser console (F12) and check for errors
2. Check that backend is running
3. Clear browser cache: Ctrl+Shift+Delete
4. Try incognito/private window
5. Check that all imports are correct in App.js

---

### 6. "Login button not working"
**Solutions:**
1. Check browser console for errors (F12)
2. Verify backend is running
3. Check that email and password are correct
4. Try different credentials
5. Check network tab to see API response

---

### 7. "Cannot read property 'user' of undefined"
**Error Message:**
```
TypeError: Cannot read property 'user' of undefined
```

**Solution:**
- This means AuthContext is not working
- Check that AuthProvider wraps the app in `App.js`
- Verify `useAuth()` is called inside AuthProvider

---

## Database Issues

### 1. "Unique constraint failed"
**Error Message:**
```
Unique constraint failed on the fields: (`email`)
```

**Solution:**
- Email already exists in database
- Use different email or delete existing user

---

### 2. "Foreign key constraint failed"
**Error Message:**
```
Foreign key constraint failed on the field: `ownerId`
```

**Solution:**
- Owner ID doesn't exist
- Make sure owner user exists before creating store
- Verify owner has role "OWNER"

---

### 3. "Cannot delete user - has ratings"
**Error Message:**
```
Foreign key constraint failed
```

**Solution:**
- User has ratings in database
- Delete ratings first, then delete user
- Or use Prisma Studio to cascade delete

---

## Network Issues

### 1. "Network request failed"
**Error Message:**
```
Network Error: Network request failed
```

**Solutions:**
1. Check internet connection
2. Verify backend is running
3. Check firewall settings
4. Try `http://localhost:5000/api/health` in browser

---

### 2. "Request timeout"
**Error Message:**
```
Error: timeout of 30000ms exceeded
```

**Solutions:**
1. Backend might be slow - check terminal for errors
2. Database query might be slow - check database
3. Increase timeout in `frontend/src/api/api.js`:
   ```javascript
   const api = axios.create({
     baseURL: API_BASE_URL,
     timeout: 60000, // 60 seconds
   });
   ```

---

## Performance Issues

### 1. "App is slow"
**Solutions:**
1. Check browser DevTools Performance tab
2. Reduce pagination limit in queries
3. Add indexes to database tables
4. Check for N+1 queries in backend

---

### 2. "High memory usage"
**Solutions:**
1. Close unused browser tabs
2. Restart backend server
3. Check for memory leaks in React components
4. Use React DevTools Profiler

---

## Security Issues

### 1. "JWT token expired"
**Error Message:**
```
Error: jwt expired
```

**Solution:**
- Clear localStorage and login again
- Token expires after 7 days
- Implement refresh token mechanism

---

### 2. "Unauthorized access"
**Error Message:**
```
Error: Unauthorized
```

**Solutions:**
1. Make sure you're logged in
2. Check that token is stored in localStorage
3. Verify token is being sent in Authorization header
4. Check that user role matches required role

---

## Getting Help

### 1. Check Logs
**Backend logs:**
- Look at terminal where `npm run dev` is running
- Check for error messages

**Frontend logs:**
- Open browser console (F12)
- Check Network tab for API responses

### 2. Enable Debug Mode
**Backend:**
```javascript
// Add to backend/src/index.js
app.use((req, res, next) => {
  console.log(`${req.method} ${req.path}`, req.body);
  next();
});
```

**Frontend:**
```javascript
// Add to frontend/src/api/api.js
api.interceptors.response.use(
  response => {
    console.log('API Response:', response);
    return response;
  },
  error => {
    console.error('API Error:', error);
    return Promise.reject(error);
  }
);
```

### 3. Check Database
```bash
cd backend
npm run prisma:studio
```

This opens GUI to inspect database directly.

---

## Still Having Issues?

1. **Read the error message carefully** - it usually tells you what's wrong
2. **Check the logs** - both backend terminal and browser console
3. **Verify all prerequisites** - Node.js, PostgreSQL, npm
4. **Try a fresh install:**
   ```bash
   # Backend
   cd backend
   rm -rf node_modules package-lock.json
   npm install
   
   # Frontend
   cd frontend
   rm -rf node_modules package-lock.json
   npm install
   ```
5. **Restart everything** - kill all terminals and start fresh

---

## Report a Bug

If you find a bug:
1. Note the exact error message
2. Check what you were doing when it happened
3. Check the logs (backend terminal + browser console)
4. Try to reproduce it
5. Document the steps to reproduce
