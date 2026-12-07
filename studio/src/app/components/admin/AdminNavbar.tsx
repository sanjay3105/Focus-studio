import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import {
  Camera,
  ExternalLink,
  Heart,
  Image,
  LayoutDashboard,
  LayoutTemplate,
  LogOut,
  Menu,
  MessageSquare,
  Moon,
  Settings,
  Sun,
  Upload,
  X,
} from 'lucide-react';
import { useAuth } from '../../../context/AuthContext';
import { toast } from 'sonner';

interface AdminNavbarProps {
  darkMode?: boolean;
  toggleDarkMode?: () => void;
}

interface NavItem {
  label: string;
  to: string;
  icon: typeof LayoutDashboard;
  badge?: string;
}

const ADMIN_NAV_ITEMS: NavItem[] = [
  { label: 'Dashboard', to: '/dashboard', icon: LayoutDashboard },
  { label: 'Enquiries', to: '/enquiries', icon: MessageSquare },
  { label: 'Weddings', to: '/weddings', icon: Heart, badge: 'Soon' },
  { label: 'Templates', to: '/templates', icon: LayoutTemplate, badge: 'Soon' },
  { label: 'Gallery', to: '/gallery-manager', icon: Image },
  { label: 'Upload Images', to: '/upload', icon: Upload },
  { label: 'Settings', to: '/settings', icon: Settings },
];

export default function AdminNavbar({ darkMode = false, toggleDarkMode }: AdminNavbarProps) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = async () => {
    try {
      await logout();
      toast.success('Signed out of Focus Studio');
      navigate('/login');
    } catch (error) {
      console.error('Logout failed', error);
      toast.error('Failed to sign out');
    }
  };

  const SidebarContent = ({ onNavigate }: { onNavigate?: () => void }) => (
    <div className="flex flex-col h-full bg-[#241D1A] text-white border-r border-[#3A302B]">
      {/* Brand */}
      <div className="px-6 py-6 border-b border-[#3A302B] flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#322925] border border-[#B98235]/40 flex items-center justify-center shrink-0">
            <Camera className="text-[#B98235]" size={20} strokeWidth={1.75} />
          </div>
          <div>
            <div className="font-serif text-lg font-bold tracking-tight text-white leading-none">
              Focus Studio
            </div>
            <div className="text-[11px] uppercase tracking-[0.2em] text-[#E8CFA8] mt-1">
              Admin Portal
            </div>
          </div>
        </div>
        {onNavigate && (
          <button
            type="button"
            onClick={onNavigate}
            aria-label="Close navigation menu"
            className="lg:hidden p-2 rounded-lg text-[#D8CEC4] hover:text-white hover:bg-[#322925]"
          >
            <X size={20} />
          </button>
        )}
      </div>

      {/* Navigation Links */}
      <div className="flex-1 px-4 py-6 space-y-1.5 overflow-y-auto">
        {ADMIN_NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={onNavigate}
              className={({ isActive }) =>
                `flex items-center justify-between gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-[#B98235] text-white shadow-sm'
                    : 'text-[#D8CEC4] hover:bg-[#322925] hover:text-white'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span className="flex items-center gap-3">
                    <Icon
                      size={18}
                      className={isActive ? 'text-white' : 'text-[#E8CFA8]'}
                      strokeWidth={1.8}
                    />
                    <span>{item.label}</span>
                  </span>
                  {item.badge && (
                    <span
                      className={`text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                        isActive
                          ? 'bg-white/20 text-white'
                          : 'bg-[#322925] text-[#E8CFA8] border border-[#3A302B]'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </>
              )}
            </NavLink>
          );
        })}
      </div>

      {/* Bottom Utilities */}
      <div className="p-4 border-t border-[#3A302B] space-y-2">
        {user?.email && (
          <div className="px-3 py-2 rounded-xl bg-[#1A1512] border border-[#3A302B] text-xs">
            <div className="text-[#77716D] uppercase tracking-wider text-[10px]">Signed in</div>
            <div className="text-[#E8CFA8] font-medium truncate">{user.email}</div>
          </div>
        )}

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              onNavigate?.();
              navigate('/');
            }}
            className="flex-1 flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl text-xs font-medium bg-[#322925] text-[#D8CEC4] hover:text-white hover:bg-[#3A302B] transition-colors cursor-pointer"
          >
            <ExternalLink size={14} />
            Public Site
          </button>

          {toggleDarkMode && (
            <button
              type="button"
              onClick={toggleDarkMode}
              aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
              className="p-2.5 rounded-xl bg-[#322925] text-[#E8CFA8] hover:text-white hover:bg-[#3A302B] transition-colors cursor-pointer"
            >
              {darkMode ? <Sun size={16} /> : <Moon size={16} />}
            </button>
          )}
        </div>

        <button
          type="button"
          onClick={handleLogout}
          className="w-full flex items-center justify-center gap-2.5 px-4 py-2.5 rounded-xl text-sm font-medium bg-red-950/40 hover:bg-red-900/50 text-red-200 border border-red-900/40 transition-colors cursor-pointer"
        >
          <LogOut size={16} />
          Logout
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile / Tablet Top Header */}
      <header className="lg:hidden fixed top-0 left-0 right-0 z-40 h-16 bg-[#241D1A] text-white border-b border-[#3A302B] px-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open admin navigation"
            className="p-2 rounded-xl bg-[#322925] text-[#E8CFA8] hover:text-white"
          >
            <Menu size={20} />
          </button>
          <div className="flex items-center gap-2">
            <Camera className="text-[#B98235]" size={20} />
            <span className="font-serif font-bold text-base">Focus Studio</span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {toggleDarkMode && (
            <button
              type="button"
              onClick={toggleDarkMode}
              aria-label="Toggle theme"
              className="p-2 rounded-xl bg-[#322925] text-[#E8CFA8]"
            >
              {darkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>
          )}
          <button
            type="button"
            onClick={handleLogout}
            aria-label="Logout"
            className="p-2 rounded-xl bg-red-950/50 text-red-200 border border-red-900/40"
          >
            <LogOut size={18} />
          </button>
        </div>
      </header>

      {/* Desktop Fixed Sidebar */}
      <aside className="hidden lg:block fixed top-0 left-0 bottom-0 w-64 z-40">
        <SidebarContent />
      </aside>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="lg:hidden fixed inset-0 z-50 bg-black/60 backdrop-blur-xs"
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 260 }}
              className="lg:hidden fixed top-0 left-0 bottom-0 w-72 z-50 shadow-2xl"
            >
              <SidebarContent onNavigate={() => setMobileOpen(false)} />
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
