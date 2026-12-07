import { Router } from 'express';
import { EnquiryStatus } from '@prisma/client';
import { z } from 'zod';
import {
  createEnquiryHandler,
  deleteEnquiryHandler,
  getEnquiryHandler,
  listEnquiriesHandler,
  updateEnquiryHandler,
} from '../controllers/enquiry.controller.js';
import { requireAdmin } from '../middleware/auth.js';
import { validateBody, validateQuery } from '../middleware/validate.js';
import { asyncHandler } from '../utils/asyncHandler.js';

const router = Router();

const createEnquirySchema = z.object({
  customerName: z.string().trim().min(2, 'Name must be at least 2 characters').max(120),
  email: z.string().trim().email('Valid email address is required').max(180),
  phone: z.string().trim().min(7, 'Valid phone number is required').max(30),
  serviceType: z.string().trim().min(2, 'Service type is required').max(100),
  eventDate: z.string().trim().optional().nullable(),
  eventLocation: z.string().trim().max(250).optional().nullable(),
  message: z.string().trim().max(2000).optional().nullable(),
});

const listEnquiriesQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(20),
  search: z.string().trim().optional(),
  serviceType: z.string().trim().optional(),
  status: z.nativeEnum(EnquiryStatus).optional(),
});

const updateEnquirySchema = z
  .object({
    status: z.nativeEnum(EnquiryStatus).optional(),
    eventDate: z.string().trim().optional().nullable(),
    eventLocation: z.string().trim().max(250).optional().nullable(),
    message: z.string().trim().max(2000).optional().nullable(),
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: 'At least one updatable field is required.',
  });

// Public enquiry submission
router.post('/', validateBody(createEnquirySchema), asyncHandler(createEnquiryHandler));

// Protected admin enquiry management
router.get('/', requireAdmin, validateQuery(listEnquiriesQuerySchema), asyncHandler(listEnquiriesHandler));
router.get('/:id', requireAdmin, asyncHandler(getEnquiryHandler));
router.patch('/:id', requireAdmin, validateBody(updateEnquirySchema), asyncHandler(updateEnquiryHandler));
router.delete('/:id', requireAdmin, asyncHandler(deleteEnquiryHandler));

export default router;
