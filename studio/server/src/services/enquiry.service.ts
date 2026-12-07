import { EnquiryStatus, Prisma } from '@prisma/client';
import { getPrisma } from '../config/prisma.js';
import { AppError } from '../utils/AppError.js';

export interface CreateEnquiryInput {
  customerName: string;
  email: string;
  phone: string;
  serviceType: string;
  eventDate?: string | null;
  eventLocation?: string | null;
  message?: string | null;
}

export interface ListEnquiriesParams {
  page: number;
  limit: number;
  search?: string;
  serviceType?: string;
  status?: EnquiryStatus;
}

export interface UpdateEnquiryInput {
  status?: EnquiryStatus;
  eventDate?: string | null;
  eventLocation?: string | null;
  message?: string | null;
}

function parseOptionalDate(value?: string | null): Date | null | undefined {
  if (value === undefined) return undefined;
  if (value === null || value === '') return null;
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) {
    throw new AppError(400, 'INVALID_DATE', 'Invalid eventDate format.');
  }
  return parsed;
}

export async function createEnquiry(input: CreateEnquiryInput) {
  const prisma = getPrisma();
  const parsedDate = parseOptionalDate(input.eventDate);

  return prisma.enquiry.create({
    data: {
      customerName: input.customerName.trim(),
      email: input.email.trim().toLowerCase(),
      phone: input.phone.trim(),
      serviceType: input.serviceType.trim(),
      eventDate: parsedDate ?? null,
      eventLocation: input.eventLocation?.trim() || null,
      message: input.message?.trim() || null,
      status: EnquiryStatus.NEW,
    },
  });
}

export async function listEnquiries(params: ListEnquiriesParams) {
  const prisma = getPrisma();
  const { page, limit, search, serviceType, status } = params;

  const where: Prisma.EnquiryWhereInput = {};
  if (status) {
    where.status = status;
  }
  if (serviceType && serviceType !== 'All') {
    where.serviceType = { equals: serviceType, mode: 'insensitive' };
  }
  if (search && search.trim()) {
    const q = search.trim();
    where.OR = [
      { customerName: { contains: q, mode: 'insensitive' } },
      { email: { contains: q, mode: 'insensitive' } },
      { phone: { contains: q, mode: 'insensitive' } },
      { eventLocation: { contains: q, mode: 'insensitive' } },
      { serviceType: { contains: q, mode: 'insensitive' } },
    ];
  }

  const skip = (page - 1) * limit;
  const [items, total] = await Promise.all([
    prisma.enquiry.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      skip,
      take: limit,
    }),
    prisma.enquiry.count({ where }),
  ]);

  return {
    items,
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.max(1, Math.ceil(total / limit)),
    },
  };
}

export async function getEnquiryById(id: string) {
  const prisma = getPrisma();
  const item = await prisma.enquiry.findUnique({ where: { id } });
  if (!item) {
    throw new AppError(404, 'ENQUIRY_NOT_FOUND', 'Enquiry not found.');
  }
  return item;
}

export async function updateEnquiry(id: string, input: UpdateEnquiryInput) {
  const prisma = getPrisma();
  const existing = await prisma.enquiry.findUnique({ where: { id } });
  if (!existing) {
    throw new AppError(404, 'ENQUIRY_NOT_FOUND', 'Enquiry not found.');
  }

  const parsedDate = parseOptionalDate(input.eventDate);

  return prisma.enquiry.update({
    where: { id },
    data: {
      ...(input.status !== undefined ? { status: input.status } : {}),
      ...(parsedDate !== undefined ? { eventDate: parsedDate } : {}),
      ...(input.eventLocation !== undefined
        ? { eventLocation: input.eventLocation?.trim() || null }
        : {}),
      ...(input.message !== undefined ? { message: input.message?.trim() || null } : {}),
    },
  });
}

export async function deleteEnquiry(id: string) {
  const prisma = getPrisma();
  const existing = await prisma.enquiry.findUnique({ where: { id } });
  if (!existing) {
    throw new AppError(404, 'ENQUIRY_NOT_FOUND', 'Enquiry not found.');
  }
  await prisma.enquiry.delete({ where: { id } });
  return { id };
}
