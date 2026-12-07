import { motion, AnimatePresence } from 'motion/react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useState, useEffect } from 'react';

import aboutImage1 from '../../assets/back/back1.jpeg';
import aboutImage2 from '../../assets/back/back2.jpeg';
import aboutImage3 from '../../assets/back/back3.jpeg';

const ABOUT_IMAGES = [aboutImage1, aboutImage2, aboutImage3];

export default function About() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % ABOUT_IMAGES.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="about" className="py-20 bg-white dark:bg-[#1A1512] overflow-hidden transition-colors">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="text-xs font-semibold tracking-[0.22em] text-[#B98235] uppercase block mb-2">
            Our Story
          </span>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#241D1A] dark:text-white relative inline-block">
            About Us
            <span className="block mx-auto mt-2 w-14 h-0.5 bg-[#B98235]" />
          </h2>
        </motion.div>

        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="w-full lg:w-1/2"
          >
            <div className="relative h-[360px] sm:h-[440px] md:h-[540px] w-full">
              <div className="hidden sm:block absolute -inset-3 border-2 border-[#E8CFA8] dark:border-[#B98235]/30 rounded-2xl -z-10 translate-x-5 translate-y-5" />
              <div className="relative h-full w-full overflow-hidden rounded-2xl shadow-xl border border-[#E9E1D8] dark:border-[#3A302B] bg-[#F8F5F0] dark:bg-[#241D1A]">
                <AnimatePresence initial={false}>
                  <motion.div
                    key={currentImageIndex}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.8, ease: 'easeInOut' }}
                    className="absolute inset-0"
                  >
                    <ImageWithFallback
                      src={ABOUT_IMAGES[currentImageIndex]}
                      alt={`Focus Studio story image ${currentImageIndex + 1}`}
                      className="w-full h-full object-cover object-center"
                    />
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </motion.div>

          {/* Text Side */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="w-full lg:w-1/2 space-y-6"
          >
            <div className="space-y-3">
              <span className="text-xs font-semibold tracking-[0.22em] text-[#B98235] uppercase">
                Focus Studio
              </span>
              <h3 className="text-3xl sm:text-4xl md:text-5xl font-serif text-[#241D1A] dark:text-white leading-tight">
                Artistry &amp; Emotion
              </h3>
            </div>

            <div className="space-y-5 text-base md:text-lg text-[#77716D] dark:text-[#D8CEC4] leading-relaxed font-light">
              <p>
                At Focus Studio, we transcend traditional photography to craft cinematic wedding
                legacies. Our refined, editorial style is tailored for couples who view their love
                story as a timeless masterpiece.
              </p>
              <p>
                With a discreet, fine-art approach, we capture the raw emotion, heritage rituals,
                and unscripted joy of your most meaningful celebrations.
              </p>
            </div>

            <div className="pt-2">
              <span className="text-3xl font-serif italic text-[#B98235] dark:text-[#E8CFA8]">
                Focus Studio
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
