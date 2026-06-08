# SwiftWheels PMS - Quick Setup Guide

## ⚡ Quick Start (5 minutes)

### Step 1: Setup Database
```bash
# Open MySQL command line
mysql -u root -p

# Create database and tables
SOURCE c:\Users\ericah\Desktop\NSHIZIRUNGUPACIFIQUE\back-end\database\schema.sql
```

### Step 2: Setup Backend
```bash
# Navigate to backend
cd back-end

# Install dependencies
npm install

# Start development server
npm run dev
```
✅ Backend running on: http://localhost:5000

### Step 3: Setup Frontend
```bash
# In new terminal, navigate to frontend
cd front-end

# Install dependencies
npm install

# Start development server
npm run dev
```
✅ Frontend running on: http://localhost:5173

### Step 4: Test Login
1. Go to http://localhost:5173
2. Click "Register"
3. Create account with strong password
4. Login and explore!

---

## 🔐 Strong Password Example
- ✅ `SecurePass123!`
- ✅ `MyPassword@2024`
- ❌ `Password123` (no special character)
- ❌ `password123!` (no uppercase)

---

## 📱 Features to Try

1. **Dashboard** - View system statistics
2. **Vehicles** - Add/manage vehicle inventory
3. **Customers** - Register and manage customers
4. **Promotions** - Create promotional campaigns
5. **Reports** - Generate comprehensive reports
6. **Print** - Print any report for records

---

## 🐛 Common Issues

| Issue | Solution |
|-------|----------|
| Database error | Ensure MySQL is running and schema is imported |
| Port 5000 in use | Kill process: `netstat -ano \| findstr :5000` |
| Dependencies error | Delete node_modules and run `npm install` again |
| CORS error | Ensure backend is running on port 5000 |

---

## 📚 Database Tables Created

- ✅ users
- ✅ vehicles
- ✅ customers
- ✅ promotions
- ✅ promotion_vehicle

---

## 🎯 Default Test Data

You can manually add data through the UI after logging in:

### Add a Vehicle
- Plate: `RAC-001`
- Brand: `Toyota`
- Model: `Corolla`
- Year: `2024`
- Type: `Sedan`
- Price: `$15,000`

### Add a Customer
- Name: `John Doe`
- Email: `john@example.com`
- Phone: `+250788123456`

### Add a Promotion
- Title: `New Year Sale`
- Type: `Percentage`
- Value: `15%`
- Period: `Jan 1 - Jan 31, 2026`

---

## 🚀 API Testing with Postman/cURL

### Register
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "testuser",
    "email": "test@example.com",
    "password": "TestPass123!"
  }'
```

### Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "TestPass123!"
  }'
```

---

## 📊 System Architecture

```
Frontend (React + Tailwind)
        ↓
    Router (React Router v7)
        ↓
    API Calls (Axios)
        ↓
Backend (Express.js)
        ↓
    JWT Auth Middleware
        ↓
    Route Handlers
        ↓
MySQL Database
```

---

## ✨ Key Features Implemented

✅ Session-based authentication  
✅ Strong password requirements  
✅ Forgot password functionality  
✅ Full CRUD for all entities  
✅ Search and filter  
✅ Role-based access control  
✅ Data validation (server & client)  
✅ Responsive design  
✅ Error handling  
✅ Report generation  
✅ Print functionality  

---

## 📞 Support

For issues during setup:
1. Check all prerequisites are installed
2. Verify database schema is imported
3. Ensure ports 5000 and 5173 are available
4. Check console for detailed error messages

---

**Ready to go! 🎉**

Open http://localhost:5173 and start exploring SwiftWheels PMS!
