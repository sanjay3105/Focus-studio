import { Router } from 'express';
import { checkDatabaseHealth } from '../config/prisma.js';
import { isCloudinaryAdminConfigured, isFirebaseAdminConfigured } from '../config/env.js';
import enquiryRoutes from './enquiry.routes.js';
import galleryRoutes from './gallery.routes.js';
import dashboardRoutes from './dashboard.routes.js';

const router = Router();

router.get('/health', async (_req, res) => {
  const db = await checkDatabaseHealth();
  res.status(db.connected ? 200 : 503).json({
    success: true,
    status: db.connected ? 'ok' : 'degraded',
    services: {
      database: db.connected,
      databaseMessage: db.message,
      firebaseAdmin: isFirebaseAdminConfigured,
      cloudinaryAdmin: isCloudinaryAdminConfigured,
    },
  });
});

router.use('/enquiries', enquiryRoutes);
router.use('/gallery', galleryRoutes);
router.use('/dashboard', dashboardRoutes);

export default router;
