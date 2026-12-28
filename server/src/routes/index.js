import { Router } from 'express';
import authRoutes from './auth.routes.js';
import healthRoutes from './health.routes.js';
import userRoutes from './user.routes.js';
import historyRoutes from './history.routes.js';
import vehicleRoutes from './vehicle.routes.js';

const router = Router();

router.use('/auth', authRoutes);
router.use('/health', healthRoutes);
router.use('/user', userRoutes);
router.use('/history', historyRoutes);
router.use('/vehicles', vehicleRoutes);

export default router;