import { GallerySource, Prisma } from '@prisma/client';
import { getPrisma } from '../config/prisma.js';
import { deleteCloudinaryAsset } from '../config/cloudinary.js';
import { AppError } from '../utils/AppError.js';

export interface CreateGalleryInput {
  title: string;
  description?: string | null;
  imageUrl: string;
  cloudinaryPublicId?: string | null;
  category: string;
  source?: GallerySource;
  isFeatured?: boolean;
  displayOrder?: number;
}

export interface UpdateGalleryInput {
  title?: string;
  description?: string | null;
  imageUrl?: string;
  cloudinaryPublicId?: string | null;
  category?: string;
  isFeatured?: boolean;
  displayOrder?: number;
}

export interface ListGalleryParams {
  page: number;
  limit: number;
  search?: string;
  category?: string;
  source?: GallerySource;
  featured?: boolean;
}

export async function listGalleryItems(params: ListGalleryParams) {
  const prisma = getPrisma();
  const { page, limit, search, category, source, featured } = params;

  const where: Prisma.GalleryItemWhereInput = {};
  if (category && category !== 'All') {
    where.category = { equals: category, mode: 'insensitive' };
  }
  if (source) {
    where.source = source;
  }
  if (featured !== undefined) {
    where.isFeatured = featured;
  }
  if (search && search.trim()) {
    const q = search.trim();
    where.OR = [
      { title: { contains: q, mode: 'insensitive' } },
      { description: { contains: q, mode: 'insensitive' } },
      { category: { contains: q, mode: 'insensitive' } },
    ];
  }

  const skip = (page - 1) * limit;
  const [items, total] = await Promise.all([
    prisma.galleryItem.findMany({
      where,
      orderBy: [{ displayOrder: 'asc' }, { createdAt: 'desc' }],
      skip,
      take: limit,
    }),
    prisma.galleryItem.count({ where }),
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

export async function getGalleryItemById(id: string) {
  const prisma = getPrisma();
  const item = await prisma.galleryItem.findUnique({ where: { id } });
  if (!item) {
    throw new AppError(404, 'GALLERY_ITEM_NOT_FOUND', 'Gallery item not found.');
  }
  return item;
}

export async function createGalleryItem(input: CreateGalleryInput) {
  const prisma = getPrisma();

  const existing = await prisma.galleryItem.findUnique({
    where: { imageUrl: input.imageUrl.trim() },
  });
  if (existing) {
    throw new AppError(409, 'DUPLICATE_GALLERY_ITEM', 'This image URL already exists in the gallery.');
  }

  return prisma.galleryItem.create({
    data: {
      title: input.title.trim(),
      description: input.description?.trim() || null,
      imageUrl: input.imageUrl.trim(),
      cloudinaryPublicId: input.cloudinaryPublicId?.trim() || null,
      category: input.category.trim(),
      source: input.source ?? GallerySource.CLOUDINARY,
      isFeatured: input.isFeatured ?? false,
      displayOrder: input.displayOrder ?? 0,
    },
  });
}

export async function importGalleryItemsSafe(items: CreateGalleryInput[]) {
  const prisma = getPrisma();
  let imported = 0;
  let skipped = 0;

  for (const item of items) {
    const cleanUrl = item.imageUrl.trim();
    if (!cleanUrl) {
      skipped += 1;
      continue;
    }

    const exists = await prisma.galleryItem.findUnique({
      where: { imageUrl: cleanUrl },
      select: { id: true },
    });

    if (exists) {
      skipped += 1;
      continue;
    }

    await prisma.galleryItem.create({
      data: {
        title: item.title.trim() || 'Studio Photo',
        description: item.description?.trim() || null,
        imageUrl: cleanUrl,
        cloudinaryPublicId: item.cloudinaryPublicId?.trim() || null,
        category: item.category.trim() || 'Wedding',
        source: item.source ?? GallerySource.GOOGLE_SHEETS,
        isFeatured: item.isFeatured ?? false,
        displayOrder: item.displayOrder ?? 0,
      },
    });
    imported += 1;
  }

  return { imported, skipped };
}

export async function updateGalleryItem(id: string, input: UpdateGalleryInput) {
  const prisma = getPrisma();
  const existing = await prisma.galleryItem.findUnique({ where: { id } });
  if (!existing) {
    throw new AppError(404, 'GALLERY_ITEM_NOT_FOUND', 'Gallery item not found.');
  }

  if (input.imageUrl && input.imageUrl.trim() !== existing.imageUrl) {
    const conflict = await prisma.galleryItem.findUnique({
      where: { imageUrl: input.imageUrl.trim() },
      select: { id: true },
    });
    if (conflict) {
      throw new AppError(409, 'DUPLICATE_GALLERY_ITEM', 'Another gallery item already uses this image URL.');
    }
  }

  return prisma.galleryItem.update({
    where: { id },
    data: {
      ...(input.title !== undefined ? { title: input.title.trim() } : {}),
      ...(input.description !== undefined
        ? { description: input.description?.trim() || null }
        : {}),
      ...(input.imageUrl !== undefined ? { imageUrl: input.imageUrl.trim() } : {}),
      ...(input.cloudinaryPublicId !== undefined
        ? { cloudinaryPublicId: input.cloudinaryPublicId?.trim() || null }
        : {}),
      ...(input.category !== undefined ? { category: input.category.trim() } : {}),
      ...(input.isFeatured !== undefined ? { isFeatured: input.isFeatured } : {}),
      ...(input.displayOrder !== undefined ? { displayOrder: input.displayOrder } : {}),
    },
  });
}

export async function deleteGalleryItem(id: string) {
  const prisma = getPrisma();
  const existing = await prisma.galleryItem.findUnique({ where: { id } });
  if (!existing) {
    throw new AppError(404, 'GALLERY_ITEM_NOT_FOUND', 'Gallery item not found.');
  }

  await prisma.galleryItem.delete({ where: { id } });

  const cloudinaryResult = await deleteCloudinaryAsset(existing.cloudinaryPublicId);

  return {
    id,
    cloudinaryDeleted: cloudinaryResult.deleted,
    ...(cloudinaryResult.warning ? { warning: cloudinaryResult.warning } : {}),
  };
}
