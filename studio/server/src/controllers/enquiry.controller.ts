import type { Request, Response } from 'express';
import { EnquiryStatus } from '@prisma/client';
import * as enquiryService from '../services/enquiry.service.js';
import { sendSuccess } from '../utils/apiResponse.js';

export const createEnquiryHandler = async (req: Request, res: Response) => {
  const enquiry = await enquiryService.createEnquiry(req.body);
  return sendSuccess(res, enquiry, 201, 'Enquiry submitted successfully.');
};

export const listEnquiriesHandler = async (req: Request, res: Response) => {
  const q = (req as Request & { validatedQuery?: Record<string, unknown> }).validatedQuery || {};
  const result = await enquiryService.listEnquiries({
    page: Number(q.page) || 1,
    limit: Number(q.limit) || 20,
    search: typeof q.search === 'string' ? q.search : undefined,
    serviceType: typeof q.serviceType === 'string' ? q.serviceType : undefined,
    status: q.status as EnquiryStatus | undefined,
  });
  return sendSuccess(res, result);
};

export const getEnquiryHandler = async (req: Request, res: Response) => {
  const enquiry = await enquiryService.getEnquiryById(String(req.params.id));
  return sendSuccess(res, enquiry);
};

export const updateEnquiryHandler = async (req: Request, res: Response) => {
  const updated = await enquiryService.updateEnquiry(String(req.params.id), req.body);
  return sendSuccess(res, updated, 200, 'Enquiry updated.');
};

export const deleteEnquiryHandler = async (req: Request, res: Response) => {
  const deleted = await enquiryService.deleteEnquiry(String(req.params.id));
  return sendSuccess(res, deleted, 200, 'Enquiry deleted.');
};
