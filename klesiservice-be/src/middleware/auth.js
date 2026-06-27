// src/middleware/auth.js
// -----------------------------------------------
// JWT Authentication Middleware
// Checks if the request has a valid Bearer token.
// If valid, attaches the decoded user info to req.user
// so the next handler knows who is making the request.
// -----------------------------------------------

import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';

dotenv.config();

const authMiddleware = (req, res, next) => {
  // Get the Authorization header value (e.g. "Bearer eyJhbGci...")
  const authHeader = req.headers['authorization'];

  // If no header is present, deny access
  if (!authHeader) {
    return res.status(401).json({ message: 'No token provided. Please login.' });
  }

  // Split "Bearer <token>" and grab the token part
  const token = authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ message: 'Token format is invalid. Use: Bearer <token>' });
  }

  try {
    // Verify the token using the secret key from .env
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Attach decoded user data to the request object
    req.user = decoded; // { id, name, email, role }

    next(); // proceed to the actual route handler
  } catch (error) {
    return res.status(401).json({ message: 'Token is invalid or has expired.' });
  }
};

export default authMiddleware;
