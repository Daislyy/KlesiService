import express from 'express';
import * as reactController from '../controllers/reactController.js';
import authMiddleware from '../middleware/auth.js';
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';

dotenv.config();

const router = express.Router();

const optionalAuth = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  if (authHeader) {
    const token = authHeader.split(' ')[1];
    if (token) {
      try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;
      } catch (error) {
        
      }
    }
  }
  next();
};

router.post('/:id/react', authMiddleware, reactController.reactToPost);
router.get('/:id/reactions', optionalAuth, reactController.getReactions);

export default router;
