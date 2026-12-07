import { motion } from 'motion/react';
import { CheckCircle2, ArrowRight, Camera, Clock, Star } from 'lucide-react';
import { useInView } from './hooks/useInView';
import { ImageWithFallback } from './figma/ImageWithFallback';
import lovImage from '../../assets/lov.jpg';

const benefits = [
  'Unlimited photos on your wedding day',
  'Professional editing & retouching',
  'Online gallery for easy sharing',
  'Engagement session included',
  'Premium wedding album option',
];

export default function VisualSection() {
  const [ref, isInView] = useInView({ threshold: 0.15 });

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="why-us"
      ref={ref}
      className="py-20 bg-[#F8F5F0] dark:bg-[#1A1512] transition-colors overflow-hidden"
    >
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative">
              <div className="hidden sm:block absolute -top-3 -left-3 w-full h-full rounded-2xl border-2 border-[#B98235]/60 pointer-events-none" />
              <div className="relative rounded-2xl overflow-hidden shadow-xl border border-[#E9E1D8] dark:border-[#3A302B]">
                <div className="aspect-[4/3]">
                  <ImageWithFallback
                    src={lovImage}
                    alt="Wedding couple"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </motion.div>

          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <span className="text-xs font-semibold tracking-[0.22em] text-[#B98235] uppercase block mb-2">
              The Focus Experience
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-[#241D1A] dark:text-white mb-5">
              Your Love Story, Beautifully Told
            </h2>
            <p className="text-base sm:text-lg text-[#77716D] dark:text-[#D8CEC4] mb-7 leading-relaxed">
              We combine artistic vision with technical expertise to create timeless wedding
              photographs that you&apos;ll cherish forever.
            </p>

            <div className="space-y-3.5 mb-8">
              {benefits.map((benefit, index) => (
                <motion.div
                  key={benefit}
                  initial={{ opacity: 0, x: 16 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.45, delay: index * 0.08 }}
                  className="flex items-center gap-3"
                >
                  <CheckCircle2 className="text-[#B98235] flex-shrink-0" size={20} />
                  <span className="text-base text-[#241D1A] dark:text-[#F8F5F0]">{benefit}</span>
                </motion.div>
              ))}
            </div>

            {/* Stats Row */}
            <div className="grid grid-cols-3 gap-4 py-5 mb-8 border-y border-[#E9E1D8] dark:border-[#3A302B]">
              <div className="flex flex-col gap-1 pr-2 border-r border-[#E8CFA8]/70 dark:border-[#3A302B]">
                <Camera size={18} className="text-[#B98235]" />
                <span className="text-sm sm:text-base md:text-lg font-semibold text-[#241D1A] dark:text-white">
                  500+ Weddings
                </span>
              </div>
              <div className="flex flex-col gap-1 px-2 border-r border-[#E8CFA8]/70 dark:border-[#3A302B]">
                <Clock size={18} className="text-[#B98235]" />
                <span className="text-sm sm:text-base md:text-lg font-semibold text-[#241D1A] dark:text-white">
                  8+ Years
                </span>
              </div>
              <div className="flex flex-col gap-1 pl-2">
                <Star size={18} className="text-[#B98235] fill-[#B98235]" />
                <span className="text-sm sm:text-base md:text-lg font-semibold text-[#241D1A] dark:text-white">
                  4.9★ Rated
                </span>
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="button"
              onClick={() => scrollToSection('contact')}
              className="px-8 py-3.5 bg-[#B98235] text-white rounded-full font-semibold hover:bg-[#98672A] transition-colors inline-flex items-center gap-2 group cursor-pointer shadow-sm"
            >
              Book Consultation
              <ArrowRight className="group-hover:translate-x-1 transition-transform" size={18} />
            </motion.button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
