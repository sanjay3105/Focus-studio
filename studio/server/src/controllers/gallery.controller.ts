import type { Request, Response } from 'express';
import { GallerySource } from '@prisma/client';
import * as galleryService from '../services/gallery.service.js';
import { sendSuccess } from '../utils/apiResponse.js';

export const listGalleryHandler = async (req: Request, res: Response) => {
  const q = (req as Request & { validatedQuery?: Record<string, unknown> }).validatedQuery || {};
  const result = await galleryService.listGalleryItems({
    page: Number(q.page) || 1,
    limit: Number(q.limit) || 50,
    search: typeof q.search === 'string' ? q.search : undefined,
    category: typeof q.category === 'string' ? q.category : undefined,
    source: q.source as GallerySource | undefined,
    featured: typeof q.featured === 'boolean' ? q.featured : undefined,
  });
  return sendSuccess(res, result);
};

export const getGalleryItemHandler = async (req: Request, res: Response) => {
  const item = await galleryService.getGalleryItemById(String(req.params.id));
  return sendSuccess(res, item);
};

export const createGalleryItemHandler = async (req: Request, res: Response) => {
  const item = await galleryService.createGalleryItem(req.body);
  return sendSuccess(res, item, 201, 'Gallery item created.');
};

export const importGalleryItemsHandler = async (req: Request, res: Response) => {
  const result = await galleryService.importGalleryItemsSafe(req.body.items);
  return sendSuccess(res, result, 200, 'Gallery import completed.');
};

export const updateGalleryItemHandler = async (req: Request, res: Response) => {
  const updated = await galleryService.updateGalleryItem(String(req.params.id), req.body);
  return sendSuccess(res, updated, 200, 'Gallery item updated.');
};

export const deleteGalleryItemHandler = async (req: Request, res: Response) => {
  const result = await galleryService.deleteGalleryItem(String(req.params.id));
  return sendSuccess(res, result, 200, 'Gallery item deleted.');
};
