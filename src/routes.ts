import { Router } from 'express';
import productRoutes from './modules/product/product.routes';
import batchRoutes from './modules/batch/batch.routes';
import eventRoutes from './modules/event/event.routes';

import { prisma } from './config/db';

const router = Router();

router.use('/products', productRoutes);
router.use('/batches', batchRoutes);
router.use('/events', eventRoutes);

router.get('/health', async (req, res) => {
  try {
    await prisma.$queryRaw`SELECT 1`;
    res.status(200).json({
      status: 'success',
      message: 'System is healthy',
      database: 'connected',
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
    });
  } catch (error) {
    res.status(503).json({
      status: 'error',
      message: 'System is unhealthy',
      database: 'disconnected',
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
    });
  }
});

export default router;
