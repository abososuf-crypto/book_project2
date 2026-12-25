# Books Library — Full-Stack MERN Web Application

## Project Summary
Books Library is a full-stack MERN web application that allows users to browse, search, filter, and sort books. Registered users can add books, and only the owner of a book can update or delete it. Ownership is enforced on the server side.

## Technologies Used
- **Frontend:** React (Vite), React Router DOM, Axios, CSS
- **Backend:** Node.js, Express.js
- **Database:** MongoDB + Mongoose (MongoDB Atlas)
- **Authentication:** express-session, HTTP cookies, bcryptjs password hashing
- **Deployment:** Render (Static Site + Web Service)

## Local Setup Instructions

### Server
```bash
cd server
npm install
```

Create `server/.env`:
```env
MONGO_URI=your_mongodb_connection_string
SESSION_SECRET=your_long_random_secret
CLIENT_URL=http://localhost:5173
PORT=5000
NODE_ENV=development
```
Run:
```bash
node server.js
```

### Client
```bash
cd client
npm install
```

Create `client/.env`:
```env
VITE_API_URL=http://localhost:5000/api
```
Run:
```bash
npm run dev
```

## Required Environment Variable Names
- **Server:** `MONGO_URI`, `SESSION_SECRET`, `CLIENT_URL`, `PORT`, `NODE_ENV`
- **Client:** `VITE_API_URL`

## Deployed URLs
- **React Client:** https://book-project2-1.onrender.com
- **Express API Base URL:** https://book-project2-tfti.onrender.com/api

## Group Members & Contributions
- **مراد شهاب محمد الزيود - 2241528:** Backend & Database — Book schema, CRUD routes, MongoDB Atlas, server-side ownership checks.
- **محمد طارق فوزي القيسي - 2439161:** Authentication & Authorization — User schema, bcrypt hashing, register/login/logout/me routes, sessions & cookies.
- **أسامة موسى أحمد المحيسن - 2241599:** Client Integration & Deployment — React SPA routing, Axios integration, AuthContext, search/filter/sort/reset, UI states, owner UI restrictions, Render deployment, testing & documentation.