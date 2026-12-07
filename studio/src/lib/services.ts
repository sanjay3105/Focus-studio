/**
 * Services for Cloudinary Image Upload and Google Sheets Data Sync
 */

const CLOUDINARY_CLOUD_NAME = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME;
const CLOUDINARY_UPLOAD_PRESET = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET;
const GOOGLE_SHEET_API = import.meta.env.VITE_GOOGLE_SHEET_API;

export const isCloudinaryConfigured = Boolean(CLOUDINARY_CLOUD_NAME && CLOUDINARY_UPLOAD_PRESET);
export const isSheetsConfigured = Boolean(GOOGLE_SHEET_API);

export interface GallerySheetRecord {
  title: string;
  category: string;
  url: string;
}

export const uploadToCloudinary = async (file: File): Promise<string> => {
  if (!isCloudinaryConfigured) {
    throw new Error('Cloudinary is not configured. Add VITE_CLOUDINARY_CLOUD_NAME and VITE_CLOUDINARY_UPLOAD_PRESET.');
  }

  const uploadUrl = `https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/image/upload`;
  const formData = new FormData();
  formData.append('file', file);
  formData.append('upload_preset', CLOUDINARY_UPLOAD_PRESET);

  try {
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
    return data.secure_url as string;
  } catch (error) {
    console.error('Error uploading to Cloudinary:', error);
    throw error;
  }
};

export const syncWithGoogleSheets = async (imageData: GallerySheetRecord) => {
  if (!isSheetsConfigured) {
    throw new Error('Google Sheets API is not configured. Add VITE_GOOGLE_SHEET_API.');
  }

  try {
    const response = await fetch(GOOGLE_SHEET_API, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(imageData),
    });

    if (!response.ok) throw new Error('Google Sheets sync failed');

    return await response.json();
  } catch (error) {
    console.error('Error syncing with Google Sheets:', error);
    throw error;
  }
};

export const deleteSheetItem = async (url: string) => {
  if (!isSheetsConfigured) {
    throw new Error('Google Sheets API is not configured.');
  }

  try {
    const response = await fetch(`${GOOGLE_SHEET_API}/url/${encodeURIComponent(url)}`, {
      method: 'DELETE',
    });
    if (!response.ok) throw new Error('Failed to delete item');
    return await response.json();
  } catch (error) {
    console.error('Error deleting from sheets:', error);
    throw error;
  }
};

export const updateSheetItem = async (
  oldUrl: string,
  newData: { title?: string; category?: string; url?: string }
) => {
  if (!isSheetsConfigured) {
    throw new Error('Google Sheets API is not configured.');
  }

  try {
    const response = await fetch(`${GOOGLE_SHEET_API}/url/${encodeURIComponent(oldUrl)}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ data: [newData] }),
    });
    if (!response.ok) throw new Error('Failed to update item');
    return await response.json();
  } catch (error) {
    console.error('Error updating sheets:', error);
    throw error;
  }
};

export const fetchGalleryFromSheets = async (): Promise<GallerySheetRecord[]> => {
  if (!isSheetsConfigured) {
    return [];
  }

  try {
    const response = await fetch(GOOGLE_SHEET_API);
    if (!response.ok) throw new Error('Failed to fetch gallery data');
    const data = await response.json();
    return Array.isArray(data) ? data : [];
  } catch (error) {
    console.error('Error fetching gallery:', error);
    return [];
  }
};
