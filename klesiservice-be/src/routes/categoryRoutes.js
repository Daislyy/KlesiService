import { Router } from 'express';
import { listCategories, addCategory, removeCategory } from '../controllers/categoryController.js';
import authMiddleware from '../middleware/auth.js';
import roleMiddleware from '../middleware/role.js';

const router = Router();
router.get('/', listCategories);
router.post('/', authMiddleware, roleMiddleware('admin', 'super_admin'), addCategory);
router.delete('/:id', authMiddleware, roleMiddleware('admin', 'super_admin'), removeCategory);

export default router;
