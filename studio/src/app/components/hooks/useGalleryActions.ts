import { toast } from 'sonner';
import { uploadToCloudinary } from '../../../lib/services';
import {
  createGalleryItem,
  deleteGalleryItem,
  updateGalleryItem,
} from '../../../lib/api/gallery';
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

  const toastId = toast.loading('Uploading photo to Cloudinary...');
  try {
    const { secureUrl, publicId } = await uploadToCloudinary(file);
    const saved = await createGalleryItem({
      title,
      category: category === 'All' ? 'Wedding' : category,
      imageUrl: secureUrl,
      cloudinaryPublicId: publicId || null,
      source: 'CLOUDINARY',
    });

    onAdded({
      id: saved.id,
      url: saved.imageUrl,
      alt: saved.title,
      title: saved.title,
      description: saved.description,
      category: saved.category,
      cloudinaryPublicId: saved.cloudinaryPublicId,
      isFeatured: saved.isFeatured,
      source: 'cloud',
    });
    toast.success('Uploaded and saved to database!', { id: toastId });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Upload failed';
    toast.error(message, { id: toastId });
  }
}

export async function replaceGalleryImageFlow(
  item: GalleryImageItem,
  onReplaced: (oldUrl: string, updated: GalleryImageItem) => void
) {
  if (!item.id) {
    toast.info('Built-in showcase photos cannot be replaced directly. Upload a new photo instead.');
    return;
  }

  const file = await pickImageFile();
  if (!file) return;

  const toastId = toast.loading('Replacing image...');
  try {
    const { secureUrl, publicId } = await uploadToCloudinary(file);
    const updated = await updateGalleryItem(item.id, {
      imageUrl: secureUrl,
      cloudinaryPublicId: publicId || null,
    });
    onReplaced(item.url, {
      ...item,
      url: updated.imageUrl,
      cloudinaryPublicId: updated.cloudinaryPublicId,
    });
    toast.success('Image replaced in database', { id: toastId });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to replace image';
    toast.error(message, { id: toastId });
  }
}

export async function deleteGalleryImageFlow(
  item: GalleryImageItem,
  onDeleted: (url: string) => void
) {
  if (!item.id) {
    toast.info('Built-in showcase photos are read-only.');
    return;
  }

  if (!window.confirm(`Delete "${item.title || item.alt}" from gallery?`)) return;

  const toastId = toast.loading('Deleting photo...');
  try {
    const res = await deleteGalleryItem(item.id);
    onDeleted(item.url);
    if (res.warning) {
      toast.warning(`Deleted from database (${res.warning})`, { id: toastId });
    } else {
      toast.success('Photo deleted from database and Cloudinary', { id: toastId });
    }
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to delete photo';
    toast.error(message, { id: toastId });
  }
}

export async function updateGalleryTitleFlow(
  item: GalleryImageItem,
  newTitle: string,
  onUpdated: (url: string, title: string) => void
) {
  const trimmed = newTitle.trim();
  if (!trimmed) return;

  if (!item.id) {
    toast.info('Built-in showcase photos cannot be edited.');
    return;
  }

  const toastId = toast.loading('Updating photo title...');
  try {
    const updated = await updateGalleryItem(item.id, { title: trimmed });
    onUpdated(item.url, updated.title);
    toast.success('Title updated', { id: toastId });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to update title';
    toast.error(message, { id: toastId });
  }
}
