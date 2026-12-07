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
  {
    name: 'Wedding',
    color: 'from-amber-500 to-orange-600',
    image: weddingHeader
  },
  {
    name: 'Prewedding',
    color: 'from-rose-500 to-pink-500',
    image: preweddingHeader
  },
  {
    name: 'Postwedding',
    color: 'from-blue-500 to-cyan-500',
    image: postweddingHeader
  },
  {
    name: 'Engagement',
    color: 'from-purple-500 to-indigo-500',
    image: engagementHeader
  },
  {
    name: 'Birthday',
    color: 'from-orange-500 to-amber-500',
    image: birthdayHeader
  },
  {
    name: 'Baby Shower',
    color: 'from-pink-400 to-rose-400',
    image: babyShowerHeader
  },
  {
    name: 'Newborn Shoot',
    color: 'from-emerald-400 to-teal-500',
    image: newbornHeader
  },
  {
    name: 'Candid Photography',
    color: 'from-fuchsia-500 to-purple-500',
    image: candidHeader
  },
  {
    name: 'School & College Function',
    color: 'from-blue-400 to-indigo-500',
    image: schoolHeader
  },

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
      className="relative overflow-hidden py-20 bg-[#F8F5F0] dark:bg-[#1A1512] min-h-screen flex items-center transition-colors"
    >
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <img
          src={servicesFloralBg}
          alt=""
          className="h-[85vw] w-auto max-w-none -rotate-90 object-contain opacity-90"
        />
      </div>
      <div className="relative z-10 w-full px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex items-center justify-center gap-6 mb-14"
        >
          <div className="hidden sm:block h-[1px] w-24 md:w-40 bg-[#E8CFA8]" />
          <h2 className="text-3xl md:text-4xl font-medium text-[#241D1A] dark:text-white text-center whitespace-nowrap">
            Our Photography Services
          </h2>
          <div className="hidden sm:block h-[1px] w-24 md:w-40 bg-[#E8CFA8]" />
        </motion.div>

        <div className="relative">
          <button
            type="button"
            onClick={() => scroll('left')}
            aria-label="Scroll services left"
            className="absolute -left-4 md:-left-6 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white border border-[#E9E1D8] text-[#241D1A] hover:bg-[#B98235] hover:text-white hover:border-[#B98235] shadow-md flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronLeft size={22} />
          </button>

          <div
            ref={scrollRef}
            className="flex gap-6 overflow-x-auto scroll-smooth pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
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
                  initial={{ opacity: 0, y: 30 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ y: -8 }}
                  onClick={() => onNavigateService && onNavigateService(service.name)}
                  className="min-w-[290px] sm:min-w-[320px] lg:min-w-[340px] flex-shrink-0 bg-white dark:bg-[#1A1512] rounded-[16px] overflow-hidden shadow-sm hover:shadow-md transition-all cursor-pointer group border border-[#E9E1D8] dark:border-[#3A302B] flex flex-col"
                >
                  <div className="relative h-60 w-full overflow-hidden">
                    <img
                      src={service.image}
                      alt={service.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="relative px-5 pb-5 pt-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="-mt-10 w-12 h-12 rounded-full bg-white dark:bg-[#1A1512] border border-[#E9E1D8] dark:border-[#3A302B] shadow-sm flex items-center justify-center text-[#B98235] shrink-0">
                        <IconComponent size={20} strokeWidth={1.75} />
                      </div>
                      <h3 className="text-lg font-medium text-[#241D1A] dark:text-white group-hover:text-[#B98235] transition-colors">
                        {service.name}
                      </h3>
                    </div>
                    <span className="w-8 h-8 rounded-full bg-[#F8F5F0] text-[#B98235] group-hover:bg-[#B98235] group-hover:text-white flex items-center justify-center text-sm font-semibold transition-colors shrink-0">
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
            className="absolute -right-4 md:-right-6 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white border border-[#E9E1D8] text-[#241D1A] hover:bg-[#B98235] hover:text-white hover:border-[#B98235] shadow-md flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronRight size={22} />
          </button>
        </div>

        <div className="flex items-center justify-center gap-6 mt-12">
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
