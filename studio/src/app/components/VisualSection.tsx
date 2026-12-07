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
  const [ref, isInView] = useInView({ threshold: 0.2 });

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="about"
      ref={ref}
      className="py-20 bg-[#F8F5F0] dark:bg-[#1A1512] transition-colors"
    >
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative">
              <div className="absolute -top-3 -left-3 w-full h-full rounded-2xl border-4 border-[#B98235] pointer-events-none" />
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-[#E9E1D8] dark:border-[#3A302B]">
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
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-[#241D1A] dark:text-white mb-6">
              Your Love Story, Beautifully Told
            </h2>
            <p className="text-xl text-[#77716D] dark:text-[#D8CEC4] mb-8">
              We combine artistic vision with technical expertise to create timeless wedding photographs that you'll cherish forever.
            </p>

            <div className="space-y-4 mb-8">
              {benefits.map((benefit, index) => (
                <motion.div
                  key={benefit}
                  initial={{ opacity: 0, x: 20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <CheckCircle2 className="text-green-500 flex-shrink-0" size={24} />
                  <span className="text-lg">{benefit}</span>
                </motion.div>
              ))}
            </div>

            {/* Stats Row */}
            <div className="grid grid-cols-3 gap-4 py-5 mb-8 border-y border-[#E9E1D8] dark:border-[#3A302B]">
              <div className="flex flex-col gap-1 pr-3 border-r border-[#E8CFA8]/70">
                <div className="flex items-center gap-2 text-[#B98235]">
                  <Camera size={18} />
                </div>
                <span className="text-base md:text-lg font-semibold text-[#241D1A] dark:text-white">
                  500+ Weddings
                </span>
              </div>
              <div className="flex flex-col gap-1 px-3 border-r border-[#E8CFA8]/70">
                <div className="flex items-center gap-2 text-[#B98235]">
                  <Clock size={18} />
                </div>
                <span className="text-base md:text-lg font-semibold text-[#241D1A] dark:text-white">
                  8+ Years
                </span>
              </div>
              <div className="flex flex-col gap-1 pl-3">
                <div className="flex items-center gap-2 text-[#B98235]">
                  <Star size={18} className="fill-[#B98235]" />
                </div>
                <span className="text-base md:text-lg font-semibold text-[#241D1A] dark:text-white">
                  4.9★ Rated
                </span>
              </div>
            </div>

            <button
              onClick={() => scrollToSection('contact')}
              className="px-8 py-4 bg-[#B98235] text-white rounded-full font-semibold hover:bg-[#98672A] transition-all transform hover:scale-105 flex items-center gap-2 group"
            >
              Try Demo
              <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
