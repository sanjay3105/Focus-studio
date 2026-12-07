import { Router } from 'express';
import {
  getDashboardStatsHandler,
  getRecentEnquiriesHandler,
  getRecentGalleryHandler,
} from '../controllers/dashboard.controller.js';
import { requireAdmin } from '../middleware/auth.js';
import { asyncHandler } from '../utils/asyncHandler.js';

const router = Router();

router.use(requireAdmin);
router.get('/stats', asyncHandler(getDashboardStatsHandler));
router.get('/recent-enquiries', asyncHandler(getRecentEnquiriesHandler));
router.get('/recent-gallery', asyncHandler(getRecentGalleryHandler));

export default router;
