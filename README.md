# FoodieExpress Backend

Node.js backend API for the FoodieExpress food delivery platform.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Install MongoDB locally or use MongoDB Atlas

3. Seed the database:
```bash
npm run seed
```

4. Start the server:
```bash
npm start
```

## API Endpoints

### Restaurants
- `GET /api/restaurants` - Get all restaurants
- `GET /api/restaurants/:id` - Get restaurant by ID
- `GET /api/restaurants/search/:query` - Search menu items

### Orders
- `POST /api/orders` - Create new order
- `GET /api/orders` - Get all orders
- `GET /api/orders/:id` - Get order by ID
- `PATCH /api/orders/:id` - Update order status

### Users
- `POST /api/users` - Create user
- `GET /api/users/:email` - Get user by email

## Environment Variables

Create a `.env` file:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/foodieexpress
```