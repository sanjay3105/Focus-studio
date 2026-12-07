import { motion } from 'motion/react';
import { Camera } from 'lucide-react';

interface LoadingProps {
  message?: string;
}

export default function Loading({ message = 'Preparing Focus Studio...' }: LoadingProps) {
  return (
    <div className="fixed inset-0 z-[100] bg-[#F8F5F0] dark:bg-[#1A1512] flex items-center justify-center p-6 transition-colors">
      <div className="text-center max-w-xs">
        <motion.div
          animate={{ scale: [1, 1.06, 1] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          className="mx-auto mb-6 w-20 h-20 rounded-2xl bg-[#241D1A] dark:bg-[#2E2521] border border-[#E8CFA8]/40 flex items-center justify-center shadow-lg"
        >
          <Camera className="text-[#B98235]" size={34} strokeWidth={1.6} />
        </motion.div>

        <h1 className="text-3xl font-serif font-bold text-[#241D1A] dark:text-white tracking-tight mb-2">
          Focus Studio
        </h1>
        <p className="text-sm text-[#77716D] dark:text-[#D8CEC4] mb-6">{message}</p>

        <div className="flex gap-2 justify-center">
          {[0, 1, 2].map((i) => (
            <motion.span
              key={i}
              animate={{ opacity: [0.3, 1, 0.3], y: [0, -4, 0] }}
              transition={{ duration: 0.9, repeat: Infinity, delay: i * 0.18 }}
              className="w-2 h-2 rounded-full bg-[#B98235]"
            />
          ))}
        </div>
      </div>
    </div>
  );
}
