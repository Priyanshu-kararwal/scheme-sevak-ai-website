# SchemeSevak AI Backend

This is the backend API for SchemeSevak AI - a government scheme eligibility and application assistant.

## Tech Stack

- Node.js
- Fastify (HTTP framework)
- PostgreSQL (Database)
- JWT (Authentication)
- bcrypt (Password hashing)
- Zod (Validation)

## Project Structure

```
src/
├── server.js          # Entry point
├── app.js             # App initialization
├── config/            # Configuration files
│   └── db.js          # Database configuration
├── routes/            # Route definitions
├── controllers/       # Request handlers
├── services/          # Business logic
├── models/            # Data access layer
├── middlewares/       # Custom middleware
└── utils/             # Utility functions
```

## Frontend Integration

The backend includes an example API client (`src/apiClient.js`) that demonstrates how to connect the Next.js frontend to the backend API.

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- PostgreSQL database

### Installation

1. Clone the repository
2. Navigate to the backend directory:
   ```
   cd backend
   ```
3. Install dependencies:
   ```
   npm install
   ```

### Environment Variables

Create a `.env` file in the backend root directory based on `.env.example`:

```
PORT=5000
JWT_SECRET=your_jwt_secret_here
DATABASE_URL=postgresql://user:pass@localhost:5432/schemesevak
NODE_ENV=development
```

### Database Setup

1. Make sure PostgreSQL is running
2. Create a database named `schemesevak`
3. Run the database initialization:
   ```
   npm start
   ```

### Seeding Sample Data

To seed the database with sample schemes:
```
npm run seed
```

### Running the Application

#### Development Mode
```
npm run dev
```

#### Production Mode
```
npm start
```

The server will start on port 5000 (or the port specified in your `.env` file).

## API Documentation

Once the server is running, you can access the API documentation at:
```
http://localhost:5000/docs
```

## API Endpoints

### Auth Routes (/api/auth)

- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user info

### Profile Routes (/api/profile)

- `GET /api/profile` - Get user profile
- `POST /api/profile` - Create/update user profile

### Scheme Routes (/api/schemes)

- `GET /api/schemes` - Get all schemes (with filtering)
- `GET /api/schemes/:id` - Get scheme by ID
- `POST /api/schemes/check-eligibility` - Check scheme eligibility

### Admin Routes (/api/admin)

- `POST /api/admin/schemes` - Create a new scheme
- `PUT /api/admin/schemes/:id` - Update a scheme
- `DELETE /api/admin/schemes/:id` - Delete a scheme
- `GET /api/admin/analytics` - Get analytics data

## Future Integration

### Raindrop SmartInference

The matching engine has a placeholder for integrating with Raindrop SmartInference. To implement this:

1. Replace the `callRaindropSmartInference` function in `src/services/AuthService.js`
2. Connect to the Raindrop API
3. Process the response and format it according to the existing structure

### Raindrop SmartSQL

The database layer is designed to be abstracted, making it easier to switch to Raindrop SmartSQL in the future:

1. Replace the database queries in `src/models/User.js`
2. Update the database configuration in `src/config/db.js`
3. Ensure the data structures remain consistent

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a pull request

## License

This project is licensed under the MIT License.