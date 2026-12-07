import { apiRequest } from './client';
import type {
  CreateEnquiryPayload,
  EnquiryRecord,
  EnquiryStatus,
  PaginationMeta,
  UpdateEnquiryPayload,
} from '../types/api';

export interface EnquiryListResponse {
  items: EnquiryRecord[];
  pagination: PaginationMeta;
}

export interface FetchEnquiriesParams {
  page?: number;
  limit?: number;
  search?: string;
  serviceType?: string;
  status?: EnquiryStatus | 'ALL';
}

export function createEnquiry(payload: CreateEnquiryPayload): Promise<EnquiryRecord> {
  return apiRequest<EnquiryRecord>('/api/enquiries', {
    method: 'POST',
    body: payload,
  });
}

export function fetchEnquiries(params: FetchEnquiriesParams = {}): Promise<EnquiryListResponse> {
  return apiRequest<EnquiryListResponse>('/api/enquiries', {
    requireAuth: true,
    query: {
      page: params.page ?? 1,
      limit: params.limit ?? 20,
      search: params.search,
      serviceType: params.serviceType && params.serviceType !== 'All' ? params.serviceType : undefined,
      status: params.status && params.status !== 'ALL' ? params.status : undefined,
    },
  });
}

export function fetchEnquiryById(id: string): Promise<EnquiryRecord> {
  return apiRequest<EnquiryRecord>(`/api/enquiries/${encodeURIComponent(id)}`, {
    requireAuth: true,
  });
}

export function updateEnquiry(id: string, payload: UpdateEnquiryPayload): Promise<EnquiryRecord> {
  return apiRequest<EnquiryRecord>(`/api/enquiries/${encodeURIComponent(id)}`, {
    method: 'PATCH',
    body: payload,
    requireAuth: true,
  });
}

export function deleteEnquiry(id: string): Promise<{ id: string }> {
  return apiRequest<{ id: string }>(`/api/enquiries/${encodeURIComponent(id)}`, {
    method: 'DELETE',
    requireAuth: true,
  });
}
