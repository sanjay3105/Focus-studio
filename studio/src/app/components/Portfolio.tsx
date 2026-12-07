import { useState, useEffect, useRef } from 'react';
import { Volume2, VolumeX, SkipForward, Images } from 'lucide-react';
import { motion } from 'motion/react';
import captureVideo from '../../assets/capture-moments.mp4';
import { fetchGallery } from '../../lib/api/gallery';
import { PORTFOLIO_IMAGES, type GalleryImageItem } from '../../lib/studioData';
import {
  addGalleryImageFlow,
  deleteGalleryImageFlow,
  replaceGalleryImageFlow,
  updateGalleryTitleFlow,
} from './hooks/useGalleryActions';
import { useAuth } from '../../context/AuthContext';
import InlineControls from './admin/InlineControls';
import { useInView } from './hooks/useInView';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Lightbox } from './ui/Lightbox';

export default function Portfolio() {
  const { user } = useAuth();
  const [images, setImages] = useState<GalleryImageItem[]>(PORTFOLIO_IMAGES);
  const [ref, isInView] = useInView({ threshold: 0.08 });
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showAll, setShowAll] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [videoIndex, setVideoIndex] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);

  const videos = [captureVideo];

  const toggleMute = () => {
    if (videoRef.current) {
      const nextMuted = !isMuted;
      videoRef.current.muted = nextMuted;
      setIsMuted(nextMuted);
    }
  };

  const handleNextVideo = () => {
    const nextIndex = (videoIndex + 1) % videos.length;
    setVideoIndex(nextIndex);
    if (videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.play().catch(() => {});
    }
  };

  useEffect(() => {
    const video = videoRef.current;
    if (video) {
      video.muted = true;
      video.play().catch(() => {});
    }
  }, []);

  useEffect(() => {
    let active = true;
    async function loadGallery() {
      try {
        const res = await fetchGallery({ limit: 100 });
        if (!active || res.items.length === 0) return;

        const dbItems: GalleryImageItem[] = res.items.map((item) => ({
          id: item.id,
          url: item.imageUrl,
          alt: item.title,
          title: item.title,
          description: item.description,
          category: item.category,
          cloudinaryPublicId: item.cloudinaryPublicId,
          isFeatured: item.isFeatured,
          source: 'cloud',
        }));

        const dbUrls = new Set(dbItems.map((i) => i.url));
        const remainingLocal = PORTFOLIO_IMAGES.filter((img) => !dbUrls.has(img.url));
        setImages([...dbItems, ...remainingLocal]);
      } catch {
        // Keep curated showcase images if backend is offline
      }
    }
    loadGallery();
    return () => {
      active = false;
    };
  }, []);

  const handleAdd = () => {
    addGalleryImageFlow('All', (newItem) => {
      setImages((prev) => [newItem, ...prev]);
    });
  };

  const handleReplace = (item: GalleryImageItem) => {
    replaceGalleryImageFlow(item, (prevUrl, updated) => {
      setImages((prev) => prev.map((img) => (img.url === prevUrl ? updated : img)));
    });
  };

  const handleDelete = (item: GalleryImageItem) => {
    deleteGalleryImageFlow(item, (deletedUrl) => {
      setImages((prev) => prev.filter((img) => img.url !== deletedUrl));
    });
  };

  const handleEdit = (item: GalleryImageItem) => {
    const nextTitle = window.prompt('Enter new photo title:', item.title || item.alt);
    if (!nextTitle || !nextTitle.trim()) return;
    updateGalleryTitleFlow(item, nextTitle, (url, updatedTitle) => {
      setImages((prev) =>
        prev.map((img) =>
          img.url === url ? { ...img, title: updatedTitle, alt: updatedTitle } : img
        )
      );
    });
  };

  const openLightbox = (index: number) => {
    setCurrentIndex(index);
    setLightboxOpen(true);
  };

  const visibleImages = showAll ? images : images.slice(0, 8);

  return (
    <section
      id="portfolio"
      ref={ref}
      className="py-20 bg-[#F8F5F0] dark:bg-[#1A1512] transition-colors"
    >
      <div className="container mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55 }}
          className="text-center mb-14 flex flex-col items-center"
        >
          <span className="text-xs font-semibold tracking-[0.22em] text-[#B98235] uppercase mb-2">
            Portfolio
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-[#241D1A] dark:text-white mb-4">
            Capture Your Moments
          </h2>
          <p className="text-base sm:text-lg text-[#77716D] dark:text-[#D8CEC4] max-w-2xl mx-auto mb-6">
            A glimpse into the beautiful moments we&apos;ve captured for couples and families
          </p>

          {user && <InlineControls variant="section" onAdd={handleAdd} />}
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
          {visibleImages.map((image, index) => (
            <motion.div
              key={`${image.url}-${index}`}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.45, delay: (index % 8) * 0.05 }}
              whileHover={{ y: -4 }}
              onClick={() => openLightbox(index)}
              className="relative aspect-square overflow-hidden rounded-xl shadow-sm border border-[#E9E1D8] dark:border-[#3A302B] cursor-pointer group bg-[#F0E7DA] dark:bg-[#241D1A]"
            >
              {user && image.id && (
                <div className="absolute top-2 right-2 z-20 opacity-0 group-hover:opacity-100 transition-opacity">
                  <InlineControls
                    onReplace={() => handleReplace(image)}
                    onEdit={() => handleEdit(image)}
                    onDelete={() => handleDelete(image)}
                  />
                </div>
              )}
              <ImageWithFallback
                src={image.url}
                alt={image.alt || image.title || 'Focus Studio photo'}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-3 sm:p-4">
                <p className="text-white text-xs sm:text-sm font-medium truncate">
                  {image.title || image.alt}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {images.length > 8 && (
          <div className="text-center mt-10">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#B98235] hover:bg-[#98672A] text-white text-sm font-semibold shadow-sm transition-colors cursor-pointer"
            >
              <Images size={17} />
              {showAll ? 'Show Fewer Photos' : `View Full Gallery (${images.length})`}
            </motion.button>
          </div>
        )}

        <Lightbox
          isOpen={lightboxOpen}
          onClose={() => setLightboxOpen(false)}
          images={visibleImages.map((img) => img.url)}
          currentIndex={currentIndex}
          onPrev={() =>
            setCurrentIndex((prev) => (prev - 1 + visibleImages.length) % visibleImages.length)
          }
          onNext={() => setCurrentIndex((prev) => (prev + 1) % visibleImages.length)}
        />
      </div>

      {/* Studio Film Showcase */}
      <div className="w-full mt-14">
        <div className="relative w-full h-[55vh] sm:h-[70vh] lg:h-[85vh] overflow-hidden border-y border-[#E9E1D8] dark:border-[#3A302B] bg-[#241D1A] shadow-sm flex items-center justify-center">
          <video
            ref={videoRef}
            src={videos[videoIndex]}
            autoPlay
            muted={isMuted}
            loop
            playsInline
            preload="auto"
            className="h-[100vw] w-screen max-w-none -rotate-90 object-contain block"
          />

          <div className="absolute bottom-5 right-5 z-20 flex items-center gap-3">
            <button
              type="button"
              onClick={toggleMute}
              aria-label={isMuted ? 'Unmute video' : 'Mute video'}
              className="w-11 h-11 rounded-full bg-white/90 text-[#241D1A] hover:bg-[#B98235] hover:text-white border border-[#E9E1D8] shadow-md flex items-center justify-center transition-colors cursor-pointer"
            >
              {isMuted ? <VolumeX size={19} /> : <Volume2 size={19} />}
            </button>
            {videos.length > 1 && (
              <button
                type="button"
                onClick={handleNextVideo}
                aria-label="Next video"
                className="w-11 h-11 rounded-full bg-white/90 text-[#241D1A] hover:bg-[#B98235] hover:text-white border border-[#E9E1D8] shadow-md flex items-center justify-center transition-colors cursor-pointer"
              >
                <SkipForward size={19} />
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
