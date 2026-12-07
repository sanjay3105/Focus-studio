import { Router } from 'express';
import { GallerySource } from '@prisma/client';
import { z } from 'zod';
import {
  createGalleryItemHandler,
  deleteGalleryItemHandler,
  getGalleryItemHandler,
  importGalleryItemsHandler,
  listGalleryHandler,
  updateGalleryItemHandler,
} from '../controllers/gallery.controller.js';
import { requireAdmin } from '../middleware/auth.js';
import { validateBody, validateQuery } from '../middleware/validate.js';
import { asyncHandler } from '../utils/asyncHandler.js';

const router = Router();

const listGalleryQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(200).default(50),
  search: z.string().trim().optional(),
  category: z.string().trim().optional(),
  source: z.nativeEnum(GallerySource).optional(),
  featured: z
    .enum(['true', 'false'])
    .transform((v) => v === 'true')
    .optional(),
});

const createGallerySchema = z.object({
  title: z.string().trim().min(1, 'Title is required').max(150),
  description: z.string().trim().max(500).optional().nullable(),
  imageUrl: z.string().trim().url('Valid image URL is required'),
  cloudinaryPublicId: z.string().trim().max(300).optional().nullable(),
  category: z.string().trim().min(1, 'Category is required').max(100),
  source: z.nativeEnum(GallerySource).optional(),
  isFeatured: z.boolean().optional(),
  displayOrder: z.number().int().min(0).optional(),
});

const importGallerySchema = z.object({
  items: z.array(createGallerySchema).min(1).max(200),
});

const updateGallerySchema = z
  .object({
    title: z.string().trim().min(1).max(150).optional(),
    description: z.string().trim().max(500).optional().nullable(),
    imageUrl: z.string().trim().url().optional(),
    cloudinaryPublicId: z.string().trim().max(300).optional().nullable(),
    category: z.string().trim().min(1).max(100).optional(),
    isFeatured: z.boolean().optional(),
    displayOrder: z.number().int().min(0).optional(),
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: 'At least one updatable field is required.',
  });

// Public read endpoints
router.get('/', validateQuery(listGalleryQuerySchema), asyncHandler(listGalleryHandler));
router.get('/:id', asyncHandler(getGalleryItemHandler));

// Protected admin write endpoints
router.post('/', requireAdmin, validateBody(createGallerySchema), asyncHandler(createGalleryItemHandler));
router.post('/import', requireAdmin, validateBody(importGallerySchema), asyncHandler(importGalleryItemsHandler));
router.patch('/:id', requireAdmin, validateBody(updateGallerySchema), asyncHandler(updateGalleryItemHandler));
router.delete('/:id', requireAdmin, asyncHandler(deleteGalleryItemHandler));

export default router;
