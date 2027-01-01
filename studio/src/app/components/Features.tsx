import { useRef } from 'react';
import { motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Heart, Camera, Baby, Sparkles, Cake, GraduationCap, Film } from 'lucide-react';
import { useInView } from './hooks/useInView';
import weddingHeader from '../../assets/wedding/custom_header.jpg';
import preweddingHeader from '../../assets/prewedding/custom_header.jpg';
import engagementHeader from '../../assets/engagement/custom_header.jpg';
import postweddingHeader from '../../assets/postwedding/custom_header.jpg';
import birthdayHeader from '../../assets/birthday/custom_header.jpg';
import babyShowerHeader from '../../assets/baby_shower/custom_header.jpg';
import newbornHeader from '../../assets/newborn/custom_header.jpg';
import candidHeader from '../../assets/candid/custom_header.jpg';
import schoolHeader from '../../assets/school/custom_header.jpg';
import servicesFloralBg from '../../assets/services-floral-bg.png';

interface FeaturesProps {
  onNavigateService?: (service: string) => void;
}

const mainServices = [
  { name: 'Wedding', image: weddingHeader },
  { name: 'Prewedding', image: preweddingHeader },
  { name: 'Postwedding', image: postweddingHeader },
  { name: 'Engagement', image: engagementHeader },
  { name: 'Birthday', image: birthdayHeader },
  { name: 'Baby Shower', image: babyShowerHeader },
  { name: 'Newborn Shoot', image: newbornHeader },
  { name: 'Candid Photography', image: candidHeader },
  { name: 'School & College Function', image: schoolHeader },
];

export default function Features({ onNavigateService }: FeaturesProps) {
  const [ref, isInView] = useInView({ threshold: 0.1 });
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = 340;
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section
      id="services"
      ref={ref}
      className="relative overflow-hidden py-20 bg-[#F8F5F0] dark:bg-[#1A1512] flex items-center transition-colors"
    >
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <img
          src={servicesFloralBg}
          alt=""
          className="h-[85vw] max-h-[1700px] w-auto max-w-none -rotate-90 object-contain saturate-150 contrast-125"
        />
      </div>

      <div className="relative z-10 w-full px-4 sm:px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55 }}
          className="flex items-center justify-center gap-4 sm:gap-6 mb-12"
        >
          <div className="hidden sm:block h-[1px] w-20 md:w-36 bg-[#E8CFA8]" />
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif font-medium text-[#241D1A] dark:text-white text-center">
            Our Photography Services
          </h2>
          <div className="hidden sm:block h-[1px] w-20 md:w-36 bg-[#E8CFA8]" />
        </motion.div>

        <div className="relative">
          <button
            type="button"
            onClick={() => scroll('left')}
            aria-label="Scroll services left"
            className="hidden sm:flex absolute -left-2 md:-left-5 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white dark:bg-[#241D1A] border border-[#E9E1D8] dark:border-[#3A302B] text-[#241D1A] dark:text-white hover:bg-[#B98235] hover:text-white hover:border-[#B98235] shadow-md items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronLeft size={20} />
          </button>

          <div
            ref={scrollRef}
            className="flex gap-5 overflow-x-auto scroll-smooth pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {mainServices.map((service, index) => {
              const IconComponent =
                service.name === 'Wedding' || service.name === 'Engagement'
                  ? Heart
                  : service.name === 'Baby Shower' || service.name === 'Newborn Shoot'
                    ? Baby
                    : service.name === 'Birthday'
                      ? Cake
                      : service.name === 'School & College Function'
                        ? GraduationCap
                        : service.name === 'Postwedding'
                          ? Film
                          : service.name === 'Prewedding'
                            ? Sparkles
                            : Camera;

              return (
                <motion.div
                  key={service.name}
                  initial={{ opacity: 0, y: 24 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.45, delay: Math.min(index * 0.06, 0.35) }}
                  whileHover={{ y: -6 }}
                  onClick={() => onNavigateService && onNavigateService(service.name)}
                  className="min-w-[270px] sm:min-w-[310px] lg:min-w-[330px] flex-shrink-0 bg-white dark:bg-[#241D1A] rounded-2xl overflow-hidden shadow-xs hover:shadow-lg transition-all cursor-pointer group border border-[#E9E1D8] dark:border-[#3A302B] flex flex-col"
                >
                  <div className="relative h-56 sm:h-60 w-full overflow-hidden">
                    <img
                      src={service.image}
                      alt={service.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="relative px-5 pb-5 pt-4 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="-mt-10 w-11 h-11 rounded-full bg-white dark:bg-[#241D1A] border border-[#E9E1D8] dark:border-[#3A302B] shadow-sm flex items-center justify-center text-[#B98235] shrink-0">
                        <IconComponent size={19} strokeWidth={1.75} />
                      </div>
                      <h3 className="text-base sm:text-lg font-medium text-[#241D1A] dark:text-white group-hover:text-[#B98235] transition-colors truncate">
                        {service.name}
                      </h3>
                    </div>
                    <span className="w-8 h-8 rounded-full bg-[#F8F5F0] dark:bg-[#322925] text-[#B98235] group-hover:bg-[#B98235] group-hover:text-white flex items-center justify-center text-sm font-semibold transition-colors shrink-0">
                      →
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => scroll('right')}
            aria-label="Scroll services right"
            className="hidden sm:flex absolute -right-2 md:-right-5 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white dark:bg-[#241D1A] border border-[#E9E1D8] dark:border-[#3A302B] text-[#241D1A] dark:text-white hover:bg-[#B98235] hover:text-white hover:border-[#B98235] shadow-md items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronRight size={20} />
          </button>
        </div>

        <div className="flex items-center justify-center gap-6 mt-10">
          <div className="hidden sm:block h-[1px] w-20 md:w-32 bg-[#E8CFA8]" />
          <p className="text-xs font-semibold tracking-[0.22em] text-[#B98235] uppercase text-center">
            Let&apos;s Capture Your Special Moments
          </p>
          <div className="hidden sm:block h-[1px] w-20 md:w-32 bg-[#E8CFA8]" />
        </div>
      </div>
    </section>
  );
}
