import { EnquiryStatus } from '@prisma/client';
import { getPrisma } from '../config/prisma.js';

export async function getDashboardStats() {
  const prisma = getPrisma();

  const [
    totalGalleryImages,
    totalEnquiries,
    newEnquiries,
    contactedEnquiries,
    confirmedEnquiries,
    completedEnquiries,
    cancelledEnquiries,
    totalWeddingProjects,
    totalWeddingTemplates,
  ] = await Promise.all([
    prisma.galleryItem.count(),
    prisma.enquiry.count(),
    prisma.enquiry.count({ where: { status: EnquiryStatus.NEW } }),
    prisma.enquiry.count({ where: { status: EnquiryStatus.CONTACTED } }),
    prisma.enquiry.count({ where: { status: EnquiryStatus.CONFIRMED } }),
    prisma.enquiry.count({ where: { status: EnquiryStatus.COMPLETED } }),
    prisma.enquiry.count({ where: { status: EnquiryStatus.CANCELLED } }),
    prisma.weddingProject.count(),
    prisma.weddingTemplate.count(),
  ]);

  return {
    totalGalleryImages,
    totalEnquiries,
    newEnquiries,
    contactedEnquiries,
    confirmedEnquiries,
    completedEnquiries,
    cancelledEnquiries,
    totalWeddingProjects,
    totalWeddingTemplates,
  };
}

export async function getRecentEnquiries(limit = 5) {
  const prisma = getPrisma();
  return prisma.enquiry.findMany({
    orderBy: { createdAt: 'desc' },
    take: limit,
  });
}

export async function getRecentGallery(limit = 6) {
  const prisma = getPrisma();
  return prisma.galleryItem.findMany({
    orderBy: { createdAt: 'desc' },
    take: limit,
  });
}
