import { Router } from 'express';
import { listPosts, listMyPosts, getAllPosts, getPost, createPost, updatePost, updateStatus, deletePost, getPendingPosts, getRejectedPosts, getInProgressPosts, getResolvedPosts } from '../controllers/postController.js';
import authMiddleware from '../middleware/auth.js';
import roleMiddleware from '../middleware/role.js';
import upload from '../middleware/multer.js';

const router = Router();

/** GET  /api/posts          — approved posts (public) */
router.get('/', listPosts);

/** GET  /api/posts/me       — user's own posts (auth required) */
router.get('/me', authMiddleware, listMyPosts);

// buat liat post yang di rijek
router.get('/rejected', authMiddleware, roleMiddleware('admin', 'super_admin'), getRejectedPosts);
router.get('/in-progress', authMiddleware, roleMiddleware('admin', 'super_admin'), getInProgressPosts);
router.get('/resolved', authMiddleware, roleMiddleware('admin', 'super_admin'), getResolvedPosts);
router.get('/pending', authMiddleware, roleMiddleware('admin', 'super_admin'), getPendingPosts);

router.get('/all', authMiddleware, roleMiddleware('admin', 'super_admin'), getAllPosts);

router.get('/:id', getPost);


router.post('/', authMiddleware, upload.single('image'), createPost);

router.put('/:id', authMiddleware, upload.single('image'), updatePost);

router.patch('/:id/status', authMiddleware, roleMiddleware('admin', 'super_admin'), updateStatus);

router.delete('/:id', authMiddleware, deletePost);

export default router;
