import { useState, useEffect, useRef } from 'react';
import { Menu, X, Moon, Sun, LogOut, ArrowLeft, LayoutDashboard, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { SERVICES_LIST } from '../../lib/studioData';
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
  currentPage,
}: NavbarProps) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const lastScrollY = useRef(0);

  const handleLogout = async () => {
    try {
      await logout();
      setIsMobileMenuOpen(false);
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
    { name: 'Portfolio', id: 'portfolio' },
    { name: 'Services', id: 'services' },
    { name: 'Contact', id: 'contact' },
  ];

  const isSolidNav = isScrolled || currentPage === 'service' || isMobileMenuOpen;

  return (
    <motion.nav
      ref={navRef as React.RefObject<HTMLElement>}
      initial={{ y: -100 }}
      animate={{ y: isVisible ? 0 : -100 }}
      transition={{ duration: 0.25, ease: 'easeInOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isSolidNav
          ? 'bg-white/95 dark:bg-[#1A1512]/95 backdrop-blur-md border-b border-[#E9E1D8] dark:border-[#3A302B] shadow-sm'
          : 'bg-gradient-to-b from-black/50 to-transparent border-b border-transparent'
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 py-3.5">
        <div className="flex items-center justify-between gap-4">
          {/* Brand */}
          <div className="flex items-center gap-3 min-w-0">
            {currentPage === 'service' && (
              <button
                type="button"
                onClick={() => onNavigateHome('services')}
                aria-label="Back to services"
                className="w-9 h-9 rounded-full bg-[#F8F5F0] dark:bg-[#322925] border border-[#E9E1D8] dark:border-[#3A302B] text-[#241D1A] dark:text-white hover:bg-[#B98235] hover:text-white hover:border-[#B98235] flex items-center justify-center transition-colors cursor-pointer shrink-0"
              >
                <ArrowLeft size={16} />
              </button>
            )}
            <button
              type="button"
              onClick={() => onNavigateHome(currentPage === 'service' ? 'services' : 'hero')}
              className={`flex items-center gap-2.5 text-xl sm:text-2xl font-serif font-bold transition-colors cursor-pointer ${
                isSolidNav ? 'text-[#241D1A] dark:text-white' : 'text-white'
              }`}
            >
              <img
                src={logoImg}
                alt="FocusStudio Logo"
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-full object-cover border border-[#E8CFA8]/50"
              />
              <span className="truncate">FocusStudio</span>
            </button>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex flex-1 justify-center items-center gap-7">
            {navLinks.map((link) => (
              <div key={link.id} className="relative">
                <button
                  type="button"
                  onClick={() => {
                    if (link.id === 'services') {
                      setIsServicesOpen((prev) => !prev);
                    } else if (link.id === 'hero') {
                      onNavigateHome();
                      setIsServicesOpen(false);
                    } else {
                      scrollToSection(link.id);
                      setIsServicesOpen(false);
                    }
                  }}
                  className={`transition-colors font-semibold tracking-wider uppercase text-xs flex items-center gap-1 cursor-pointer ${
                    isSolidNav
                      ? 'text-[#241D1A] dark:text-white hover:text-[#B98235] dark:hover:text-[#E8CFA8]'
                      : 'text-white hover:text-[#E8CFA8]'
                  }`}
                >
                  {link.name}
                  {link.id === 'services' && (
                    <ChevronDown
                      size={14}
                      className={`transition-transform duration-200 ${isServicesOpen ? 'rotate-180' : ''}`}
                    />
                  )}
                </button>

                <AnimatePresence>
                  {link.id === 'services' && isServicesOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{ duration: 0.18 }}
                      className="absolute top-full mt-4 left-1/2 -translate-x-1/2 bg-white dark:bg-[#241D1A] border border-[#E9E1D8] dark:border-[#3A302B] rounded-2xl shadow-xl py-2 w-56 overflow-hidden"
                    >
                      {SERVICES_LIST.map((service) => (
                        <button
                          type="button"
                          key={service}
                          onClick={() => {
                            onNavigateService(service);
                            setIsServicesOpen(false);
                          }}
                          className="block w-full text-left px-4 py-2.5 text-sm text-[#241D1A] dark:text-[#D8CEC4] hover:bg-[#F0E7DA] dark:hover:bg-[#322925] hover:text-[#B98235] dark:hover:text-[#E8CFA8] transition-colors cursor-pointer"
                        >
                          {service}
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-3 justify-end">
            <button
              type="button"
              onClick={toggleDarkMode}
              aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
              className={`p-2.5 rounded-full transition-colors cursor-pointer ${
                isSolidNav
                  ? 'hover:bg-[#F0E7DA] dark:hover:bg-[#322925] text-[#241D1A] dark:text-white'
                  : 'hover:bg-white/15 text-white'
              }`}
            >
              {darkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            {user ? (
              <>
                <button
                  type="button"
                  onClick={() => navigate('/dashboard')}
                  className={`px-4 py-2 rounded-full text-sm font-semibold transition-colors flex items-center gap-1.5 cursor-pointer ${
                    isSolidNav
                      ? 'bg-[#F0E7DA] dark:bg-[#322925] text-[#241D1A] dark:text-[#E8CFA8] hover:bg-[#E8CFA8]/60'
                      : 'bg-white/15 text-white hover:bg-white/25'
                  }`}
                >
                  <LayoutDashboard size={15} />
                  Dashboard
                </button>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="px-4 py-2 bg-[#B98235] text-white rounded-full text-sm font-semibold hover:bg-[#98672A] transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                  <LogOut size={15} />
                  Logout
                </button>
              </>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => navigate('/login')}
                  className={`px-4 py-2 rounded-full text-sm transition-colors font-semibold cursor-pointer ${
                    isSolidNav
                      ? 'text-[#241D1A] dark:text-white hover:bg-[#F0E7DA] dark:hover:bg-[#322925] hover:text-[#B98235]'
                      : 'text-white hover:bg-white/15'
                  }`}
                >
                  Admin
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection('contact')}
                  className="px-5 py-2 bg-[#B98235] text-white rounded-full text-sm hover:bg-[#98672A] transition-colors font-semibold cursor-pointer"
                >
                  Book Now
                </button>
              </>
            )}
          </div>

          {/* Mobile Menu Controls */}
          <div className="lg:hidden flex items-center gap-2">
            <button
              type="button"
              onClick={toggleDarkMode}
              aria-label="Toggle theme"
              className={`p-2 rounded-full transition-colors ${
                isSolidNav
                  ? 'hover:bg-[#F0E7DA] dark:hover:bg-[#322925] text-[#241D1A] dark:text-white'
                  : 'hover:bg-white/15 text-white'
              }`}
            >
              {darkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen((prev) => !prev)}
              aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
              className={`p-2 transition-colors ${
                isSolidNav ? 'text-[#241D1A] dark:text-white' : 'text-white'
              }`}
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
              className="lg:hidden mt-3 pb-4 overflow-hidden"
            >
              {navLinks.map((link) => (
                <div key={link.id}>
                  <button
                    type="button"
                    onClick={() => {
                      if (link.id === 'services') {
                        setIsServicesOpen((prev) => !prev);
                      } else if (link.id === 'hero') {
                        onNavigateHome();
                        setIsMobileMenuOpen(false);
                      } else {
                        scrollToSection(link.id);
                        setIsServicesOpen(false);
                      }
                    }}
                    className="flex justify-between items-center w-full text-left py-3 text-[#241D1A] dark:text-white hover:text-[#B98235] font-semibold uppercase text-sm tracking-wide border-b border-[#E9E1D8] dark:border-[#3A302B]"
                  >
                    <span>{link.name}</span>
                    {link.id === 'services' && (
                      <ChevronDown
                        size={16}
                        className={`transition-transform ${isServicesOpen ? 'rotate-180' : ''}`}
                      />
                    )}
                  </button>
                  {link.id === 'services' && isServicesOpen && (
                    <div className="pl-4 py-2 flex flex-col gap-2.5 border-b border-[#E9E1D8] dark:border-[#3A302B]">
                      {SERVICES_LIST.map((service) => (
                        <button
                          type="button"
                          key={service}
                          onClick={() => {
                            onNavigateService(service);
                            setIsServicesOpen(false);
                            setIsMobileMenuOpen(false);
                          }}
                          className="text-left text-sm font-medium text-[#77716D] dark:text-[#D8CEC4] hover:text-[#B98235]"
                        >
                          {service}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ))}

              <div className="flex flex-col gap-2.5 mt-4">
                {user ? (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        setIsMobileMenuOpen(false);
                        navigate('/dashboard');
                      }}
                      className="w-full px-5 py-2.5 bg-[#F0E7DA] dark:bg-[#322925] text-[#241D1A] dark:text-[#E8CFA8] rounded-full font-semibold text-sm flex items-center justify-center gap-2"
                    >
                      <LayoutDashboard size={16} />
                      Admin Dashboard
                    </button>
                    <button
                      type="button"
                      onClick={handleLogout}
                      className="w-full px-5 py-2.5 bg-[#B98235] text-white rounded-full font-semibold text-sm flex items-center justify-center gap-2"
                    >
                      <LogOut size={16} />
                      Logout
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        setIsMobileMenuOpen(false);
                        navigate('/login');
                      }}
                      className="w-full px-5 py-2.5 border border-[#E9E1D8] dark:border-[#3A302B] text-[#241D1A] dark:text-white rounded-full font-semibold text-sm"
                    >
                      Admin Login
                    </button>
                    <button
                      type="button"
                      onClick={() => scrollToSection('contact')}
                      className="w-full px-5 py-2.5 bg-[#B98235] text-white rounded-full hover:bg-[#98672A] transition-colors font-semibold text-sm"
                    >
                      Book Now
                    </button>
                  </>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  );
}
