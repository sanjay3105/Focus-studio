import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { AlertCircle, CheckCircle2, Cloud, Database, Link as LinkIcon, Upload, X } from 'lucide-react';
import { toast } from 'sonner';
import AdminLayout from './AdminLayout';
import { createGalleryItem } from '../../../lib/api/gallery';
import { isCloudinaryConfigured, uploadToCloudinary } from '../../../lib/services';
import { SERVICES_LIST } from '../../../lib/studioData';

interface UploadImageProps {
  darkMode?: boolean;
  toggleDarkMode?: () => void;
}

export default function UploadImage({ darkMode, toggleDarkMode }: UploadImageProps) {
  const navigate = useNavigate();
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<string>('Wedding');
  const [isFeatured, setIsFeatured] = useState(false);
  const [isUploading, setIsUploading] = useState(false);

  useEffect(() => {
    if (!file) {
      setPreviewUrl(null);
      return;
    }
    const objectUrl = URL.createObjectURL(file);
    setPreviewUrl(objectUrl);
    return () => URL.revokeObjectURL(objectUrl);
  }, [file]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0];
    if (!selected) return;

    if (!selected.type.startsWith('image/')) {
      toast.error('Please select a valid image file (JPG, PNG, WEBP, AVIF).');
      return;
    }
    setFile(selected);
  };

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file || !title.trim()) {
      toast.error('Please provide both a photo and a title.');
      return;
    }
    if (!isCloudinaryConfigured) {
      toast.error('Cloudinary environment variables must be configured before uploading.');
      return;
    }

    setIsUploading(true);
    try {
      const { secureUrl, publicId } = await uploadToCloudinary(file);
      await createGalleryItem({
        title: title.trim(),
        description: description.trim() || null,
        imageUrl: secureUrl,
        cloudinaryPublicId: publicId || null,
        category,
        source: 'CLOUDINARY',
        isFeatured,
      });

      toast.success('Photo uploaded to Cloudinary and saved to PostgreSQL!');
      setFile(null);
      setTitle('');
      setDescription('');
      setIsFeatured(false);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Upload failed.');
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <AdminLayout darkMode={darkMode} toggleDarkMode={toggleDarkMode}>
      <header className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#B98235] mb-2">
            Cloudinary + PostgreSQL
          </p>
          <h1 className="text-3xl font-bold text-[#241D1A] dark:text-white font-serif">
            Upload Studio Photos
          </h1>
          <p className="text-sm text-[#77716D] dark:text-[#D8CEC4] mt-1">
            Upload high-resolution photographs to Cloudinary and persist metadata in PostgreSQL.
          </p>
        </div>

        <button
          type="button"
          onClick={() => navigate('/gallery-manager')}
          className="px-4 py-2.5 rounded-xl bg-white dark:bg-[#241D1A] border border-[#E9E1D8] dark:border-[#3A302B] text-xs font-semibold text-[#241D1A] dark:text-white hover:border-[#B98235] cursor-pointer self-start sm:self-auto"
        >
          View Gallery Manager →
        </button>
      </header>

      {!isCloudinaryConfigured && (
        <div className="mb-6 max-w-4xl p-4 rounded-2xl bg-[#F0E7DA] dark:bg-[#322925] border border-[#E8CFA8] dark:border-[#B98235]/40 text-xs text-[#241D1A] dark:text-[#E8CFA8] flex items-start gap-3">
          <AlertCircle size={18} className="text-[#B98235] shrink-0 mt-0.5" />
          <span>
            Configure <code className="font-mono">VITE_CLOUDINARY_CLOUD_NAME</code> and{' '}
            <code className="font-mono">VITE_CLOUDINARY_UPLOAD_PRESET</code> to enable image uploads.
          </span>
        </div>
      )}

      <form
        onSubmit={handleUpload}
        className="max-w-4xl bg-white dark:bg-[#241D1A] rounded-3xl p-6 sm:p-8 md:p-10 shadow-xs border border-[#E9E1D8] dark:border-[#3A302B]"
      >
        <div
          className={`border-2 border-dashed ${
            file
              ? 'border-[#B98235] bg-[#F0E7DA]/40 dark:bg-[#322925]/40'
              : 'border-[#E9E1D8] dark:border-[#3A302B]'
          } rounded-2xl p-8 md:p-10 text-center hover:border-[#B98235] transition-colors group relative`}
        >
          <input
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="absolute inset-0 opacity-0 cursor-pointer"
          />
          {file && previewUrl ? (
            <div className="flex flex-col items-center relative z-10 pointer-events-none">
              <div className="w-44 h-32 rounded-xl overflow-hidden mb-4 border border-[#E8CFA8] shadow-sm">
                <img src={previewUrl} alt="Selected preview" className="w-full h-full object-cover" />
              </div>
              <div className="flex items-center gap-2 text-[#B98235] font-semibold text-sm mb-1">
                <CheckCircle2 size={18} />
                <span>{file.name}</span>
              </div>
              <p className="text-xs text-[#77716D] dark:text-[#D8CEC4]">
                {(file.size / 1024 / 1024).toFixed(2)} MB · Click area to replace
              </p>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setFile(null);
                }}
                className="pointer-events-auto mt-3 inline-flex items-center gap-1 text-xs text-[#77716D] hover:text-red-600"
              >
                <X size={14} /> Clear file
              </button>
            </div>
          ) : (
            <div className="flex flex-col items-center">
              <div className="inline-flex p-5 bg-[#F8F5F0] dark:bg-[#1A1512] rounded-full mb-4 border border-[#E9E1D8] dark:border-[#3A302B] group-hover:border-[#B98235] transition-colors">
                <Upload className="text-[#B98235]" size={32} />
              </div>
              <h3 className="text-lg font-serif font-bold text-[#241D1A] dark:text-white mb-1">
                Drag &amp; Drop a Photograph
              </h3>
              <p className="text-xs text-[#77716D] dark:text-[#D8CEC4] mb-5">
                Supports JPG, PNG, AVIF, and WebP
              </p>
              <span className="px-6 py-2.5 bg-[#241D1A] dark:bg-[#E8CFA8] dark:text-[#241D1A] text-white rounded-full text-xs font-semibold">
                Browse Files
              </span>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#77716D] dark:text-[#D8CEC4] mb-1.5">
                Photo Title *
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full bg-[#F8F5F0] dark:bg-[#1A1512] border border-[#E9E1D8] dark:border-[#3A302B] rounded-xl px-4 py-3 text-sm text-[#241D1A] dark:text-white focus:border-[#B98235] focus:outline-none"
                placeholder="e.g. Royal Courtyard Bridal Portrait"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#77716D] dark:text-[#D8CEC4] mb-1.5">
                Description
              </label>
              <input
                type="text"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full bg-[#F8F5F0] dark:bg-[#1A1512] border border-[#E9E1D8] dark:border-[#3A302B] rounded-xl px-4 py-3 text-sm text-[#241D1A] dark:text-white focus:border-[#B98235] focus:outline-none"
                placeholder="Optional caption or location note"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#77716D] dark:text-[#D8CEC4] mb-1.5">
                Service Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full bg-[#F8F5F0] dark:bg-[#1A1512] border border-[#E9E1D8] dark:border-[#3A302B] rounded-xl px-4 py-3 text-sm text-[#241D1A] dark:text-white focus:border-[#B98235] focus:outline-none"
              >
                {SERVICES_LIST.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <label className="flex items-center gap-2.5 text-sm text-[#241D1A] dark:text-white cursor-pointer pt-1">
              <input
                type="checkbox"
                checked={isFeatured}
                onChange={(e) => setIsFeatured(e.target.checked)}
                className="accent-[#B98235] w-4 h-4"
              />
              <span>Mark as featured portfolio photograph</span>
            </label>
          </div>

          <div className="bg-[#F8F5F0] dark:bg-[#1A1512] rounded-2xl p-6 border border-[#E9E1D8] dark:border-[#3A302B] flex flex-col justify-between">
            <div>
              <h4 className="font-serif font-bold text-[#241D1A] dark:text-white mb-4 flex items-center gap-2">
                <Database className="text-[#B98235]" size={18} />
                Upload Pipeline
              </h4>
              <ul className="space-y-3 text-xs text-[#77716D] dark:text-[#D8CEC4]">
                <li className="flex items-center gap-2.5">
                  <Cloud size={15} className="text-[#B98235]" />
                  <span>Uploads file to Cloudinary CDN and receives public ID</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <LinkIcon size={15} className="text-[#B98235]" />
                  <span>Saves metadata securely to Supabase PostgreSQL via Prisma</span>
                </li>
              </ul>
            </div>

            <button
              type="submit"
              disabled={isUploading}
              className="w-full mt-6 py-3.5 bg-[#B98235] hover:bg-[#98672A] disabled:opacity-60 text-white rounded-xl font-semibold text-sm shadow-sm transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              {isUploading ? (
                <>
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                    className="w-4 h-4 border-2 border-white border-t-transparent rounded-full"
                  />
                  Uploading &amp; Saving...
                </>
              ) : (
                'Upload & Save to Gallery'
              )}
            </button>
          </div>
        </div>
      </form>
    </AdminLayout>
  );
}
