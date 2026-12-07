import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import image1 from '../../assets/picture/1.jpeg';
import image2 from '../../assets/picture/2.jpeg';
import image3 from '../../assets/picture/3.jpeg';
import image4 from '../../assets/picture/4.jpeg';
import image5 from '../../assets/picture/5.jpeg';

const BACKGROUND_IMAGES = [image1, image2, image3, image4, image5];

export default function Hero() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % BACKGROUND_IMAGES.length);
    }, 6000);

    return () => clearInterval(interval);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#1A1512]"
    >
      {/* Slideshow Background */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence mode="sync">
          <motion.div
            key={currentImageIndex}
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: 'easeInOut' }}
            className="absolute inset-0"
          >
            <ImageWithFallback
              src={BACKGROUND_IMAGES[currentImageIndex]}
              alt={`Focus Studio wedding showcase ${currentImageIndex + 1}`}
              className="w-full h-full object-cover"
              loading="eager"
            />
          </motion.div>
        </AnimatePresence>

        {/* Editorial Gradient Scrim */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />
      </div>

      {/* Hero Editorial Overlay */}
      <div className="relative z-20 container mx-auto px-6 py-28 text-center text-white">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="max-w-3xl mx-auto"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-black/35 backdrop-blur-xs border border-[#E8CFA8]/40 text-[#E8CFA8] text-xs font-semibold uppercase tracking-[0.24em] mb-6">
            <Sparkles size={13} />
            <span>Focus Studio · Wedding & Fine Art Photography</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif font-bold leading-[1.12] tracking-tight text-white mb-6 drop-shadow-sm">
            Timeless Stories,
            <span className="block text-[#E8CFA8] italic font-medium mt-1">
              Framed in Golden Light
            </span>
          </h1>

          <p className="text-base sm:text-lg md:text-xl text-[#F8F5F0]/90 max-w-2xl mx-auto mb-10 font-light leading-relaxed">
            Crafting editorial wedding films, intimate prewedding portraits, and cherished family legacies with artistry and emotion.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="button"
              onClick={() => scrollTo('portfolio')}
              className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-[#B98235] hover:bg-[#98672A] text-white font-semibold text-sm tracking-wide shadow-lg transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              Explore Portfolio
              <ArrowRight size={17} />
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="button"
              onClick={() => scrollTo('contact')}
              className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-xs border border-[#E8CFA8]/60 text-white font-semibold text-sm tracking-wide transition-colors cursor-pointer"
            >
              Book a Consultation
            </motion.button>
          </div>
        </motion.div>
      </div>

      {/* Slideshow Indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2.5">
        {BACKGROUND_IMAGES.map((_, idx) => (
          <button
            key={idx}
            type="button"
            aria-label={`Show slide ${idx + 1}`}
            onClick={() => setCurrentImageIndex(idx)}
            className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
              currentImageIndex === idx
                ? 'w-8 bg-[#B98235]'
                : 'w-2 bg-white/45 hover:bg-white/75'
            }`}
          />
        ))}
      </div>
    </section>
  );
}
