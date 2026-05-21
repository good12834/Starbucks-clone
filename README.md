# Starbucks Clone

A full-stack Starbucks clone application with a React frontend and Node.js/Express backend.

## Project Structure

```
starbucks-clone/
├── client/                 # React frontend application
│   ├── src/
│   ├── package.json
│   └── vite.config.js
├── server/                 # Node.js/Express backend
│   ├── config/            # Database configuration
│   ├── controllers/       # Business logic layer
│   ├── middleware/        # Express middleware
│   ├── models/            # Data access layer
│   ├── routes/            # API routes
│   ├── utils/             # Utilities and helpers
│   ├── validation/        # Input validation
│   ├── server.js          # Main server file
│   ├── package.json       # Backend dependencies
│   └── README.md          # Backend documentation
└── README.md              # This file
```

## Getting Started

### Prerequisites

- Node.js 18+
- MySQL 8.0+
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd starbucks-clone
   ```

2. **Set up the backend**
   ```bash
   cd server
   npm install
   ```

3. **Set up the frontend**
   ```bash
   cd ../client
   npm install
   ```

4. **Configure the database**
   - Create a MySQL database
   - Update `server/.env` with your database credentials

5. **Start the backend**
   ```bash
   cd server
   npm start
   ```

6. **Start the frontend** (in a new terminal)
   ```bash
   cd client
   npm run dev
   ```

## Backend Features

- **MVC Architecture**: Clean separation of concerns
- **Authentication**: JWT-based user authentication
- **Database**: MySQL with connection pooling
- **Validation**: Input validation with Joi
- **Rate Limiting**: Protection against abuse
- **Logging**: Winston-based logging
- **Error Handling**: Centralized error management

## Frontend Features

- **React**: Modern React application with hooks
- **Routing**: React Router for navigation
- **Styling**: Inline styles for Starbucks-like design
- **State Management**: React Context for cart and auth
- **API Integration**: RESTful API communication

## API Documentation

See `server/README.md` for detailed API documentation.

## Development

- Backend scripts: `npm run dev`, `npm run lint`, `npm run format`
- Frontend scripts: `npm run dev`, `npm run build`, `npm run preview`

## License

This project is for educational purposes.