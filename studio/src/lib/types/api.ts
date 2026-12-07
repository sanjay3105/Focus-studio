export type EnquiryStatus =
  | 'NEW'
  | 'CONTACTED'
  | 'CONFIRMED'
  | 'COMPLETED'
  | 'CANCELLED';

export type GallerySource = 'CLOUDINARY' | 'GOOGLE_SHEETS' | 'LOCAL';

export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface EnquiryRecord {
  id: string;
  customerName: string;
  email: string;
  phone: string;
  serviceType: string;
  eventDate: string | null;
  eventLocation: string | null;
  message: string | null;
  status: EnquiryStatus;
  createdAt: string;
  updatedAt: string;
}

export interface CreateEnquiryPayload {
  customerName: string;
  email: string;
  phone: string;
  serviceType: string;
  eventDate?: string | null;
  eventLocation?: string | null;
  message?: string | null;
}

export interface UpdateEnquiryPayload {
  status?: EnquiryStatus;
  eventDate?: string | null;
  eventLocation?: string | null;
  message?: string | null;
}

export interface GalleryRecord {
  id: string;
  title: string;
  description: string | null;
  imageUrl: string;
  cloudinaryPublicId: string | null;
  category: string;
  source: GallerySource;
  isFeatured: boolean;
  displayOrder: number;
  createdAt: string;
  updatedAt: string;
}

export interface CreateGalleryPayload {
  title: string;
  description?: string | null;
  imageUrl: string;
  cloudinaryPublicId?: string | null;
  category: string;
  source?: GallerySource;
  isFeatured?: boolean;
  displayOrder?: number;
}

export interface UpdateGalleryPayload {
  title?: string;
  description?: string | null;
  imageUrl?: string;
  cloudinaryPublicId?: string | null;
  category?: string;
  isFeatured?: boolean;
  displayOrder?: number;
}

export interface DeleteGalleryResult {
  id: string;
  cloudinaryDeleted: boolean;
  warning?: string;
}

export interface DashboardStats {
  totalGalleryImages: number;
  totalEnquiries: number;
  newEnquiries: number;
  contactedEnquiries: number;
  confirmedEnquiries: number;
  completedEnquiries: number;
  cancelledEnquiries: number;
  totalWeddingProjects: number;
  totalWeddingTemplates: number;
}

export interface ApiHealthStatus {
  status: 'ok' | 'degraded';
  services: {
    database: boolean;
    databaseMessage: string;
    firebaseAdmin: boolean;
    cloudinaryAdmin: boolean;
  };
}
