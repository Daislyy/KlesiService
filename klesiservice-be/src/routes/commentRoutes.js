import { Router } from 'express';
import { getComments, addComment, removeComment } from '../controllers/commentController.js';
import authMiddleware from '../middleware/auth.js';

const router = Router();
router.get('/posts/:id/comments', getComments);
router.post('/posts/:id/comments', authMiddleware, addComment);
router.delete('/comments/:id', authMiddleware, removeComment);
export default router;
