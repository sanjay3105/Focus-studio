import { v2 as cloudinary } from 'cloudinary';
import { env, isCloudinaryAdminConfigured } from './env.js';

if (isCloudinaryAdminConfigured) {
  cloudinary.config({
    cloud_name: env.cloudinaryCloudName,
    api_key: env.cloudinaryApiKey,
    api_secret: env.cloudinaryApiSecret,
    secure: true,
  });
}

export async function deleteCloudinaryAsset(
  publicId?: string | null
): Promise<{ deleted: boolean; warning?: string }> {
  if (!publicId) {
    return { deleted: false, warning: 'No cloudinaryPublicId stored for this item.' };
  }

  if (!isCloudinaryAdminConfigured) {
    return {
      deleted: false,
      warning:
        'Cloudinary server credentials (CLOUDINARY_API_KEY / CLOUDINARY_API_SECRET) are not configured; skipped remote asset deletion.',
    };
  }

  try {
    const result = await cloudinary.uploader.destroy(publicId, { resource_type: 'image' });
    if (result?.result === 'ok' || result?.result === 'not found') {
      return { deleted: true };
    }
    return {
      deleted: false,
      warning: `Cloudinary returned status: ${result?.result || 'unknown'}`,
    };
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Cloudinary deletion failed';
    return { deleted: false, warning: message };
  }
}
