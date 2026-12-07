import { toast } from 'sonner';
import {
  deleteSheetItem,
  syncWithGoogleSheets,
  updateSheetItem,
  uploadToCloudinary,
} from '../../../lib/services';
import type { GalleryImageItem } from '../../../lib/studioData';

function pickImageFile(): Promise<File | null> {
  return new Promise((resolve) => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    input.onchange = () => {
      resolve(input.files?.[0] ?? null);
    };
    input.click();
  });
}

export async function addGalleryImageFlow(
  category: string,
  onAdded: (item: GalleryImageItem) => void
) {
  const file = await pickImageFile();
  if (!file) return;

  const title = window.prompt('Enter photo title:', `${category} Photo`)?.trim();
  if (!title) return;

  const toastId = toast.loading('Uploading image to Cloudinary...');
  try {
    const url = await uploadToCloudinary(file);
    await syncWithGoogleSheets({ title, category, url });
    onAdded({ url, alt: title, title, category, source: 'cloud' });
    toast.success('Uploaded and synced successfully', { id: toastId });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Upload failed';
    toast.error(message, { id: toastId });
  }
}

export async function replaceGalleryImageFlow(
  oldUrl: string,
  onReplaced: (oldUrl: string, newUrl: string) => void
) {
  const file = await pickImageFile();
  if (!file) return;

  const toastId = toast.loading('Replacing image...');
  try {
    const newUrl = await uploadToCloudinary(file);
    await updateSheetItem(oldUrl, { url: newUrl });
    onReplaced(oldUrl, newUrl);
    toast.success('Image replaced successfully', { id: toastId });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to replace image';
    toast.error(message, { id: toastId });
  }
}

export async function deleteGalleryImageFlow(
  url: string,
  onDeleted: (url: string) => void
) {
  if (!window.confirm('Are you sure you want to delete this photo?')) return;

  const toastId = toast.loading('Deleting photo...');
  try {
    await deleteSheetItem(url);
    onDeleted(url);
    toast.success('Photo deleted', { id: toastId });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to delete photo';
    toast.error(message, { id: toastId });
  }
}

export async function updateGalleryTitleFlow(
  url: string,
  newTitle: string,
  onUpdated: (url: string, title: string) => void
) {
  const trimmed = newTitle.trim();
  if (!trimmed) return;

  const toastId = toast.loading('Updating photo title...');
  try {
    await updateSheetItem(url, { title: trimmed });
    onUpdated(url, trimmed);
    toast.success('Title updated', { id: toastId });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to update title';
    toast.error(message, { id: toastId });
  }
}
