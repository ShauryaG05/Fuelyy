import { Router } from 'express';
import authRoutes from './auth.js';
import healthRoutes from './health.routes.js';
import userRoutes from './user.routes.js';

const router = Router();

router.use('/auth', authRoutes);
router.use('/health', healthRoutes);
router.use('/user', userRoutes);

export default router;