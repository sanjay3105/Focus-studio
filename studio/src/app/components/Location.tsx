import { motion } from 'motion/react';
import { MapPin, Clock, Phone } from 'lucide-react';
import { useInView } from './hooks/useInView';
import { STUDIO_INFO } from '../../lib/studioData';

export default function Location() {
  const [ref, isInView] = useInView({ threshold: 0.15 });

  return (
    <section
      id="location"
      ref={ref}
      className="py-20 bg-[#F8F5F0] dark:bg-[#1A1512] transition-colors"
    >
      <div className="container mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55 }}
          className="text-center mb-14"
        >
          <span className="text-xs font-semibold tracking-[0.22em] text-[#B98235] uppercase block mb-2">
            Studio Location
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-[#241D1A] dark:text-white mb-3">
            Visit Us
          </h2>
          <p className="text-base sm:text-lg text-[#77716D] dark:text-[#D8CEC4] max-w-2xl mx-auto">
            Stop by our studio in Kallakurichi or reach out to schedule a consultation
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-12 max-w-6xl mx-auto items-stretch">
          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.55 }}
            className="rounded-2xl overflow-hidden shadow-xl border border-[#E9E1D8] dark:border-[#3A302B] min-h-[340px]"
          >
            <iframe
              src={STUDIO_INFO.mapsEmbedUrl}
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: '340px' }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Focus Studio Location"
            />
          </motion.div>

          {/* Location Details */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.55 }}
            className="flex flex-col justify-between gap-6"
          >
            <div className="bg-white dark:bg-[#241D1A] border border-[#E9E1D8] dark:border-[#3A302B] rounded-2xl p-7 sm:p-8 shadow-sm space-y-6 flex-1">
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 bg-[#F0E7DA] dark:bg-[#322925] border border-[#E8CFA8]/50 dark:border-[#3A302B] rounded-xl flex items-center justify-center shrink-0">
                  <MapPin className="text-[#B98235]" size={20} aria-label="Address" />
                </div>
                <div>
                  <h3 className="text-lg font-serif font-bold text-[#241D1A] dark:text-white mb-1">
                    Address
                  </h3>
                  <p className="text-sm text-[#77716D] dark:text-[#D8CEC4] leading-relaxed">
                    {STUDIO_INFO.addressLines.map((line, i) => (
                      <span key={line}>
                        {line}
                        {i < STUDIO_INFO.addressLines.length - 1 && <br />}
                      </span>
                    ))}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-11 h-11 bg-[#F0E7DA] dark:bg-[#322925] border border-[#E8CFA8]/50 dark:border-[#3A302B] rounded-xl flex items-center justify-center shrink-0">
                  <Clock className="text-[#B98235]" size={20} aria-label="Working Hours" />
                </div>
                <div>
                  <h3 className="text-lg font-serif font-bold text-[#241D1A] dark:text-white mb-1">
                    Working Hours
                  </h3>
                  <p className="text-sm text-[#77716D] dark:text-[#D8CEC4]">
                    Sunday to Saturday
                    <br />
                    9:00 AM to 9:00 PM
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-11 h-11 bg-[#F0E7DA] dark:bg-[#322925] border border-[#E8CFA8]/50 dark:border-[#3A302B] rounded-xl flex items-center justify-center shrink-0">
                  <Phone className="text-[#B98235]" size={20} aria-label="Phone" />
                </div>
                <div>
                  <h3 className="text-lg font-serif font-bold text-[#241D1A] dark:text-white mb-1">
                    Phone
                  </h3>
                  <p className="text-sm text-[#77716D] dark:text-[#D8CEC4]">
                    <a
                      href={`tel:${STUDIO_INFO.phone}`}
                      className="hover:text-[#B98235] transition-colors font-medium"
                    >
                      {STUDIO_INFO.phone}
                    </a>
                  </p>
                </div>
              </div>
            </div>

            <a
              href={STUDIO_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="block text-center w-full py-4 bg-[#B98235] text-white rounded-xl font-semibold hover:bg-[#98672A] transition-colors shadow-sm"
            >
              Get Directions
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
