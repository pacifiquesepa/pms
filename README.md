# SwiftWheels PMS - Promotion & Marketing Subsystem

A complete full-stack web application for managing vehicle promotions, customers, and marketing campaigns for SwiftWheels Enterprises.

## Features

✅ **User Authentication**
- Secure registration with strong password requirements (uppercase, lowercase, numbers, symbols)
- Session-based login system
- Forgot password functionality with email verification
- Role-based access control (admin, manager, staff)

✅ **Vehicle Management**
- Full CRUD operations for vehicles
- Track vehicle status (available, rented, maintenance, sold, retired)
- Search and filter functionality
- Vehicle pricing and details management

✅ **Customer Management**
- Register and manage customers
- Customer status tracking (active, inactive, blocked)
- Email and phone number validation
- Search functionality

✅ **Promotion Management**
- Create and manage promotional campaigns
- Multiple discount types (fixed, percentage, flat rate, cashback, buy one get one, bundle, amount)
- Date range scheduling
- Apply promotions to multiple vehicles
- Track promotion performance

✅ **Reporting**
- Customer promotion reports
- Vehicle promotion analysis
- Promotion performance metrics
- Comprehensive customer and promotion reports
- Print-friendly report generation

✅ **Responsive Design**
- Mobile-first design approach
- Works on all devices
- Interactive Tailwind CSS styling

## Tech Stack

**Backend:**
- Node.js with Express.js
- MySQL database
- JWT authentication
- Bcrypt for password hashing
- CORS enabled

**Frontend:**
- React 19
- React Router DOM v7
- Axios for API calls
- Tailwind CSS v4 for styling

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MySQL Server
- npm or yarn

### 1. Database Setup

```bash
# Open MySQL client
mysql -u root -p

# Run the database schema
SOURCE back-end/database/schema.sql;

# Verify database creation
USE pms;
SHOW TABLES;
```

### 2. Backend Setup

```bash
cd back-end

# Install dependencies
npm install

# Create .env file (copy from .env.example)
cp .env.example .env

# Update .env with your database credentials
# DB_HOST=localhost
# DB_USER=root
# DB_PASSWORD=your_password
# DB_NAME=pms
# JWT_SECRET=your_jwt_secret

# Start backend server
npm run dev    # Development mode with auto-reload
# or
npm start      # Production mode
```

Backend runs on: `http://localhost:5000`

### 3. Frontend Setup

```bash
cd front-end

# Install dependencies
npm install

# Start frontend development server
npm run dev
```

Frontend runs on: `http://localhost:5173`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/forgot-password` - Request password reset
- `POST /api/auth/reset-password` - Reset password

### Users
- `GET /api/users` - Get all users (admin only)
- `GET /api/users/profile/:userId` - Get user profile
- `PUT /api/users/:userId/status` - Update user status (admin only)
- `PUT /api/users/:userId/role` - Update user role (admin only)
- `DELETE /api/users/:userId` - Delete user (admin only)

### Vehicles
- `GET /api/vehicles` - Get all vehicles
- `GET /api/vehicles/:vehicleId` - Get single vehicle
- `POST /api/vehicles` - Create vehicle
- `PUT /api/vehicles/:vehicleId` - Update vehicle
- `DELETE /api/vehicles/:vehicleId` - Delete vehicle

### Customers
- `GET /api/customers` - Get all customers
- `GET /api/customers/:customerId` - Get single customer
- `POST /api/customers` - Create customer
- `PUT /api/customers/:customerId` - Update customer
- `DELETE /api/customers/:customerId` - Delete customer

### Promotions
- `GET /api/promotions` - Get all promotions
- `GET /api/promotions/:promotionId` - Get single promotion
- `POST /api/promotions` - Create promotion
- `PUT /api/promotions/:promotionId` - Update promotion
- `DELETE /api/promotions/:promotionId` - Delete promotion

### Promotion-Vehicle
- `GET /api/promotion-vehicles` - Get all promotion-vehicle mappings
- `GET /api/promotion-vehicles/promotion/:promotionId` - Get promotions for a vehicle
- `GET /api/promotion-vehicles/vehicle/:vehicleId` - Get vehicles for a promotion
- `POST /api/promotion-vehicles` - Assign promotion to vehicle
- `PUT /api/promotion-vehicles/:promotionVehicleId` - Update mapping
- `DELETE /api/promotion-vehicles/:promotionVehicleId` - Delete mapping

### Reports
- `GET /api/reports/customer-promotions` - Customer promotion report
- `GET /api/reports/vehicle-promotions` - Vehicle promotion report
- `GET /api/reports/promotion-performance` - Promotion performance report
- `GET /api/reports/all-customers` - All customers report
- `GET /api/reports/all-promotions` - All promotions report

## Project Structure

```
NSHIZIRUNGUPACIFIQUE/
├── back-end/
│   ├── config/
│   │   └── database.js
│   ├── database/
│   │   └── schema.sql
│   ├── middleware/
│   │   └── auth.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── users.js
│   │   ├── vehicles.js
│   │   ├── customers.js
│   │   ├── promotions.js
│   │   ├── promotionVehicles.js
│   │   └── reports.js
│   ├── utils/
│   │   ├── database.js
│   │   └── validators.js
│   ├── .env
│   ├── server.js
│   └── package.json
│
└── front-end/
    ├── src/
    │   ├── components/
    │   │   └── Navbar.jsx
    │   ├── pages/
    │   │   ├── Dashboard.jsx
    │   │   ├── Login.jsx
    │   │   ├── Register.jsx
    │   │   ├── Vehicles.jsx
    │   │   ├── Customers.jsx
    │   │   ├── Promotions.jsx
    │   │   └── Reports.jsx
    │   ├── hooks/
    │   │   ├── useAuth.js
    │   │   ├── useFetch.js
    │   │   ├── useCustomers.js
    │   │   └── index.js
    │   ├── App.jsx
    │   ├── App.css
    │   ├── main.jsx
    │   └── index.css
    ├── package.json
    └── vite.config.js
```

## Usage Guide

### 1. **Registration**
- Navigate to the registration page
- Create account with strong password (min 8 chars, uppercase, lowercase, number, symbol)
- Verify email

### 2. **Login**
- Log in with registered credentials
- Optional: Use "Forgot Password" to reset password
- Redirected to dashboard on successful login

### 3. **Dashboard**
- View system overview with key statistics
- Quick access to all modules

### 4. **Vehicles Management**
- Add new vehicles with complete details
- Edit vehicle information
- Track vehicle status
- Search vehicles by plate, brand, or model
- Delete vehicles

### 5. **Customers Management**
- Register customers
- Maintain customer status
- Search customers
- Update customer information

### 6. **Promotions Management**
- Create promotional campaigns
- Set discount types and values
- Define date ranges
- Assign promotions to multiple vehicles
- Track promotion status

### 7. **Reports**
- Generate comprehensive reports
- View customer promotions analysis
- Check vehicle promotion details
- Monitor promotion performance
- Print reports for records

## Password Requirements

Passwords must include:
- ✓ At least 8 characters
- ✓ Uppercase letter (A-Z)
- ✓ Lowercase letter (a-z)
- ✓ Number (0-9)
- ✓ Symbol (!@#$%^&*...)

## Security Features

- **JWT Authentication**: Secure token-based authentication
- **Password Hashing**: Bcrypt encryption for passwords
- **Input Validation**: All inputs validated on client and server
- **SQL Injection Prevention**: Parameterized queries
- **CORS Protection**: Cross-origin request management
- **Role-Based Access**: Different access levels for users

## Database Schema

### Users Table
- user_id (PK)
- username, email
- password (hashed)
- role (admin, manager, staff)
- status (active, inactive)

### Vehicles Table
- vehicle_id (PK)
- plate_number (unique)
- brand, model, year
- vehicle_type
- purchase_price
- status
- registered_by (FK to Users)

### Customers Table
- customer_id (PK)
- first_name, last_name
- email (unique), phone_number
- status (active, inactive, blocked)
- registered_by (FK to Users)

### Promotions Table
- promotion_id (PK)
- title, description
- discount_type, discount_value
- start_date, end_date
- status
- created_by (FK to Users)

### Promotion_Vehicle Table
- promotion_vehicle_id (PK)
- promotion_id (FK)
- vehicle_id (FK)
- performance
- Unique constraint on (promotion_id, vehicle_id)

## Troubleshooting

### Database Connection Error
- Ensure MySQL is running
- Check database credentials in .env
- Verify database name is 'pms'

### Port Already in Use
- Backend: Kill process on port 5000
- Frontend: Kill process on port 5173

### Module Not Found
- Run `npm install` in both directories
- Clear node_modules and reinstall if issues persist

### CORS Errors
- Ensure backend has CORS enabled
- Check API base URL in frontend is correct

## Performance Optimization

- ✅ Database indexes on foreign keys
- ✅ JWT for stateless authentication
- ✅ Lazy loading components
- ✅ Efficient API queries
- ✅ Responsive image optimization

## Future Enhancements

- [ ] Email notifications
- [ ] Real-time notifications with WebSocket
- [ ] Advanced analytics dashboard
- [ ] PDF export functionality
- [ ] Multi-language support
- [ ] Two-factor authentication
- [ ] API rate limiting
- [ ] Advanced permission system

## License

This project is proprietary to SwiftWheels Enterprises.

## Support

For issues and questions, contact the development team.

---

**Version**: 1.0.0  
**Last Updated**: June 2026  
**Created for**: SwiftWheels Enterprises
