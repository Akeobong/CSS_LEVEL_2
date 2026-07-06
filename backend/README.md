# All You Can Eat - Restaurant Backend API

A Node.js/Express backend API for the All You Can Eat Restaurant website with user authentication, order management, reservations, menu management, and feedback collection.

## Features

- **User Authentication**: Register and login with JWT tokens
- **Menu Management**: View and manage menu items
- **Order Management**: Create orders, track order status
- **Reservations**: Book tables with date, time, and guest count
- **Feedback System**: Submit and manage customer feedback
- **Admin Dashboard**: Admin-only endpoints for managing restaurant operations

## Tech Stack

- **Node.js** + Express.js
- **MongoDB** (Mongoose ORM)
- **JWT** for authentication
- **bcryptjs** for password encryption

## Installation

1. **Install dependencies**:
```bash
npm install
```

2. **Create .env file** (copy from .env.example):
```bash
copy .env.example .env
```

3. **Update .env with your settings**:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/all-you-can-eat
JWT_SECRET=your_secure_secret_key_here
NODE_ENV=development
```

4. **Start the server**:
```bash
npm start
```

For development with auto-reload:
```bash
npm run dev
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile (protected)

### Menu
- `GET /api/menu` - Get all menu items
- `GET /api/menu?category=mains` - Get items by category
- `GET /api/menu/:id` - Get specific menu item
- `POST /api/menu` - Create menu item (admin only)
- `PUT /api/menu/:id` - Update menu item (admin only)
- `DELETE /api/menu/:id` - Delete menu item (admin only)

### Orders
- `POST /api/orders` - Create new order
- `GET /api/orders/:id` - Get order details
- `GET /api/orders/user/my-orders` - Get user's orders (protected)
- `GET /api/orders` - Get all orders (admin only)
- `PUT /api/orders/:id/status` - Update order status (admin only)
- `PUT /api/orders/:id/cancel` - Cancel order (admin only)

### Reservations
- `POST /api/reservations` - Create reservation
- `GET /api/reservations/:id` - Get reservation details
- `GET /api/reservations/user/my-reservations` - Get user's reservations (protected)
- `GET /api/reservations` - Get all reservations (admin only)
- `PUT /api/reservations/:id` - Update reservation (admin only)
- `PUT /api/reservations/:id/cancel` - Cancel reservation (admin only)

### Feedback
- `POST /api/feedback` - Submit feedback
- `GET /api/feedback` - Get all feedback (admin only)
- `GET /api/feedback/:id` - Get specific feedback (admin only)
- `PUT /api/feedback/:id/status` - Update feedback status (admin only)
- `DELETE /api/feedback/:id` - Delete feedback (admin only)

## Example Requests

### Register User
```bash
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "phone": "09023876781"
}
```

### Login
```bash
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

### Create Order
```bash
POST /api/orders
Content-Type: application/json

{
  "items": [
    {
      "menuItem": "menuItemId",
      "quantity": 2,
      "price": 3.98
    }
  ],
  "totalPrice": 3.98,
  "customerName": "John Doe",
  "customerEmail": "john@example.com",
  "customerPhone": "09023876781",
  "orderType": "dine-in"
}
```

### Create Reservation
```bash
POST /api/reservations
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "09023876781",
  "date": "2024-02-20T00:00:00Z",
  "time": "19:00",
  "guests": 4,
  "specialRequests": "Window seat preferred"
}
```

### Submit Feedback
```bash
POST /api/feedback
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "rating": 5,
  "message": "Excellent service and delicious food!"
}
```

## Database Setup

Make sure MongoDB is installed and running. Default connection string points to:
```
mongodb://localhost:27017/all-you-can-eat
```

## Authentication

Protected endpoints require a JWT token in the Authorization header:
```
Authorization: Bearer <your_token_here>
```

## User Roles

- **customer**: Regular user (default role)
- **admin**: Can manage menu, orders, reservations, and feedback

## Error Handling

All endpoints return errors in this format:
```json
{
  "error": "Description of the error"
}
```

## Development Notes

- Install MongoDB locally or use MongoDB Atlas
- Always keep JWT_SECRET secure in production
- Use HTTPS in production environment
- Implement rate limiting for API security
- Add request validation on all endpoints
