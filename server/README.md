# Starbucks Clone Backend

A robust Express.js backend for a Starbucks clone application with MySQL database, JWT authentication, and comprehensive API endpoints.

## Features

- **Authentication**: JWT-based user registration and login
- **Products Management**: CRUD operations for coffee products
- **Orders System**: Complete order placement with transaction safety
- **Rewards System**: Starbucks-style star rewards system
- **Rate Limiting**: Protection against abuse with configurable limits
- **Input Validation**: Joi-based request validation
- **Error Handling**: Centralized error handling with custom error classes
- **Logging**: Winston-based logging with Morgan HTTP logging
- **Database**: MySQL with connection pooling and automatic schema setup

## Architecture

This backend follows the **MVC (Model-View-Controller)** pattern:

- **Models**: Handle data logic and database interactions (`models/`)
- **Views**: JSON responses (handled by Controllers)
- **Controllers**: Handle business logic and HTTP request/response (`controllers/`)

### Folder Structure

```
├── controllers/           # Business logic layer
│   ├── authController.js     # Authentication logic
│   ├── productController.js  # Product operations
│   ├── orderController.js    # Order management
│   └── rewardController.js   # Rewards system
├── models/               # Data access layer
│   └── index.js             # Database models (User, Product, Order)
├── routes/               # Routing layer
│   ├── auth.js              # Auth endpoints
│   ├── products.js          # Product endpoints
│   ├── orders.js            # Order endpoints
│   └── rewards.js           # Rewards endpoints
├── middleware/           # Express middleware
├── utils/                # Utilities and helpers
├── validation/           # Input validation
└── config/               # Configuration files
```

## Tech Stack

- **Runtime**: Node.js with ES modules
- **Framework**: Express.js
- **Database**: MySQL 8.0+
- **Authentication**: JWT (JSON Web Tokens)
- **Validation**: Joi
- **Logging**: Winston + Morgan
- **Rate Limiting**: express-rate-limit
- **Security**: bcryptjs for password hashing
- **Architecture**: MVC pattern

## Getting Started

### Prerequisites

- Node.js 18+
- MySQL 8.0+
- npm or yarn

### Installation

1. Clone the repository and navigate to the backend directory
2. Install dependencies:

   ```bash
   npm install
   ```

3. Set up your MySQL database and update `.env` file:

   ```env
   DB_HOST=localhost
   DB_USER=your_mysql_user
   DB_PASS=your_mysql_password
   DB_NAME=starbucks_db
   JWT_SECRET=your-super-secret-jwt-key
   PORT=4000
   ```

4. Start the server:
   ```bash
   npm start
   ```

The server will automatically create database tables and seed initial product data.

## API Endpoints

### Authentication

- `POST /api/v1/auth/register` - User registration
- `POST /api/v1/auth/login` - User login
- `GET /api/v1/auth/me` - Get current user profile

### Products

- `GET /api/v1/products` - Get all products (with optional category and search filters)
- `GET /api/v1/products/:id` - Get product by ID
- `GET /api/v1/products/categories` - Get all product categories

### Orders

- `POST /api/v1/orders` - Place a new order
- `GET /api/v1/orders` - Get user's order history
- `GET /api/v1/orders/:id` - Get specific order details
- `PATCH /api/v1/orders/:id/cancel` - Cancel a pending order

### Rewards

- `GET /api/v1/rewards` - Get user's star balance and available rewards

### Health Check

- `GET /api/v1/health` - Server health status

## Database Schema

### Users

- `id` (Primary Key)
- `name`
- `email` (Unique)
- `password` (Hashed)
- `stars` (Reward points)
- `created_at`

### Products

- `id` (Primary Key)
- `name`
- `price`
- `category`
- `description`
- `image_url`
- `badge`
- `is_active`
- `created_at`

### Orders

- `id` (Primary Key)
- `user_id` (Foreign Key)
- `total_price`
- `status` (pending, preparing, ready, completed, cancelled)
- `notes`
- `created_at`

### Order Items (Junction Table)

- `id` (Primary Key)
- `order_id` (Foreign Key)
- `product_id` (Foreign Key)
- `quantity`
- `unit_price`

## Development

### Scripts

- `npm start` - Start production server
- `npm run dev` - Start development server
- `npm run lint` - Run ESLint
- `npm run lint:fix` - Fix ESLint issues
- `npm run format` - Format code with Prettier
- `npm run format:check` - Check code formatting

### Code Quality

The project uses ESLint and Prettier for code quality and consistency. Run `npm run lint:fix && npm run format` before committing.

### Logging

Logs are written to:

- `logs/error.log` - Error logs only
- `logs/all.log` - All logs
- Console (in development)

## Security Features

- JWT authentication with configurable expiration
- Password hashing with bcryptjs
- Rate limiting on sensitive endpoints
- Input validation and sanitization
- CORS configuration
- SQL injection prevention with parameterized queries

## Environment Variables

| Variable         | Default               | Description          |
| ---------------- | --------------------- | -------------------- |
| `DB_HOST`        | localhost             | MySQL host           |
| `DB_USER`        | root                  | MySQL username       |
| `DB_PASS`        | (empty)               | MySQL password       |
| `DB_NAME`        | starbucks_db          | MySQL database name  |
| `JWT_SECRET`     | (default key)         | JWT signing secret   |
| `JWT_EXPIRES_IN` | 7d                    | JWT token expiration |
| `PORT`           | 4000                  | Server port          |
| `NODE_ENV`       | development           | Environment mode     |
| `CORS_ORIGIN`    | http://localhost:5173 | Allowed CORS origin  |
| `LOG_LEVEL`      | info                  | Logging level        |

## Error Handling

The API uses consistent error responses:

```json
{
  "error": "Error Type",
  "message": "Human-readable error message",
  "details": [...] // For validation errors
}
```

Common HTTP status codes:

- `200` - Success
- `201` - Created
- `400` - Bad Request (validation errors)
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `409` - Conflict (duplicate data)
- `429` - Too Many Requests
- `500` - Internal Server Error

## Contributing

1. Follow the existing code style
2. Run linting and formatting before committing
3. Add tests for new features
4. Update documentation as needed

## License

This project is for educational purposes.
