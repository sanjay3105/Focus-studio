import { useState, useEffect, useRef } from 'react';
import { Menu, X, Moon, Sun, LogOut, ArrowLeft } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { signOut } from 'firebase/auth';
import { auth } from '../../lib/firebase';

import logoImg from '../../assets/logo.jpeg';

interface NavbarProps {
  darkMode: boolean;
  toggleDarkMode: () => void;
  onNavigateService: (service: string) => void;
  onNavigateHome: (section?: string) => void;
  currentPage: 'home' | 'service';
}

export default function Navbar({ 
  darkMode, 
  toggleDarkMode, 
  onNavigateService, 
  onNavigateHome, 
  currentPage 
}: NavbarProps) {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const lastScrollY = useRef(0);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigate('/');
    } catch (error) {
      console.error('Logout failed', error);
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setIsScrolled(currentScrollY > 50);

      if (currentScrollY < 50) {
        setIsVisible(true);
      } else if (currentScrollY > lastScrollY.current && currentScrollY > 80) {
        setIsVisible(false);
      } else if (currentScrollY < lastScrollY.current) {
        setIsVisible(true);
      }

      lastScrollY.current = currentScrollY;
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setIsServicesOpen(false);
        setIsMobileMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const scrollToSection = (id: string) => {
    if (currentPage !== 'home') {
      onNavigateHome(id);
    } else {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
    setIsMobileMenuOpen(false);
  };

  const navLinks = [
    { name: 'Home', id: 'hero' },
    { name: 'About us', id: 'about' },
    { name: 'Services', id: 'services' },
    { name: 'Contact', id: 'contact' },
  ];


  const isSolidNav = isScrolled || currentPage === 'service';

  return (
    <motion.nav
      ref={navRef as any}
      initial={{ y: -100 }}
      animate={{ y: isVisible ? 0 : -100 }}
      transition={{ duration: 0.25, ease: 'easeInOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isSolidNav
          ? 'bg-white dark:bg-[#1A1512] border-b border-[#E9E1D8] dark:border-[#3A302B] shadow-sm'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3 min-w-[150px]">
            {currentPage === 'service' && (
              <button
                type="button"
                onClick={() => onNavigateHome('services')}
                aria-label="Back to services"
                className="w-10 h-10 rounded-full bg-[#F8F5F0] dark:bg-[#322925] border border-[#E9E1D8] dark:border-[#3A302B] text-[#241D1A] dark:text-white hover:bg-[#B98235] hover:text-white hover:border-[#B98235] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ArrowLeft size={18} />
              </button>
            )}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              onClick={() => onNavigateHome(currentPage === 'service' ? 'services' : 'hero')}
              className={`flex items-center gap-2 text-2xl font-bold transition-colors cursor-pointer ${
                isSolidNav ? 'text-[#241D1A] dark:text-white' : 'text-white'
              }`}
            >
              <img src={logoImg} alt="FocusStudio Logo" className="w-10 h-10 rounded-full object-cover" />
              <span>FocusStudio</span>
            </motion.div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex flex-1 justify-center items-center gap-8">
            {navLinks.map((link, index) => (
              <div key={link.id} className="relative">
                <motion.button
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * index }}
                  onClick={() => {
                    if (link.id === 'services') {
                      setIsServicesOpen(!isServicesOpen);
                    } else if (link.id === 'hero') {
                      onNavigateHome();
                    } else {
                      scrollToSection(link.id);
                      setIsServicesOpen(false);
                    }
                  }}
                  className={`transition-colors font-semibold tracking-wider uppercase text-xs flex items-center gap-1 ${
                    isSolidNav
                      ? 'text-[#241D1A] dark:text-white hover:text-[#B98235] dark:hover:text-[#E8CFA8]'
                      : 'text-white hover:text-[#E8CFA8]'
                  }`}
                >
                  {link.name}
                </motion.button>
                {link.id === 'services' && isServicesOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute top-full mt-4 left-1/2 -translate-x-1/2 bg-white border border-[#E9E1D8] rounded-2xl shadow-lg py-2 w-48 overflow-hidden"
                  >
                    {['Wedding', 'Prewedding', 'Postwedding', 'Engagement', 'Birthday', 'Baby Shower', 'Newborn Shoot', 'Candid Photography', 'School & College Function'].map((service) => (
                      <button
                        key={service}
                        onClick={() => {
                          onNavigateService(service);
                          setIsServicesOpen(false);
                        }}
                        className="block w-full text-left px-4 py-3 text-sm text-[#241D1A] hover:bg-[#F0E7DA] hover:text-[#B98235] transition-colors"
                      >
                        {service}
                      </button>
                    ))}
                  </motion.div>
                )}
              </div>
            ))}
          </div>

          <div className="hidden lg:flex items-center gap-4 min-w-[200px] justify-end">
            <button
              onClick={toggleDarkMode}
              className={`p-3 rounded-full transition-colors ${
                isSolidNav
                  ? 'hover:bg-[#F0E7DA] dark:hover:bg-[#322925] text-[#241D1A] dark:text-white'
                  : 'hover:bg-white/15 text-white'
              }`}
            >
              {darkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>

            {user ? (
              <button
                onClick={handleLogout}
                className="px-6 py-2 bg-[#B98235] text-white rounded-[30px] hover:bg-[#98672A] transition-colors flex items-center gap-2"
              >
                <LogOut size={16} />
                Logout
              </button>
            ) : (
              <button
                onClick={() => navigate('/login')}
                className={`px-6 py-2 rounded-[30px] transition-colors font-semibold ${
                  isSolidNav
                    ? 'text-[#241D1A] dark:text-white hover:bg-[#F0E7DA] dark:hover:bg-[#322925] hover:text-[#B98235]'
                    : 'text-white hover:bg-white/15'
                }`}
              >
                Admin
              </button>
            )}

            <motion.button
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4 }}
              onClick={() => scrollToSection('contact')}
              className="px-6 py-2 bg-[#B98235] text-white rounded-[30px] hover:bg-[#98672A] transition-colors font-semibold"
            >
              Book Now
            </motion.button>
          </div>


          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center gap-4">
            <button
              onClick={toggleDarkMode}
              className={`p-2 rounded-full transition-colors ${
                isSolidNav
                  ? 'hover:bg-[#F0E7DA] text-[#241D1A]'
                  : 'hover:bg-white/15 text-white'
              }`}
            >
              {darkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`p-3 transition-colors ${isSolidNav ? 'text-[#241D1A]' : 'text-white'}`}
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden mt-4 pb-4"
            >
              {navLinks.map((link) => (
                <div key={link.id}>
                  <button
                    onClick={() => {
                      if (link.id === 'services') {
                        setIsServicesOpen(!isServicesOpen);
                      } else {
                        scrollToSection(link.id);
                        setIsServicesOpen(false);
                      }
                    }}
                    className="flex justify-between items-center w-full text-left py-3 text-[#241D1A] hover:text-[#B98235] font-semibold uppercase text-sm tracking-wide border-b border-[#E9E1D8] last:border-0"
                  >
                    {link.name}
                  </button>
                  {link.id === 'services' && isServicesOpen && (
                    <div className="pl-4 py-2 flex flex-col gap-3 border-b border-[#E9E1D8]">
                      {['Wedding', 'Prewedding', 'Postwedding', 'Engagement', 'Birthday', 'Baby Shower', 'Newborn Shoot', 'Candid Photography', 'School & College Function'].map((service) => (
                        <button
                          key={service}
                          onClick={() => {
                            onNavigateService(service);
                            setIsServicesOpen(false);
                            setIsMobileMenuOpen(false);
                          }}
                          className="text-left text-sm font-medium text-[#77716D] hover:text-[#B98235]"
                        >
                          {service}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ))}

              <button
                onClick={() => scrollToSection('contact')}
                className="w-full mt-4 px-6 py-2 bg-[#B98235] text-white rounded-[30px] hover:bg-[#98672A] transition-colors font-semibold"
              >
                Book Now
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  );
}
