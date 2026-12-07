import { useCallback, useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import {
  AlertCircle,
  DownloadCloud,
  Edit2,
  Image as ImageIcon,
  Plus,
  RefreshCw,
  Search,
  Star,
  Trash2,
  X,
} from 'lucide-react';
import { toast } from 'sonner';
import AdminLayout from './AdminLayout';
import {
  deleteGalleryItem,
  fetchGallery,
  importGalleryItems,
  updateGalleryItem,
} from '../../../lib/api/gallery';
import { fetchLegacyGalleryFromSheets, isSheetsConfigured } from '../../../lib/services';
import { PORTFOLIO_IMAGES, SERVICES_LIST, type GalleryImageItem } from '../../../lib/studioData';

interface GalleryManagerProps {
  darkMode?: boolean;
  toggleDarkMode?: () => void;
}

export default function GalleryManager({ darkMode, toggleDarkMode }: GalleryManagerProps) {
  const navigate = useNavigate();
  const [dbItems, setDbItems] = useState<GalleryImageItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [importing, setImporting] = useState(false);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [sourceFilter, setSourceFilter] = useState<'all' | 'cloud' | 'local'>('all');

  const [editingItem, setEditingItem] = useState<GalleryImageItem | null>(null);
  const [editTitle, setEditTitle] = useState('');
  const [editDescription, setEditDescription] = useState('');
  const [editCategory, setEditCategory] = useState('Wedding');
  const [editFeatured, setEditFeatured] = useState(false);
  const [savingEdit, setSavingEdit] = useState(false);

  const loadDbGallery = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetchGallery({ limit: 200 });
      setDbItems(
        res.items.map((d) => ({
          id: d.id,
          url: d.imageUrl,
          alt: d.title,
          title: d.title,
          description: d.description,
          category: d.category,
          cloudinaryPublicId: d.cloudinaryPublicId,
          isFeatured: d.isFeatured,
          source: 'cloud' as const,
        }))
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load gallery from database.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadDbGallery();
  }, [loadDbGallery]);

  const handleImportLegacySheets = async () => {
    setImporting(true);
    const toastId = toast.loading('Inspecting Google Sheets gallery rows...');
    try {
      const rows = await fetchLegacyGalleryFromSheets();
      if (rows.length === 0) {
        toast.info('No rows found in Google Sheets.', { id: toastId });
        return;
      }

      const payload = rows
        .filter((r) => typeof r.url === 'string' && r.url.trim().length > 0)
        .map((r) => ({
          title: (r.title || r.category || 'Studio Photo').trim(),
          category: (r.category || 'Wedding').trim(),
          imageUrl: r.url.trim(),
          source: 'GOOGLE_SHEETS' as const,
        }));

      if (payload.length === 0) {
        toast.info('No valid image URLs found in Google Sheets.', { id: toastId });
        return;
      }

      const result = await importGalleryItems(payload);
      toast.success(
        `Imported ${result.imported} item(s) safely (${result.skipped} duplicate(s) skipped).`,
        { id: toastId }
      );
      await loadDbGallery();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Migration failed', { id: toastId });
    } finally {
      setImporting(false);
    }
  };

  const allItems = useMemo(() => {
    if (sourceFilter === 'cloud') return dbItems;
    if (sourceFilter === 'local') return PORTFOLIO_IMAGES;
    const dbUrls = new Set(dbItems.map((i) => i.url));
    return [...dbItems, ...PORTFOLIO_IMAGES.filter((i) => !dbUrls.has(i.url))];
  }, [dbItems, sourceFilter]);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return allItems.filter((item) => {
      const matchesCat =
        selectedCategory === 'All' ||
        (item.category || '').toLowerCase() === selectedCategory.toLowerCase();
      const titleText = (item.title || item.alt || '').toLowerCase();
      const descText = (item.description || '').toLowerCase();
      const catText = (item.category || '').toLowerCase();
      const matchesSearch =
        !q || titleText.includes(q) || descText.includes(q) || catText.includes(q);
      return matchesCat && matchesSearch;
    });
  }, [allItems, selectedCategory, searchQuery]);

  const handleDelete = async (item: GalleryImageItem) => {
    if (!item.id) {
      toast.info('Built-in showcase photos are read-only.');
      return;
    }
    if (!window.confirm(`Delete "${item.title || item.alt}" from gallery?`)) return;

    const toastId = toast.loading('Deleting photo...');
    try {
      const res = await deleteGalleryItem(item.id);
      setDbItems((prev) => prev.filter((x) => x.id !== item.id));
      if (res.warning) {
        toast.warning(`Deleted from database (${res.warning})`, { id: toastId });
      } else {
        toast.success('Photo deleted from database and Cloudinary', { id: toastId });
      }
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to delete photo', {
        id: toastId,
      });
    }
  };

  const openEditModal = (item: GalleryImageItem) => {
    if (!item.id) {
      toast.info('Built-in showcase photos cannot be edited directly. Upload new photos to manage them.');
      return;
    }
    setEditingItem(item);
    setEditTitle(item.title || item.alt || '');
    setEditDescription(item.description || '');
    setEditCategory(item.category || 'Wedding');
    setEditFeatured(Boolean(item.isFeatured));
  };

  const handleSaveEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingItem?.id) return;
    setSavingEdit(true);
    try {
      const updated = await updateGalleryItem(editingItem.id, {
        title: editTitle.trim(),
        description: editDescription.trim() || null,
        category: editCategory,
        isFeatured: editFeatured,
      });
      setDbItems((prev) =>
        prev.map((item) =>
          item.id === editingItem.id
            ? {
                ...item,
                title: updated.title,
                alt: updated.title,
                description: updated.description,
                category: updated.category,
                isFeatured: updated.isFeatured,
              }
            : item
        )
      );
      toast.success('Photo metadata updated in PostgreSQL');
      setEditingItem(null);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to update photo');
    } finally {
      setSavingEdit(false);
    }
  };

  return (
    <AdminLayout darkMode={darkMode} toggleDarkMode={toggleDarkMode}>
      <header className="mb-8 flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#B98235] mb-2">
            PostgreSQL Media Library
          </p>
          <h1 className="text-3xl font-bold text-[#241D1A] dark:text-white font-serif">
            Gallery Management
          </h1>
          <p className="text-sm text-[#77716D] dark:text-[#D8CEC4] mt-1">
            Manage database gallery records, update metadata, and preserve curated showcase photos.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {isSheetsConfigured && (
            <button
              type="button"
              onClick={handleImportLegacySheets}
              disabled={importing}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white dark:bg-[#241D1A] border border-[#E9E1D8] dark:border-[#3A302B] text-xs font-semibold text-[#241D1A] dark:text-white hover:border-[#B98235] transition-colors cursor-pointer disabled:opacity-60"
            >
              <DownloadCloud size={15} className="text-[#B98235]" />
              {importing ? 'Importing...' : 'Import Google Sheets'}
            </button>
          )}
          <button
            type="button"
            onClick={loadDbGallery}
            disabled={loading}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white dark:bg-[#241D1A] border border-[#E9E1D8] dark:border-[#3A302B] text-xs font-semibold text-[#241D1A] dark:text-white hover:border-[#B98235] transition-colors cursor-pointer"
          >
            <RefreshCw size={15} className={loading ? 'animate-spin text-[#B98235]' : 'text-[#B98235]'} />
            Refresh
          </button>
          <button
            type="button"
            onClick={() => navigate('/upload')}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#B98235] hover:bg-[#98672A] text-white text-sm font-semibold shadow-sm transition-colors cursor-pointer"
          >
            <Plus size={16} />
            Upload Photo
          </button>
        </div>
      </header>

      {error && (
        <div className="mb-6 p-4 rounded-2xl bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900/50 text-red-700 dark:text-red-300 text-xs flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <AlertCircle size={17} className="shrink-0" />
            <span>{error} — showing built-in showcase items below.</span>
          </div>
          <button
            type="button"
            onClick={loadDbGallery}
            className="px-3 py-1.5 rounded-lg bg-red-600 text-white font-semibold cursor-pointer"
          >
            Retry
          </button>
        </div>
      )}

      {/* Controls Bar */}
      <div className="bg-white dark:bg-[#241D1A] p-4 rounded-2xl border border-[#E9E1D8] dark:border-[#3A302B] mb-6 space-y-4">
        <div className="flex flex-col md:flex-row gap-3 md:items-center justify-between">
          <div className="relative flex-1 max-w-md">
            <Search
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#77716D]"
              size={17}
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by photo title, description, or category..."
              className="w-full bg-[#F8F5F0] dark:bg-[#1A1512] border border-[#E9E1D8] dark:border-[#3A302B] rounded-xl pl-10 pr-4 py-2.5 text-sm text-[#241D1A] dark:text-white focus:border-[#B98235] focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {(['all', 'cloud', 'local'] as const).map((src) => (
              <button
                key={src}
                type="button"
                onClick={() => setSourceFilter(src)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                  sourceFilter === src
                    ? 'bg-[#B98235] text-white'
                    : 'bg-[#F8F5F0] dark:bg-[#1A1512] text-[#77716D] dark:text-[#D8CEC4] border border-[#E9E1D8] dark:border-[#3A302B] hover:border-[#B98235]'
                }`}
              >
                {src === 'all'
                  ? `All (${dbItems.length + PORTFOLIO_IMAGES.length})`
                  : src === 'cloud'
                    ? `Database (${dbItems.length})`
                    : `Showcase (${PORTFOLIO_IMAGES.length})`}
              </button>
            ))}
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="flex gap-2 overflow-x-auto pb-1">
          {['All', ...SERVICES_LIST].map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                selectedCategory === category
                  ? 'bg-[#241D1A] dark:bg-[#E8CFA8] text-white dark:text-[#241D1A]'
                  : 'bg-[#F8F5F0] dark:bg-[#1A1512] text-[#77716D] dark:text-[#D8CEC4] hover:text-[#241D1A] dark:hover:text-white'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Gallery Grid */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
            <div
              key={i}
              className="aspect-[4/3] rounded-2xl bg-[#F0E7DA] dark:bg-[#241D1A] animate-pulse"
            />
          ))}
        </div>
      ) : filteredItems.length === 0 ? (
        <div className="bg-white dark:bg-[#241D1A] rounded-2xl border border-dashed border-[#E9E1D8] dark:border-[#3A302B] p-12 text-center">
          <div className="w-12 h-12 rounded-full bg-[#F0E7DA] dark:bg-[#322925] text-[#B98235] flex items-center justify-center mx-auto mb-3">
            <ImageIcon size={22} />
          </div>
          <h3 className="font-serif text-lg font-bold text-[#241D1A] dark:text-white mb-1">
            No Matching Photos Found
          </h3>
          <p className="text-xs text-[#77716D] dark:text-[#D8CEC4] mb-4">
            Try clearing your search query or switching category/source filters.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('All');
              setSourceFilter('all');
            }}
            className="px-4 py-2 rounded-xl bg-[#B98235] text-white text-xs font-semibold cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filteredItems.map((item, idx) => (
            <motion.div
              key={`${item.id || item.url}-${idx}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: Math.min(idx * 0.03, 0.25) }}
              className="bg-white dark:bg-[#241D1A] rounded-2xl overflow-hidden shadow-xs border border-[#E9E1D8] dark:border-[#3A302B] group"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-[#F0E7DA] dark:bg-[#1A1512]">
                <img
                  src={item.url}
                  alt={item.alt}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {item.isFeatured && (
                  <span className="absolute top-2.5 left-2.5 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#241D1A]/85 text-[#E8CFA8] text-[10px] font-semibold">
                    <Star size={11} className="fill-[#E8CFA8]" /> Featured
                  </span>
                )}
                {item.id && (
                  <div className="absolute inset-0 bg-black/45 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
                    <button
                      type="button"
                      onClick={() => openEditModal(item)}
                      aria-label="Edit photo"
                      className="p-2.5 bg-white text-[#241D1A] rounded-full hover:bg-[#B98235] hover:text-white transition-colors cursor-pointer"
                    >
                      <Edit2 size={16} />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(item)}
                      aria-label="Delete photo"
                      className="p-2.5 bg-white text-red-600 rounded-full hover:bg-red-600 hover:text-white transition-colors cursor-pointer"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                )}
              </div>

              <div className="p-4">
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#B98235] truncate">
                    {item.category || 'Portfolio'}
                  </span>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#F0E7DA] dark:bg-[#322925] text-[#77716D] dark:text-[#D8CEC4]">
                    {item.id ? 'Database' : 'Showcase'}
                  </span>
                </div>
                <h3 className="text-sm font-semibold text-[#241D1A] dark:text-white truncate">
                  {item.title || item.alt}
                </h3>
                {item.description && (
                  <p className="text-xs text-[#77716D] dark:text-[#D8CEC4] truncate mt-0.5">
                    {item.description}
                  </p>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Edit Database Photo Modal */}
      <AnimatePresence>
        {editingItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setEditingItem(null)}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md bg-white dark:bg-[#241D1A] rounded-2xl p-6 border border-[#E9E1D8] dark:border-[#3A302B] shadow-2xl"
            >
              <div className="flex items-center justify-between mb-5">
                <h2 className="text-xl font-serif font-bold text-[#241D1A] dark:text-white">
                  Edit Photo Metadata
                </h2>
                <button
                  type="button"
                  onClick={() => setEditingItem(null)}
                  className="p-1.5 rounded-lg text-[#77716D] hover:text-[#241D1A] dark:hover:text-white"
                >
                  <X size={18} />
                </button>
              </div>

              <form onSubmit={handleSaveEdit} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#77716D] dark:text-[#D8CEC4] mb-1.5">
                    Photo Title *
                  </label>
                  <input
                    type="text"
                    required
                    value={editTitle}
                    onChange={(e) => setEditTitle(e.target.value)}
                    className="w-full bg-[#F8F5F0] dark:bg-[#1A1512] border border-[#E9E1D8] dark:border-[#3A302B] rounded-xl px-4 py-2.5 text-sm text-[#241D1A] dark:text-white focus:border-[#B98235] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#77716D] dark:text-[#D8CEC4] mb-1.5">
                    Description
                  </label>
                  <textarea
                    rows={2}
                    value={editDescription}
                    onChange={(e) => setEditDescription(e.target.value)}
                    placeholder="Optional caption or story note"
                    className="w-full bg-[#F8F5F0] dark:bg-[#1A1512] border border-[#E9E1D8] dark:border-[#3A302B] rounded-xl px-4 py-2.5 text-sm text-[#241D1A] dark:text-white focus:border-[#B98235] focus:outline-none resize-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#77716D] dark:text-[#D8CEC4] mb-1.5">
                    Category
                  </label>
                  <select
                    value={editCategory}
                    onChange={(e) => setEditCategory(e.target.value)}
                    className="w-full bg-[#F8F5F0] dark:bg-[#1A1512] border border-[#E9E1D8] dark:border-[#3A302B] rounded-xl px-4 py-2.5 text-sm text-[#241D1A] dark:text-white focus:border-[#B98235] focus:outline-none"
                  >
                    {SERVICES_LIST.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                <label className="flex items-center gap-2.5 text-sm text-[#241D1A] dark:text-white cursor-pointer">
                  <input
                    type="checkbox"
                    checked={editFeatured}
                    onChange={(e) => setEditFeatured(e.target.checked)}
                    className="accent-[#B98235] w-4 h-4"
                  />
                  <span>Feature this photo in showcase highlights</span>
                </label>

                <div className="flex justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setEditingItem(null)}
                    className="px-4 py-2 rounded-xl border border-[#E9E1D8] dark:border-[#3A302B] text-sm font-medium text-[#77716D] dark:text-[#D8CEC4]"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={savingEdit}
                    className="px-5 py-2 rounded-xl bg-[#B98235] hover:bg-[#98672A] text-white text-sm font-semibold disabled:opacity-60 cursor-pointer"
                  >
                    {savingEdit ? 'Saving...' : 'Save Changes'}
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </AdminLayout>
  );
}
