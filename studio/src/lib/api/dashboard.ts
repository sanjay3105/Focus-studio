import { API_BASE_URL, apiRequest } from './client';
import type { ApiHealthStatus, DashboardStats, EnquiryRecord, GalleryRecord } from '../types/api';

export function fetchDashboardStats(): Promise<DashboardStats> {
  return apiRequest<DashboardStats>('/api/dashboard/stats', { requireAuth: true });
}

export function fetchRecentEnquiries(limit = 5): Promise<EnquiryRecord[]> {
  return apiRequest<EnquiryRecord[]>('/api/dashboard/recent-enquiries', {
    requireAuth: true,
    query: { limit },
  });
}

export function fetchRecentGallery(limit = 6): Promise<GalleryRecord[]> {
  return apiRequest<GalleryRecord[]>('/api/dashboard/recent-gallery', {
    requireAuth: true,
    query: { limit },
  });
}

export async function fetchApiHealth(): Promise<ApiHealthStatus | null> {
  try {
    const res = await fetch(`${API_BASE_URL}/api/health`);
    const json = await res.json();
    if (json && typeof json.status === 'string' && json.services) {
      return { status: json.status, services: json.services };
    }
    return null;
  } catch {
    return null;
  }
}
