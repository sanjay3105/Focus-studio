import { useEffect, useState } from 'react';
import { Navigate, Route, Routes, useLocation, useNavigate, useParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Portfolio from './components/Portfolio';
import Features from './components/Features';
import VisualSection from './components/VisualSection';
import Chatbot from './components/Chatbot';
import Contact from './components/Contact';
import Location from './components/Location';
import Footer from './components/Footer';
import ServicePage from './components/ServicePage';
import ProtectedRoute from './components/ProtectedRoute';
import { Toaster } from './components/ui/sonner';

// Admin Pages & Components
import Login from './pages/admin/Login';
import Dashboard from './pages/admin/Dashboard';
import Enquiries from './pages/admin/Enquiries';
import GalleryManager from './components/admin/GalleryManager';
import UploadImage from './components/admin/UploadImage';
import AdminPlaceholder from './components/admin/AdminPlaceholder';

const ADMIN_ROUTES = [
  '/login',
  '/dashboard',
  '/enquiries',
  '/upload',
  '/gallery-manager',
  '/weddings',
  '/templates',
  '/settings',
];

export default function App() {
  const [darkMode, setDarkMode] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('focus-studio-theme') === 'dark';
    }
    return false;
  });
  const navigate = useNavigate();
  const location = useLocation();

  const isServicePage = location.pathname.startsWith('/service/');
  const isAdminPage = ADMIN_ROUTES.some((route) => location.pathname.startsWith(route));

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('focus-studio-theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('focus-studio-theme', 'light');
    }
  }, [darkMode]);

  const toggleDarkMode = () => {
    setDarkMode((prev) => !prev);
  };

  const navigateToService = (service: string) => {
    navigate(`/service/${encodeURIComponent(service)}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToHome = (section = 'hero') => {
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        const element = document.getElementById(section);
        if (element) element.scrollIntoView({ behavior: 'smooth' });
      }, 120);
    } else {
      const element = document.getElementById(section);
      if (element) element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const currentPage = isServicePage ? 'service' : 'home';

  return (
    <div className="min-h-screen bg-[#F8F5F0] dark:bg-[#1A1512] text-[#241D1A] dark:text-white transition-colors">
      <Toaster theme={darkMode ? 'dark' : 'light'} richColors position="top-right" />

      {!isAdminPage && (
        <Navbar
          darkMode={darkMode}
          toggleDarkMode={toggleDarkMode}
          onNavigateService={navigateToService}
          onNavigateHome={navigateToHome}
          currentPage={currentPage}
        />
      )}

      <main>
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <Routes location={location}>
              <Route
                path="/"
                element={
                  <>
                    <Hero />
                    <About />
                    <Portfolio />
                    <Features onNavigateService={navigateToService} />
                    <VisualSection />
                    <Contact />
                    <Location />
                  </>
                }
              />

              <Route
                path="/service/:serviceName"
                element={
                  <ServicePageWrapper
                    onBack={() => navigateToHome('services')}
                    onBook={() => navigateToHome('contact')}
                  />
                }
              />

              <Route path="/login" element={<Login />} />

              <Route
                path="/dashboard"
                element={
                  <ProtectedRoute>
                    <Dashboard darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/enquiries"
                element={
                  <ProtectedRoute>
                    <Enquiries darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/upload"
                element={
                  <ProtectedRoute>
                    <UploadImage darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/gallery-manager"
                element={
                  <ProtectedRoute>
                    <GalleryManager darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/weddings"
                element={
                  <ProtectedRoute>
                    <AdminPlaceholder section="weddings" darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/templates"
                element={
                  <ProtectedRoute>
                    <AdminPlaceholder section="templates" darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/settings"
                element={
                  <ProtectedRoute>
                    <AdminPlaceholder section="settings" darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
                  </ProtectedRoute>
                }
              />

              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </motion.div>
        </AnimatePresence>
      </main>

      {!isAdminPage && <Footer onNavigateService={navigateToService} onNavigateHome={navigateToHome} />}
      {!isAdminPage && <Chatbot onNavigateHome={navigateToHome} />}
    </div>
  );
}

function ServicePageWrapper({ onBack, onBook }: { onBack: () => void; onBook: () => void }) {
  const { serviceName } = useParams();
  const decoded = serviceName ? decodeURIComponent(serviceName) : '';
  return <ServicePage serviceName={decoded} onBack={onBack} onBook={onBook} />;
}
