# SwiftWheels PMS - Complete API Documentation

## Base URL
```
http://localhost:5000/api
```

## Authentication
All endpoints (except auth endpoints) require JWT token in header:
```
Authorization: Bearer <token>
```

---

## 1. Authentication Endpoints

### Register User
**POST** `/auth/register`

Request:
```json
{
  "username": "john_doe",
  "email": "john@example.com",
  "password": "SecurePass123!",
  "role": "staff"
}
```

Response:
```json
{
  "message": "User registered successfully",
  "userId": 1
}
```

Validation:
- Password must be 8+ chars with uppercase, lowercase, number, symbol

---

### Login
**POST** `/auth/login`

Request:
```json
{
  "email": "john@example.com",
  "password": "SecurePass123!"
}
```

Response:
```json
{
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "userId": 1,
    "username": "john_doe",
    "email": "john@example.com",
    "role": "staff"
  }
}
```

---

### Forgot Password
**POST** `/auth/forgot-password`

Request:
```json
{
  "email": "john@example.com"
}
```

Response:
```json
{
  "message": "If email exists, password reset link has been sent",
  "resetToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "userId": 1
}
```

---

### Reset Password
**POST** `/auth/reset-password`

Request:
```json
{
  "resetToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "newPassword": "NewSecurePass456!"
}
```

Response:
```json
{
  "message": "Password reset successfully"
}
```

---

## 2. Users Endpoints

### Get All Users (Admin Only)
**GET** `/users`

Headers:
```
Authorization: Bearer <token>
```

Response:
```json
[
  {
    "user_id": 1,
    "username": "john_doe",
    "email": "john@example.com",
    "role": "staff",
    "status": "active",
    "created_at": "2026-06-08T10:00:00Z"
  }
]
```

---

### Get User Profile
**GET** `/users/profile/:userId`

Headers:
```
Authorization: Bearer <token>
```

Response:
```json
{
  "user_id": 1,
  "username": "john_doe",
  "email": "john@example.com",
  "role": "staff",
  "status": "active",
  "created_at": "2026-06-08T10:00:00Z"
}
```

---

### Update User Status (Admin Only)
**PUT** `/users/:userId/status`

Request:
```json
{
  "status": "active"
}
```

Response:
```json
{
  "message": "User status updated successfully"
}
```

Status values: `active`, `inactive`

---

### Update User Role (Admin Only)
**PUT** `/users/:userId/role`

Request:
```json
{
  "role": "manager"
}
```

Response:
```json
{
  "message": "User role updated successfully"
}
```

Role values: `admin`, `manager`, `staff`

---

### Delete User (Admin Only)
**DELETE** `/users/:userId`

Response:
```json
{
  "message": "User deleted successfully"
}
```

---

## 3. Vehicles Endpoints

### Get All Vehicles
**GET** `/vehicles`

Query Parameters:
- `status` (optional): Filter by status
- `search` (optional): Search by plate, brand, model

Example:
```
GET /vehicles?status=available&search=Toyota
```

Response:
```json
[
  {
    "vehicle_id": 1,
    "plate_number": "RAC-001",
    "brand": "Toyota",
    "model": "Corolla",
    "year": 2024,
    "vehicle_type": "Sedan",
    "purchase_price": "15000.00",
    "status": "available",
    "registered_by": 1,
    "created_at": "2026-06-08T10:00:00Z",
    "updated_at": "2026-06-08T10:00:00Z"
  }
]
```

---

### Get Single Vehicle
**GET** `/vehicles/:vehicleId`

Response:
```json
{
  "vehicle_id": 1,
  "plate_number": "RAC-001",
  "brand": "Toyota",
  "model": "Corolla",
  "year": 2024,
  "vehicle_type": "Sedan",
  "purchase_price": "15000.00",
  "status": "available",
  "registered_by": 1,
  "created_at": "2026-06-08T10:00:00Z",
  "updated_at": "2026-06-08T10:00:00Z"
}
```

---

### Create Vehicle
**POST** `/vehicles`

Request:
```json
{
  "plate_number": "RAC-002",
  "brand": "Honda",
  "model": "Civic",
  "year": 2024,
  "vehicle_type": "Sedan",
  "purchase_price": "18000"
}
```

Response:
```json
{
  "message": "Vehicle created successfully",
  "vehicleId": 2
}
```

Validation:
- Plate number must be unique
- All fields required

---

### Update Vehicle
**PUT** `/vehicles/:vehicleId`

Request (all fields optional):
```json
{
  "status": "rented",
  "purchase_price": "18500"
}
```

Response:
```json
{
  "message": "Vehicle updated successfully"
}
```

---

### Delete Vehicle
**DELETE** `/vehicles/:vehicleId`

Response:
```json
{
  "message": "Vehicle deleted successfully"
}
```

---

## 4. Customers Endpoints

### Get All Customers
**GET** `/customers`

Query Parameters:
- `status` (optional): Filter by status
- `search` (optional): Search by name or email

Response:
```json
[
  {
    "customer_id": 1,
    "first_name": "John",
    "last_name": "Doe",
    "email": "john@example.com",
    "phone_number": "+250788123456",
    "status": "active",
    "registered_by": 1,
    "created_at": "2026-06-08T10:00:00Z",
    "updated_at": "2026-06-08T10:00:00Z"
  }
]
```

---

### Get Single Customer
**GET** `/customers/:customerId`

Response:
```json
{
  "customer_id": 1,
  "first_name": "John",
  "last_name": "Doe",
  "email": "john@example.com",
  "phone_number": "+250788123456",
  "status": "active",
  "registered_by": 1,
  "created_at": "2026-06-08T10:00:00Z",
  "updated_at": "2026-06-08T10:00:00Z"
}
```

---

### Create Customer
**POST** `/customers`

Request:
```json
{
  "first_name": "Jane",
  "last_name": "Smith",
  "email": "jane@example.com",
  "phone_number": "+250788654321"
}
```

Response:
```json
{
  "message": "Customer created successfully",
  "customerId": 2
}
```

---

### Update Customer
**PUT** `/customers/:customerId`

Request (all fields optional):
```json
{
  "phone_number": "+250799999999",
  "status": "inactive"
}
```

Response:
```json
{
  "message": "Customer updated successfully"
}
```

Status values: `active`, `inactive`, `blocked`

---

### Delete Customer
**DELETE** `/customers/:customerId`

Response:
```json
{
  "message": "Customer deleted successfully"
}
```

---

## 5. Promotions Endpoints

### Get All Promotions
**GET** `/promotions`

Query Parameters:
- `status` (optional): Filter by status
- `search` (optional): Search by title

Response:
```json
[
  {
    "promotion_id": 1,
    "title": "New Year Sale",
    "description": "20% off all vehicles",
    "discount_type": "percentage",
    "discount_value": "20.00",
    "start_date": "2026-01-01",
    "end_date": "2026-01-31",
    "status": "active",
    "created_by": 1,
    "created_at": "2026-06-08T10:00:00Z",
    "updated_at": "2026-06-08T10:00:00Z"
  }
]
```

---

### Get Single Promotion
**GET** `/promotions/:promotionId`

Response:
```json
{
  "promotion_id": 1,
  "title": "New Year Sale",
  "description": "20% off all vehicles",
  "discount_type": "percentage",
  "discount_value": "20.00",
  "start_date": "2026-01-01",
  "end_date": "2026-01-31",
  "status": "active",
  "created_by": 1,
  "created_at": "2026-06-08T10:00:00Z",
  "updated_at": "2026-06-08T10:00:00Z"
}
```

---

### Create Promotion
**POST** `/promotions`

Request:
```json
{
  "title": "Summer Sale",
  "description": "Great deals for summer",
  "discount_type": "percentage",
  "discount_value": "25",
  "start_date": "2026-06-01",
  "end_date": "2026-08-31"
}
```

Response:
```json
{
  "message": "Promotion created successfully",
  "promotionId": 2
}
```

Discount Types:
- `fixed` - Fixed amount discount
- `percentage` - Percentage discount (0-100)
- `FLAT_RATE` - Flat rate discount
- `CASHBACK` - Cashback offer
- `BUY_ONE_GET_ONE` - BOGO offer
- `bundle` - Bundle discount
- `amount` - Amount discount

---

### Update Promotion
**PUT** `/promotions/:promotionId`

Request (all fields optional):
```json
{
  "discount_value": "30",
  "status": "inactive"
}
```

Response:
```json
{
  "message": "Promotion updated successfully"
}
```

---

### Delete Promotion
**DELETE** `/promotions/:promotionId`

Response:
```json
{
  "message": "Promotion deleted successfully"
}
```

---

## 6. Promotion-Vehicle Endpoints

### Get All Promotion-Vehicle Mappings
**GET** `/promotion-vehicles`

Response:
```json
[
  {
    "promotion_vehicle_id": 1,
    "promotion_id": 1,
    "vehicle_id": 1,
    "performance": "pending",
    "title": "New Year Sale",
    "discount_type": "percentage",
    "discount_value": "20.00",
    "plate_number": "RAC-001",
    "brand": "Toyota",
    "model": "Corolla",
    "created_at": "2026-06-08T10:00:00Z",
    "updated_at": "2026-06-08T10:00:00Z"
  }
]
```

---

### Get Promotions for Vehicle
**GET** `/promotion-vehicles/vehicle/:vehicleId`

Response:
```json
[
  {
    "promotion_vehicle_id": 1,
    "promotion_id": 1,
    "vehicle_id": 1,
    "title": "New Year Sale",
    "discount_type": "percentage",
    "discount_value": "20.00",
    "start_date": "2026-01-01",
    "end_date": "2026-01-31",
    "performance": "pending"
  }
]
```

---

### Assign Promotion to Vehicle
**POST** `/promotion-vehicles`

Request:
```json
{
  "promotion_id": 1,
  "vehicle_id": 1,
  "performance": "active"
}
```

Response:
```json
{
  "message": "Promotion assigned to vehicle successfully",
  "promotionVehicleId": 1
}
```

---

### Update Promotion-Vehicle
**PUT** `/promotion-vehicles/:promotionVehicleId`

Request:
```json
{
  "performance": "completed"
}
```

Response:
```json
{
  "message": "Promotion-vehicle mapping updated successfully"
}
```

---

### Delete Promotion-Vehicle Mapping
**DELETE** `/promotion-vehicles/:promotionVehicleId`

Response:
```json
{
  "message": "Promotion-vehicle mapping deleted successfully"
}
```

---

## 7. Reports Endpoints

### Customer-Promotions Report
**GET** `/reports/customer-promotions`

Response:
```json
{
  "reportTitle": "Customer Promotion Report",
  "generatedAt": "2026-06-08T12:00:00Z",
  "totalRecords": 50,
  "data": [
    {
      "customer_id": 1,
      "customer_name": "John Doe",
      "email": "john@example.com",
      "phone_number": "+250788123456",
      "vehicle_id": 1,
      "brand": "Toyota",
      "model": "Corolla",
      "plate_number": "RAC-001",
      "vehicle_type": "Sedan",
      "promotion_id": 1,
      "promotion_title": "New Year Sale",
      "discount_type": "percentage",
      "discount_value": "20.00",
      "performance": "active",
      "start_date": "2026-01-01",
      "end_date": "2026-01-31",
      "promotion_status": "active",
      "customer_status": "active"
    }
  ]
}
```

---

### Vehicle-Promotions Report
**GET** `/reports/vehicle-promotions`

Response:
```json
{
  "reportTitle": "Vehicle Promotion Report",
  "generatedAt": "2026-06-08T12:00:00Z",
  "totalRecords": 30,
  "data": [
    {
      "vehicle_id": 1,
      "plate_number": "RAC-001",
      "brand": "Toyota",
      "model": "Corolla",
      "vehicle_type": "Sedan",
      "purchase_price": "15000.00",
      "status": "available",
      "promotion_id": 1,
      "title": "New Year Sale",
      "discount_type": "percentage",
      "discount_value": "20.00",
      "start_date": "2026-01-01",
      "end_date": "2026-01-31",
      "performance": "active",
      "interested_customers": 10
    }
  ]
}
```

---

### Promotion-Performance Report
**GET** `/reports/promotion-performance`

Response:
```json
{
  "reportTitle": "Promotion Performance Report",
  "generatedAt": "2026-06-08T12:00:00Z",
  "totalRecords": 15,
  "data": [
    {
      "promotion_id": 1,
      "title": "New Year Sale",
      "discount_type": "percentage",
      "discount_value": "20.00",
      "start_date": "2026-01-01",
      "end_date": "2026-01-31",
      "status": "active",
      "vehicles_count": 5,
      "potential_customers": 25,
      "performance": "active"
    }
  ]
}
```

---

### All Customers Report
**GET** `/reports/all-customers`

Response:
```json
{
  "reportTitle": "All Customers Report",
  "generatedAt": "2026-06-08T12:00:00Z",
  "totalCustomers": 50,
  "activeCustomers": 45,
  "data": [...]
}
```

---

### All Promotions Report
**GET** `/reports/all-promotions`

Response:
```json
{
  "reportTitle": "All Promotions Report",
  "generatedAt": "2026-06-08T12:00:00Z",
  "totalPromotions": 20,
  "activePromotions": 15,
  "data": [...]
}
```

---

## Error Responses

All errors return appropriate HTTP status codes:

```json
{
  "error": "Error message"
}
```

Common Status Codes:
- `400` - Bad Request (validation error)
- `401` - Unauthorized (no token or invalid token)
- `403` - Forbidden (insufficient permissions)
- `404` - Not Found
- `409` - Conflict (duplicate entry)
- `500` - Internal Server Error

---

## Testing with cURL

### Register
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username":"testuser","email":"test@example.com","password":"TestPass123!"}'
```

### Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"TestPass123!"}'
```

### Get Vehicles
```bash
curl -X GET http://localhost:5000/api/vehicles \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

---

## Rate Limiting

Currently no rate limiting is implemented. Recommended for production:
- 100 requests per minute per user
- 1000 requests per minute per IP

---

## Versioning

API Version: 1.0.0

Future versions will use versioning in URL:
- `/api/v1/endpoints`
- `/api/v2/endpoints`

---

## Support

For API issues or questions, contact the development team.
