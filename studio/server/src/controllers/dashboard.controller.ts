import type { Request, Response } from 'express';
import * as dashboardService from '../services/dashboard.service.js';
import { sendSuccess } from '../utils/apiResponse.js';

export const getDashboardStatsHandler = async (_req: Request, res: Response) => {
  const stats = await dashboardService.getDashboardStats();
  return sendSuccess(res, stats);
};

export const getRecentEnquiriesHandler = async (req: Request, res: Response) => {
  const limit = Math.min(25, Math.max(1, Number(req.query.limit) || 5));
  const items = await dashboardService.getRecentEnquiries(limit);
  return sendSuccess(res, items);
};

export const getRecentGalleryHandler = async (req: Request, res: Response) => {
  const limit = Math.min(25, Math.max(1, Number(req.query.limit) || 6));
  const items = await dashboardService.getRecentGallery(limit);
  return sendSuccess(res, items);
};
