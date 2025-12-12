# Circlet Project (Express + MongoDB)

A simple starter Node.js project with Express, MongoDB (Mongoose), and JWT authentication.
Includes:
- User register/login (bcrypt + JWT)
- Protected CRUD for "items"
- Minimal frontend demo (index.html)
- .env.example and setup instructions

## Quick start

1. Install dependencies:
```
npm install
```

2. Create `.env` from `.env.example` and set values:
```
MONGO_URI=mongodb://localhost:27017/circlet
JWT_SECRET=your_jwt_secret
PORT=5000
```

3. Start the app:
```
npm run dev
```
(Requires nodemon globally or use `npm start`)

## Files
- server.js - app entry
- routes/ - route definitions
- controllers/ - route handlers
- models/ - Mongoose models
- public/index.html - simple frontend demo

## Notes
- This project expects MongoDB running locally. You can use MongoDB Atlas; update MONGO_URI accordingly.
- For production, secure secrets and enable proper CORS, rate limiting, and helmet.
