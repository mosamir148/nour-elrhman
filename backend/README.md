# Noor Al-Rahman Academy - Backend

RESTful API built with Node.js, Express, and MongoDB for the Noor Al-Rahman Academy educational platform.

## 🚀 Features

- **JWT Authentication**: Secure user authentication and authorization
- **User Management**: Registration, login, and profile management
- **MongoDB Integration**: Scalable NoSQL database
- **Password Hashing**: Secure password storage with bcryptjs
- **CORS Support**: Cross-origin resource sharing enabled
- **Input Validation**: Server-side validation for all endpoints
- **Error Handling**: Comprehensive error handling middleware

## 📦 Installation

1. Install dependencies:
```bash
npm install
```

2. Create `.env` file:
```bash
cp .env.example .env
```

3. Configure environment variables:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/noor-al-rahman
JWT_SECRET=your_jwt_secret_key_change_this_in_production
JWT_EXPIRE=7d
NODE_ENV=development
```

4. Start the server:
```bash
# Development mode with auto-reload
npm run dev

# Production mode
npm start
```

## 🔌 API Endpoints

### Authentication

#### Register User
```http
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "_id": "user_id",
  "name": "John Doe",
  "email": "john@example.com",
  "role": "student",
  "token": "jwt_token"
}
```

#### Login User
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "_id": "user_id",
  "name": "John Doe",
  "email": "john@example.com",
  "role": "student",
  "token": "jwt_token"
}
```

#### Get Current User
```http
GET /api/auth/me
Authorization: Bearer {token}
```

**Response:**
```json
{
  "_id": "user_id",
  "name": "John Doe",
  "email": "john@example.com",
  "role": "student",
  "createdAt": "2024-01-01T00:00:00.000Z"
}
```

### Health Check
```http
GET /api/health
```

**Response:**
```json
{
  "status": "OK",
  "message": "Noor Al-Rahman API is running"
}
```

## 🗄️ Database Schema

### User Model
```javascript
{
  name: String (required),
  email: String (required, unique, lowercase),
  password: String (required, hashed, min: 6),
  role: String (enum: ['student', 'teacher', 'admin'], default: 'student'),
  createdAt: Date (default: Date.now)
}
```

## 🔐 Authentication Flow

1. User registers or logs in
2. Server validates credentials
3. Server generates JWT token
4. Client stores token (localStorage/cookie)
5. Client sends token in Authorization header for protected routes
6. Server validates token and grants access

## 🛡️ Security Features

- **Password Hashing**: bcryptjs with salt rounds
- **JWT Tokens**: Secure token generation and validation
- **Input Validation**: Server-side validation for all inputs
- **CORS**: Configured for frontend domain
- **Environment Variables**: Sensitive data stored securely
- **Error Handling**: Safe error messages (no sensitive data leaked)

## 📁 Project Structure

```
backend/
├── controllers/
│   └── authController.js      # Authentication logic
├── middleware/
│   └── auth.js                # JWT verification middleware
├── models/
│   └── User.js                # User schema and model
├── routes/
│   └── auth.js                # Authentication routes
├── server.js                  # Main application file
├── package.json               # Dependencies and scripts
├── .env.example               # Environment variables template
├── .gitignore                 # Git ignore rules
└── README.md                  # This file
```

## 🧪 Testing

You can test the API using tools like:
- Postman
- Thunder Client (VS Code extension)
- cURL
- HTTPie

Example cURL commands:

```bash
# Register
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"John Doe","email":"john@example.com","password":"password123"}'

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"john@example.com","password":"password123"}'

# Get Current User
curl -X GET http://localhost:5000/api/auth/me \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

## 🚀 Deployment

### Render
1. Create new Web Service
2. Connect GitHub repository
3. Set build command: `npm install`
4. Set start command: `npm start`
5. Add environment variables
6. Deploy

### Heroku
```bash
heroku create noor-al-rahman-api
heroku config:set MONGODB_URI=your_mongodb_uri
heroku config:set JWT_SECRET=your_jwt_secret
git push heroku main
```

### MongoDB Atlas
1. Create cluster
2. Create database user
3. Whitelist IP addresses
4. Get connection string
5. Update MONGODB_URI

## 🔧 Configuration

### Environment Variables

| Variable | Description | Example |
|----------|-------------|---------|
| PORT | Server port | 5000 |
| MONGODB_URI | MongoDB connection string | mongodb://localhost:27017/noor-al-rahman |
| JWT_SECRET | Secret key for JWT | your_secret_key |
| JWT_EXPIRE | Token expiration time | 7d |
| NODE_ENV | Environment mode | development/production |

## 📝 Error Codes

| Code | Description |
|------|-------------|
| 200 | Success |
| 201 | Created |
| 400 | Bad Request |
| 401 | Unauthorized |
| 404 | Not Found |
| 500 | Internal Server Error |

## 🤝 Contributing

1. Create feature branch
2. Make changes
3. Test thoroughly
4. Submit pull request

## 📄 License

MIT License
