import type { ReactNode } from 'react';
import { motion } from 'motion/react';
import AdminNavbar from './AdminNavbar';

interface AdminLayoutProps {
  children: ReactNode;
  darkMode?: boolean;
  toggleDarkMode?: () => void;
}

export default function AdminLayout({ children, darkMode, toggleDarkMode }: AdminLayoutProps) {
  return (
    <div className="min-h-screen bg-[#F8F5F0] dark:bg-[#1A1512] text-[#241D1A] dark:text-white transition-colors">
      <AdminNavbar darkMode={darkMode} toggleDarkMode={toggleDarkMode} />

      <main className="lg:ml-64 pt-20 lg:pt-8 pb-12 px-4 sm:px-6 lg:px-10 min-h-screen">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="max-w-7xl mx-auto"
        >
          {children}
        </motion.div>
      </main>
    </div>
  );
}
