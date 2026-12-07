/**
 * Media Upload (Cloudinary) and Legacy Google Sheets Compatibility Helpers
 */

const CLOUDINARY_CLOUD_NAME = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME;
const CLOUDINARY_UPLOAD_PRESET = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET;
const GOOGLE_SHEET_API = import.meta.env.VITE_GOOGLE_SHEET_API;

export const isCloudinaryConfigured = Boolean(CLOUDINARY_CLOUD_NAME && CLOUDINARY_UPLOAD_PRESET);
export const isSheetsConfigured = Boolean(GOOGLE_SHEET_API);

export interface CloudinaryUploadResult {
  secureUrl: string;
  publicId: string;
}

export interface LegacySheetGalleryRecord {
  title: string;
  category: string;
  url: string;
}

export const uploadToCloudinary = async (file: File): Promise<CloudinaryUploadResult> => {
  if (!isCloudinaryConfigured) {
    throw new Error(
      'Cloudinary is not configured. Add VITE_CLOUDINARY_CLOUD_NAME and VITE_CLOUDINARY_UPLOAD_PRESET.'
    );
  }

  const uploadUrl = `https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/image/upload`;
  const formData = new FormData();
  formData.append('file', file);
  formData.append('upload_preset', CLOUDINARY_UPLOAD_PRESET);

  const response = await fetch(uploadUrl, {
    method: 'POST',
    body: formData,
  });

  if (!response.ok) {
    throw new Error(`Cloudinary upload failed (${response.status})`);
  }

  const data = await response.json();
  if (!data?.secure_url) {
    throw new Error('Cloudinary response did not contain a secure_url');
  }

  return {
    secureUrl: data.secure_url as string,
    publicId: (data.public_id as string) || '',
  };
};

/**
 * Legacy read helper preserved for safe one-time migration of existing Google Sheets gallery rows
 * into PostgreSQL without deleting or discarding existing assets.
 */
export const fetchLegacyGalleryFromSheets = async (): Promise<LegacySheetGalleryRecord[]> => {
  if (!isSheetsConfigured) {
    return [];
  }

  try {
    const response = await fetch(GOOGLE_SHEET_API);
    if (!response.ok) throw new Error('Failed to fetch legacy Google Sheets gallery data');
    const data = await response.json();
    return Array.isArray(data) ? data : [];
  } catch (error) {
    console.error('Error fetching legacy gallery:', error);
    return [];
  }
};
