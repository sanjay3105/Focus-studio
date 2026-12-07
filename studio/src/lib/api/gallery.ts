import { apiRequest } from './client';
import type {
  CreateGalleryPayload,
  DeleteGalleryResult,
  GalleryRecord,
  GallerySource,
  PaginationMeta,
  UpdateGalleryPayload,
} from '../types/api';

export interface GalleryListResponse {
  items: GalleryRecord[];
  pagination: PaginationMeta;
}

export interface FetchGalleryParams {
  page?: number;
  limit?: number;
  search?: string;
  category?: string;
  source?: GallerySource;
  featured?: boolean;
}

export function fetchGallery(params: FetchGalleryParams = {}): Promise<GalleryListResponse> {
  return apiRequest<GalleryListResponse>('/api/gallery', {
    query: {
      page: params.page ?? 1,
      limit: params.limit ?? 100,
      search: params.search,
      category: params.category && params.category !== 'All' ? params.category : undefined,
      source: params.source,
      featured: params.featured,
    },
  });
}

export function createGalleryItem(payload: CreateGalleryPayload): Promise<GalleryRecord> {
  return apiRequest<GalleryRecord>('/api/gallery', {
    method: 'POST',
    body: payload,
    requireAuth: true,
  });
}

export function importGalleryItems(
  items: CreateGalleryPayload[]
): Promise<{ imported: number; skipped: number }> {
  return apiRequest<{ imported: number; skipped: number }>('/api/gallery/import', {
    method: 'POST',
    body: { items },
    requireAuth: true,
  });
}

export function updateGalleryItem(
  id: string,
  payload: UpdateGalleryPayload
): Promise<GalleryRecord> {
  return apiRequest<GalleryRecord>(`/api/gallery/${encodeURIComponent(id)}`, {
    method: 'PATCH',
    body: payload,
    requireAuth: true,
  });
}

export function deleteGalleryItem(id: string): Promise<DeleteGalleryResult> {
  return apiRequest<DeleteGalleryResult>(`/api/gallery/${encodeURIComponent(id)}`, {
    method: 'DELETE',
    requireAuth: true,
  });
}
