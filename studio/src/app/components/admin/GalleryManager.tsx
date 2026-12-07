import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Edit2, Image as ImageIcon, Plus, Search, Trash2, X } from 'lucide-react';
import { toast } from 'sonner';
import AdminLayout from './AdminLayout';
import {
  deleteSheetItem,
  fetchGalleryFromSheets,
  isSheetsConfigured,
  updateSheetItem,
} from '../../../lib/services';
import { PORTFOLIO_IMAGES, SERVICES_LIST, type GalleryImageItem } from '../../../lib/studioData';

interface GalleryManagerProps {
  darkMode?: boolean;
  toggleDarkMode?: () => void;
}

export default function GalleryManager({ darkMode, toggleDarkMode }: GalleryManagerProps) {
  const navigate = useNavigate();
  const [cloudItems, setCloudItems] = useState<GalleryImageItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [sourceFilter, setSourceFilter] = useState<'all' | 'cloud' | 'local'>('all');
  const [editingItem, setEditingItem] = useState<GalleryImageItem | null>(null);
  const [editTitle, setEditTitle] = useState('');
  const [editCategory, setEditCategory] = useState('Wedding');
  const [savingEdit, setSavingEdit] = useState(false);

  useEffect(() => {
    let active = true;
    async function load() {
      setLoading(true);
      const data = await fetchGalleryFromSheets();
      if (active) {
        setCloudItems(
          data.map((d) => ({
            url: d.url,
            alt: d.title || d.category || 'Studio Photo',
            title: d.title || 'Untitled Photo',
            category: d.category || 'Wedding',
            source: 'cloud' as const,
          }))
        );
        setLoading(false);
      }
    }
    load();
    return () => {
      active = false;
    };
  }, []);

  const allItems = useMemo(() => {
    if (sourceFilter === 'cloud') return cloudItems;
    if (sourceFilter === 'local') return PORTFOLIO_IMAGES;
    return [...cloudItems, ...PORTFOLIO_IMAGES];
  }, [cloudItems, sourceFilter]);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return allItems.filter((item) => {
      const matchesCat =
        selectedCategory === 'All' ||
        (item.category || '').toLowerCase() === selectedCategory.toLowerCase();
      const titleText = (item.title || item.alt || '').toLowerCase();
      const catText = (item.category || '').toLowerCase();
      const matchesSearch = !q || titleText.includes(q) || catText.includes(q);
      return matchesCat && matchesSearch;
    });
  }, [allItems, selectedCategory, searchQuery]);

  const handleDelete = async (item: GalleryImageItem) => {
    if (item.source !== 'cloud') {
      toast.info('Built-in showcase assets are read-only. Upload cloud photos to edit or delete.');
      return;
    }
    if (!window.confirm(`Delete "${item.title || item.alt}" from cloud gallery?`)) return;

    const toastId = toast.loading('Deleting image...');
    try {
      await deleteSheetItem(item.url);
      setCloudItems((prev) => prev.filter((x) => x.url !== item.url));
      toast.success('Photo removed from cloud gallery', { id: toastId });
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Failed to delete photo', {
        id: toastId,
      });
    }
  };

  const openEditModal = (item: GalleryImageItem) => {
    if (item.source !== 'cloud') {
      toast.info('Built-in showcase photos cannot be edited directly. Upload new photos to manage them.');
      return;
    }
    setEditingItem(item);
    setEditTitle(item.title || item.alt || '');
    setEditCategory(item.category || 'Wedding');
  };

  const handleSaveEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingItem) return;
    setSavingEdit(true);
    try {
      await updateSheetItem(editingItem.url, {
        title: editTitle.trim(),
        category: editCategory,
      });
      setCloudItems((prev) =>
        prev.map((item) =>
          item.url === editingItem.url
            ? { ...item, title: editTitle.trim(), alt: editTitle.trim(), category: editCategory }
            : item
        )
      );
      toast.success('Photo details updated');
      setEditingItem(null);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Failed to update photo');
    } finally {
      setSavingEdit(false);
    }
  };

  return (
    <AdminLayout darkMode={darkMode} toggleDarkMode={toggleDarkMode}>
      <header className="mb-8 flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#B98235] mb-2">
            Media Library
          </p>
          <h1 className="text-3xl font-bold text-[#241D1A] dark:text-white font-serif">
            Gallery Management
          </h1>
          <p className="text-sm text-[#77716D] dark:text-[#D8CEC4] mt-1">
            Browse your curated showcase and manage uploaded cloud photographs.
          </p>
        </div>

        <button
          type="button"
          onClick={() => navigate('/upload')}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#B98235] hover:bg-[#98672A] text-white text-sm font-semibold shadow-sm transition-colors cursor-pointer self-start lg:self-auto"
        >
          <Plus size={16} />
          Upload New Photo
        </button>
      </header>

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
              placeholder="Search by photo title or category..."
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
                  ? `All (${cloudItems.length + PORTFOLIO_IMAGES.length})`
                  : src === 'cloud'
                    ? `Cloud (${cloudItems.length})`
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

      {!isSheetsConfigured && sourceFilter === 'cloud' && (
        <div className="mb-6 p-4 rounded-2xl bg-[#F0E7DA] dark:bg-[#322925] border border-[#E8CFA8] dark:border-[#3A302B] text-xs text-[#241D1A] dark:text-[#E8CFA8]">
          Google Sheets sync (<code className="font-mono">VITE_GOOGLE_SHEET_API</code>) is not configured yet. Showing 0 cloud items.
        </div>
      )}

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
            Try clearing your search query or switching category filters.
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
              key={`${item.url}-${idx}`}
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
                {item.source === 'cloud' && (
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
                    {item.source === 'cloud' ? 'Cloud' : 'Showcase'}
                  </span>
                </div>
                <h3 className="text-sm font-semibold text-[#241D1A] dark:text-white truncate">
                  {item.title || item.alt}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Edit Cloud Photo Modal */}
      {editingItem && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-white dark:bg-[#241D1A] rounded-2xl p-6 border border-[#E9E1D8] dark:border-[#3A302B] shadow-2xl">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-xl font-serif font-bold text-[#241D1A] dark:text-white">
                Edit Photo Details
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
                  Photo Title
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
          </div>
        </div>
      )}
    </AdminLayout>
  );
}
