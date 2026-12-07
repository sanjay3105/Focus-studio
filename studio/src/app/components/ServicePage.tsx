import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import { fetchGallery } from '../../lib/api/gallery';
import { SERVICE_DATA, type GalleryImageItem } from '../../lib/studioData';
import {
  addGalleryImageFlow,
  deleteGalleryImageFlow,
  replaceGalleryImageFlow,
} from './hooks/useGalleryActions';
import { useAuth } from '../../context/AuthContext';
import InlineControls from './admin/InlineControls';
import { Lightbox } from './ui/Lightbox';

interface ServicePageProps {
  serviceName: string;
  onBack: () => void;
  onBook?: () => void;
}

const DEFAULT_FALLBACK_IMAGES = [
  'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=800&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=800&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?q=80&w=800&auto=format&fit=crop',
];

function toShowcaseItems(urls: string[], category: string): GalleryImageItem[] {
  return urls.map((url, idx) => ({
    url,
    alt: `${category} sample ${idx + 1}`,
    category,
    source: 'local',
  }));
}

export default function ServicePage({ serviceName, onBack, onBook }: ServicePageProps) {
  const { user } = useAuth();

  const data = SERVICE_DATA[serviceName] || {
    title: `${serviceName || 'Studio'} Photography`,
    description: `We offer premium ${
      serviceName ? serviceName.toLowerCase() : 'event'
    } photography services. Our team is dedicated to capturing your most beautiful moments with stunning clarity.`,
    images: DEFAULT_FALLBACK_IMAGES,
  };

  const [items, setItems] = useState<GalleryImageItem[]>(() =>
    toShowcaseItems(data.images, serviceName)
  );
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    let active = true;
    const baseUrls = SERVICE_DATA[serviceName]?.images || DEFAULT_FALLBACK_IMAGES;
    const baseItems = toShowcaseItems(baseUrls, serviceName);
    setItems(baseItems);
    setLightboxOpen(false);
    setCurrentIndex(0);

    async function loadCategoryImages() {
      try {
        const res = await fetchGallery({ category: serviceName, limit: 100 });
        if (!active || res.items.length === 0) return;

        const dbItems: GalleryImageItem[] = res.items.map((item) => ({
          id: item.id,
          url: item.imageUrl,
          alt: item.title,
          title: item.title,
          description: item.description,
          category: item.category,
          cloudinaryPublicId: item.cloudinaryPublicId,
          source: 'cloud',
        }));

        const dbUrls = new Set(dbItems.map((i) => i.url));
        const remaining = baseItems.filter((img) => !dbUrls.has(img.url));
        setItems([...dbItems, ...remaining]);
      } catch {
        // Keep curated showcase images if backend is offline
      }
    }

    loadCategoryImages();
    return () => {
      active = false;
    };
  }, [serviceName]);

  const handleDelete = (item: GalleryImageItem) => {
    deleteGalleryImageFlow(item, (deletedUrl) => {
      setItems((prev) => prev.filter((img) => img.url !== deletedUrl));
    });
  };

  const handleReplace = (item: GalleryImageItem) => {
    replaceGalleryImageFlow(item, (prevUrl, updated) => {
      setItems((prev) => prev.map((img) => (img.url === prevUrl ? updated : img)));
    });
  };

  const handleAdd = () => {
    addGalleryImageFlow(serviceName, (newItem) => {
      setItems((prev) => [newItem, ...prev]);
    });
  };

  const openLightbox = (index: number) => {
    setCurrentIndex(index);
    setLightboxOpen(true);
  };

  const imageUrls = items.map((i) => i.url);

  return (
    <div className="pt-24 min-h-screen bg-[#F8F5F0] dark:bg-[#1A1512] pb-20 transition-colors">
      <div className="container mx-auto px-4 sm:px-6 py-8 md:py-12">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="bg-white dark:bg-[#241D1A] rounded-3xl p-6 sm:p-10 md:p-14 shadow-xl border border-[#E9E1D8] dark:border-[#3A302B] overflow-hidden"
        >
          <div className="mb-6">
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#B98235] hover:text-[#98672A] transition-colors cursor-pointer"
            >
              <ArrowLeft size={15} />
              Back to All Services
            </button>
          </div>

          <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16 flex flex-col items-center">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-[#241D1A] dark:text-white mb-4">
              {data.title}
            </h1>
            <p className="text-base sm:text-lg text-[#77716D] dark:text-[#D8CEC4] leading-relaxed mb-6">
              {data.description}
            </p>
            {user && <InlineControls variant="section" onAdd={handleAdd} />}
          </div>

          {/* Gallery Section */}
          <div className="mb-16">
            {serviceName === 'Newborn Shoot' ? (
              <div className="flex flex-col gap-10">
                {Array.from({ length: Math.ceil(items.length / 5) }, (_, i) =>
                  items.slice(i * 5, i * 5 + 5)
                ).map((rowItems, rowIndex) => (
                  <div
                    key={rowIndex}
                    className="flex flex-col md:flex-row justify-center items-center gap-6 md:gap-0 md:-space-x-12 overflow-visible py-4 max-w-6xl mx-auto"
                  >
                    {rowItems.map((item, idx) => {
                      const globalIdx = rowIndex * 5 + idx;
                      const rotation = idx % 2 === 0 ? 'md:rotate-[-4deg]' : 'md:rotate-[4deg]';
                      const translation =
                        idx % 2 === 0 ? 'md:translate-y-[-12px]' : 'md:translate-y-[12px]';

                      return (
                        <motion.div
                          key={`${item.url}-${globalIdx}`}
                          initial={{ opacity: 0, y: 16 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: 0.08 * idx }}
                          onClick={() => openLightbox(globalIdx)}
                          className={`relative ${rotation} ${translation} transition-transform hover:scale-105 hover:z-10 cursor-pointer group`}
                        >
                          {user && item.id && (
                            <div className="absolute -top-4 -right-4 z-30 opacity-0 group-hover:opacity-100 transition-opacity">
                              <InlineControls
                                onReplace={() => handleReplace(item)}
                                onDelete={() => handleDelete(item)}
                              />
                            </div>
                          )}
                          <div className="hidden md:block absolute top-[-10px] left-1/2 -translate-x-1/2 w-20 h-5 bg-[#E8CFA8]/80 z-20 shadow-xs" />

                          <div className="bg-white dark:bg-[#F8F5F0] p-3 shadow-lg border border-[#E9E1D8] rounded-sm">
                            <div className="w-60 sm:w-64 h-72 sm:h-80 overflow-hidden">
                              <img
                                src={item.url}
                                alt={item.alt}
                                loading="lazy"
                                className="w-full h-full object-cover"
                              />
                            </div>
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>
                ))}
              </div>
            ) : (
              <div
                className={
                  serviceName === 'Prewedding' ||
                  serviceName === 'Wedding' ||
                  serviceName === 'Postwedding' ||
                  serviceName === 'Baby Shower'
                    ? 'grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[230px]'
                    : serviceName === 'Engagement' ||
                        serviceName === 'Candid Photography' ||
                        serviceName === 'Birthday'
                      ? 'grid grid-cols-1 sm:grid-cols-2 md:grid-cols-6 gap-4 auto-rows-[200px]'
                      : 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5'
                }
              >
                {items.map((item, idx) => {
                  let spanClass = '';
                  if (serviceName === 'Prewedding' || serviceName === 'Wedding') {
                    if (idx === 0) spanClass = 'md:col-span-4 md:row-span-2';
                    else if (idx === 1) spanClass = 'md:col-span-2 md:row-span-2';
                    else if (idx === 4) spanClass = 'md:col-span-2 md:row-span-2';
                    else if (idx === 9) spanClass = 'md:col-span-2 md:row-span-1';
                    else spanClass = 'md:col-span-1 md:row-span-1';
                  } else if (
                    serviceName === 'Engagement' ||
                    serviceName === 'Candid Photography'
                  ) {
                    if (idx === 0 || idx === 1 || idx === 2)
                      spanClass = 'md:col-span-2 md:row-span-2';
                    else if (idx === 3) spanClass = 'md:col-span-6 md:row-span-2';
                    else if (idx === 6) spanClass = 'md:col-span-2 md:row-span-1';
                    else if (idx === 9 || idx === 13) spanClass = 'md:col-span-3 md:row-span-2';
                    else spanClass = 'md:col-span-1 md:row-span-1';
                  } else if (serviceName === 'Postwedding' || serviceName === 'Baby Shower') {
                    if (idx === 2 || idx === 12) spanClass = 'md:col-span-2 md:row-span-1';
                    else if (idx === 7) spanClass = 'md:col-span-4 md:row-span-2';
                    else if (idx === 10) spanClass = 'md:col-span-1 md:row-span-2';
                    else spanClass = 'md:col-span-1 md:row-span-1';
                  } else if (serviceName === 'Birthday') {
                    if (idx === 0) spanClass = 'md:col-span-3 md:row-span-3';
                    else if (idx === 1 || idx === 4) spanClass = 'md:col-span-2 md:row-span-1';
                    else if (idx === 5) spanClass = 'md:col-span-3 md:row-span-1';
                    else spanClass = 'md:col-span-1 md:row-span-1';
                  } else {
                    spanClass = 'aspect-[4/5]';
                  }

                  return (
                    <motion.div
                      key={`${item.url}-${idx}`}
                      initial={{ opacity: 0, scale: 0.96 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: Math.min(0.04 * idx, 0.3) }}
                      onClick={() => openLightbox(idx)}
                      className={`rounded-2xl overflow-hidden shadow-md border border-[#E9E1D8] dark:border-[#3A302B] group relative cursor-pointer ${spanClass}`}
                    >
                      {user && item.id && (
                        <div className="absolute top-2 right-2 z-20 opacity-0 group-hover:opacity-100 transition-opacity">
                          <InlineControls
                            onReplace={() => handleReplace(item)}
                            onDelete={() => handleDelete(item)}
                          />
                        </div>
                      )}
                      <img
                        src={item.url}
                        alt={item.alt}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </motion.div>
                  );
                })}
              </div>
            )}
          </div>

          {/* What's Included & Booking CTA */}
          <div className="grid md:grid-cols-2 gap-6 mt-10">
            <div className="bg-[#F8F5F0] dark:bg-[#1A1512] border border-[#E9E1D8] dark:border-[#3A302B] p-8 rounded-2xl">
              <h2 className="text-2xl font-serif font-bold text-[#241D1A] dark:text-white mb-5">
                What&apos;s Included
              </h2>
              <ul className="space-y-3.5 text-[#241D1A] dark:text-[#D8CEC4]">
                {[
                  'Professional Photography Coverage',
                  'High-Resolution Color Graded Edits',
                  'Private Digital Gallery Access',
                  'Timely Delivery & Print Guidance',
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <CheckCircle2 className="text-[#B98235] shrink-0" size={20} />
                    <span className="text-base">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col justify-center items-center bg-[#F0E7DA]/70 dark:bg-[#322925] border border-[#E8CFA8] dark:border-[#3A302B] p-8 rounded-2xl text-center">
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#241D1A] dark:text-white mb-3">
                Book Your Session
              </h2>
              <p className="text-[#77716D] dark:text-[#D8CEC4] mb-6 text-base max-w-md">
                Ready to create lasting memories? Get in touch with us to schedule your{' '}
                {serviceName.toLowerCase()} session.
              </p>
              <button
                type="button"
                onClick={onBook || onBack}
                className="px-8 py-3.5 bg-[#B98235] text-white rounded-full font-semibold hover:bg-[#98672A] transition-colors shadow-md cursor-pointer"
              >
                Contact Us Now
              </button>
            </div>
          </div>
        </motion.div>

        <Lightbox
          isOpen={lightboxOpen}
          onClose={() => setLightboxOpen(false)}
          images={imageUrls}
          currentIndex={currentIndex}
          onPrev={() => setCurrentIndex((prev) => (prev - 1 + imageUrls.length) % imageUrls.length)}
          onNext={() => setCurrentIndex((prev) => (prev + 1) % imageUrls.length)}
        />
      </div>
    </div>
  );
}
