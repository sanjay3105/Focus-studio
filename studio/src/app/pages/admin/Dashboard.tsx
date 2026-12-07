import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  ArrowRight,
  Camera,
  CheckCircle2,
  Cloud,
  ExternalLink,
  Heart,
  Image as ImageIcon,
  Layers,
  LayoutTemplate,
  MessageSquare,
  ShieldCheck,
  Upload,
  XCircle,
} from 'lucide-react';
import AdminLayout from '../../components/admin/AdminLayout';
import { useAuth } from '../../../context/AuthContext';
import {
  fetchGalleryFromSheets,
  isCloudinaryConfigured,
  isSheetsConfigured,
  type GallerySheetRecord,
} from '../../../lib/services';
import { PORTFOLIO_IMAGES, SERVICES_LIST, STUDIO_INFO } from '../../../lib/studioData';

interface DashboardProps {
  darkMode?: boolean;
  toggleDarkMode?: () => void;
}

export default function Dashboard({ darkMode, toggleDarkMode }: DashboardProps) {
  const { user, isConfigured: isAuthConfigured } = useAuth();
  const navigate = useNavigate();
  const [cloudGallery, setCloudGallery] = useState<GallerySheetRecord[]>([]);
  const [loadingGallery, setLoadingGallery] = useState(true);

  useEffect(() => {
    let active = true;
    async function load() {
      setLoadingGallery(true);
      const items = await fetchGalleryFromSheets();
      if (active) {
        setCloudGallery(items);
        setLoadingGallery(false);
      }
    }
    load();
    return () => {
      active = false;
    };
  }, []);

  const totalShowcaseCount =
    cloudGallery.length > 0 ? cloudGallery.length : PORTFOLIO_IMAGES.length;

  const stats = [
    {
      label: cloudGallery.length > 0 ? 'Cloud Gallery Photos' : 'Showcase Photos',
      value: loadingGallery ? '—' : String(totalShowcaseCount),
      subtitle:
        cloudGallery.length > 0
          ? 'Synced from Google Sheets'
          : 'Curated local studio portfolio',
      icon: ImageIcon,
    },
    {
      label: 'Service Categories',
      value: String(SERVICES_LIST.length),
      subtitle: 'Active photography services',
      icon: Layers,
    },
    {
      label: 'Client Enquiries',
      value: '0',
      subtitle: 'Database sync scheduled in Phase 2',
      icon: MessageSquare,
    },
    {
      label: 'Wedding Websites',
      value: '0',
      subtitle: 'Template workflow starts in Phase 3',
      icon: Heart,
    },
  ];

  const recentUploads =
    cloudGallery.length > 0
      ? cloudGallery.slice(-4).reverse().map((item) => ({
          url: item.url,
          title: item.title || 'Untitled Photo',
          category: item.category || 'General',
          source: 'Cloud' as const,
        }))
      : PORTFOLIO_IMAGES.slice(0, 4).map((item) => ({
          url: item.url,
          title: item.alt,
          category: item.category || 'Portfolio',
          source: 'Showcase' as const,
        }));

  const integrationChecks = [
    {
      name: 'Firebase Admin Auth',
      ready: isAuthConfigured && Boolean(user),
      detail: user?.email ? `Active session (${user.email})` : 'Configured',
    },
    {
      name: 'Cloudinary Media Upload',
      ready: isCloudinaryConfigured,
      detail: isCloudinaryConfigured
        ? 'Upload preset configured'
        : 'Set VITE_CLOUDINARY_* env vars',
    },
    {
      name: 'Google Sheets Gallery Sync',
      ready: isSheetsConfigured,
      detail: isSheetsConfigured
        ? `${cloudGallery.length} cloud item(s) loaded`
        : 'Set VITE_GOOGLE_SHEET_API env var',
    },
  ];

  return (
    <AdminLayout darkMode={darkMode} toggleDarkMode={toggleDarkMode}>
      {/* Welcome & Studio Overview */}
      <header className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#B98235] mb-2">
            {STUDIO_INFO.name} · Studio Overview
          </p>
          <h1 className="text-3xl md:text-4xl font-bold text-[#241D1A] dark:text-white font-serif">
            Welcome back{user?.email ? `, ${user.email.split('@')[0]}` : ''}
          </h1>
          <p className="text-sm text-[#77716D] dark:text-[#D8CEC4] mt-1">
            Manage your curated wedding portfolio, service galleries, and studio configuration.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => navigate('/upload')}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#B98235] hover:bg-[#98672A] text-white text-sm font-semibold shadow-sm transition-colors cursor-pointer"
          >
            <Upload size={16} />
            Upload Images
          </button>
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white dark:bg-[#241D1A] border border-[#E9E1D8] dark:border-[#3A302B] text-[#241D1A] dark:text-white hover:border-[#B98235] text-sm font-medium transition-colors"
          >
            <ExternalLink size={16} className="text-[#B98235]" />
            View Public Site
          </Link>
        </div>
      </header>

      {/* Statistics Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.06 }}
              className="bg-white dark:bg-[#241D1A] p-6 rounded-2xl border border-[#E9E1D8] dark:border-[#3A302B] shadow-xs hover:shadow-md transition-shadow"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#77716D] dark:text-[#D8CEC4]">
                  {stat.label}
                </span>
                <div className="w-10 h-10 rounded-xl bg-[#F0E7DA] dark:bg-[#322925] border border-[#E8CFA8]/50 dark:border-[#3A302B] flex items-center justify-center text-[#B98235]">
                  <Icon size={18} />
                </div>
              </div>
              <div className="text-3xl font-serif font-bold text-[#241D1A] dark:text-white mb-1">
                {stat.value}
              </div>
              <p className="text-xs text-[#77716D] dark:text-[#D8CEC4]">{stat.subtitle}</p>
            </motion.div>
          );
        })}
      </section>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Recent Gallery Uploads */}
        <section className="lg:col-span-2 bg-white dark:bg-[#241D1A] p-6 md:p-7 rounded-2xl border border-[#E9E1D8] dark:border-[#3A302B] shadow-xs">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h2 className="text-xl font-serif font-bold text-[#241D1A] dark:text-white">
                {cloudGallery.length > 0 ? 'Recent Gallery Uploads' : 'Curated Showcase Preview'}
              </h2>
              <p className="text-xs text-[#77716D] dark:text-[#D8CEC4] mt-0.5">
                {cloudGallery.length > 0
                  ? 'Latest photos synced from your cloud gallery'
                  : 'No cloud uploads synced yet — displaying curated local showcase items'}
              </p>
            </div>
            <Link
              to="/gallery-manager"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#B98235] hover:text-[#98672A] transition-colors"
            >
              Manage All
              <ArrowRight size={14} />
            </Link>
          </div>

          {loadingGallery ? (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {[0, 1, 2, 3].map((slot) => (
                <div
                  key={slot}
                  className="aspect-square rounded-xl bg-[#F0E7DA] dark:bg-[#322925] animate-pulse"
                />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
              {recentUploads.map((item, idx) => (
                <div
                  key={`${item.url}-${idx}`}
                  className="group rounded-xl overflow-hidden border border-[#E9E1D8] dark:border-[#3A302B] bg-[#F8F5F0] dark:bg-[#1A1512]"
                >
                  <div className="aspect-[4/3] overflow-hidden">
                    <img
                      src={item.url}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-3">
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="text-[10px] font-semibold uppercase tracking-wider text-[#B98235] truncate">
                        {item.category}
                      </span>
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#F0E7DA] dark:bg-[#322925] text-[#77716D] dark:text-[#D8CEC4]">
                        {item.source}
                      </span>
                    </div>
                    <p className="text-xs font-medium text-[#241D1A] dark:text-white truncate">
                      {item.title}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Quick Actions */}
        <section className="bg-white dark:bg-[#241D1A] p-6 md:p-7 rounded-2xl border border-[#E9E1D8] dark:border-[#3A302B] shadow-xs flex flex-col justify-between">
          <div>
            <h2 className="text-xl font-serif font-bold text-[#241D1A] dark:text-white mb-1">
              Quick Actions
            </h2>
            <p className="text-xs text-[#77716D] dark:text-[#D8CEC4] mb-5">
              Common studio workflows
            </p>

            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => navigate('/upload')}
                className="flex flex-col items-start p-4 rounded-xl bg-[#F8F5F0] dark:bg-[#1A1512] border border-[#E9E1D8] dark:border-[#3A302B] hover:border-[#B98235] transition-colors text-left cursor-pointer group"
              >
                <Upload className="text-[#B98235] mb-3 group-hover:scale-110 transition-transform" size={20} />
                <span className="text-sm font-semibold text-[#241D1A] dark:text-white">
                  Add Photo
                </span>
                <span className="text-[11px] text-[#77716D] dark:text-[#D8CEC4]">
                  Cloudinary upload
                </span>
              </button>

              <button
                type="button"
                onClick={() => navigate('/gallery-manager')}
                className="flex flex-col items-start p-4 rounded-xl bg-[#F8F5F0] dark:bg-[#1A1512] border border-[#E9E1D8] dark:border-[#3A302B] hover:border-[#B98235] transition-colors text-left cursor-pointer group"
              >
                <ImageIcon className="text-[#B98235] mb-3 group-hover:scale-110 transition-transform" size={20} />
                <span className="text-sm font-semibold text-[#241D1A] dark:text-white">
                  Manage Gallery
                </span>
                <span className="text-[11px] text-[#77716D] dark:text-[#D8CEC4]">
                  Filter & organize
                </span>
              </button>

              <button
                type="button"
                onClick={() => navigate('/weddings')}
                className="flex flex-col items-start p-4 rounded-xl bg-[#F8F5F0] dark:bg-[#1A1512] border border-[#E9E1D8] dark:border-[#3A302B] hover:border-[#B98235] transition-colors text-left cursor-pointer group"
              >
                <Heart className="text-[#B98235] mb-3 group-hover:scale-110 transition-transform" size={20} />
                <span className="text-sm font-semibold text-[#241D1A] dark:text-white">
                  Weddings
                </span>
                <span className="text-[11px] text-[#77716D] dark:text-[#D8CEC4]">
                  Phase 3 roadmap
                </span>
              </button>

              <button
                type="button"
                onClick={() => navigate('/templates')}
                className="flex flex-col items-start p-4 rounded-xl bg-[#F8F5F0] dark:bg-[#1A1512] border border-[#E9E1D8] dark:border-[#3A302B] hover:border-[#B98235] transition-colors text-left cursor-pointer group"
              >
                <LayoutTemplate className="text-[#B98235] mb-3 group-hover:scale-110 transition-transform" size={20} />
                <span className="text-sm font-semibold text-[#241D1A] dark:text-white">
                  Templates
                </span>
                <span className="text-[11px] text-[#77716D] dark:text-[#D8CEC4]">
                  Phase 4 roadmap
                </span>
              </button>
            </div>
          </div>

          <div className="mt-5 pt-4 border-t border-[#E9E1D8] dark:border-[#3A302B] flex items-center justify-between text-xs text-[#77716D] dark:text-[#D8CEC4]">
            <span>Studio Contact</span>
            <span className="font-medium text-[#241D1A] dark:text-white">{STUDIO_INFO.phone}</span>
          </div>
        </section>
      </div>

      {/* Bottom Grid: Recent Enquiries (Honest Empty State) & Recent Activity / System Status */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Enquiries */}
        <section className="bg-white dark:bg-[#241D1A] p-6 md:p-7 rounded-2xl border border-[#E9E1D8] dark:border-[#3A302B] shadow-xs">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-xl font-serif font-bold text-[#241D1A] dark:text-white">
              Recent Enquiries
            </h2>
            <span className="text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#F0E7DA] dark:bg-[#322925] text-[#B98235]">
              Phase 2 Pending
            </span>
          </div>

          <div className="rounded-2xl border border-dashed border-[#E9E1D8] dark:border-[#3A302B] bg-[#F8F5F0] dark:bg-[#1A1512] p-8 text-center">
            <div className="w-12 h-12 rounded-full bg-[#F0E7DA] dark:bg-[#322925] text-[#B98235] flex items-center justify-center mx-auto mb-3">
              <MessageSquare size={22} />
            </div>
            <h3 className="text-base font-serif font-semibold text-[#241D1A] dark:text-white mb-1">
              No Saved Enquiries Yet
            </h3>
            <p className="text-xs text-[#77716D] dark:text-[#D8CEC4] max-w-sm mx-auto leading-relaxed">
              Live customer enquiries from the public Contact form will be stored and listed here once the database persistence layer is connected in Phase 2.
            </p>
          </div>
        </section>

        {/* Recent Activity & Integration Health */}
        <section className="bg-white dark:bg-[#241D1A] p-6 md:p-7 rounded-2xl border border-[#E9E1D8] dark:border-[#3A302B] shadow-xs">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-xl font-serif font-bold text-[#241D1A] dark:text-white">
              Studio System & Activity
            </h2>
            <ShieldCheck className="text-[#B98235]" size={20} />
          </div>

          <div className="space-y-3">
            {integrationChecks.map((item) => (
              <div
                key={item.name}
                className="flex items-center justify-between gap-4 p-3.5 rounded-xl bg-[#F8F5F0] dark:bg-[#1A1512] border border-[#E9E1D8] dark:border-[#3A302B]"
              >
                <div className="flex items-center gap-3 min-w-0">
                  {item.ready ? (
                    <CheckCircle2 className="text-emerald-600 dark:text-emerald-400 shrink-0" size={18} />
                  ) : (
                    <XCircle className="text-[#B98235] shrink-0" size={18} />
                  )}
                  <div className="min-w-0">
                    <div className="text-sm font-medium text-[#241D1A] dark:text-white truncate">
                      {item.name}
                    </div>
                    <div className="text-xs text-[#77716D] dark:text-[#D8CEC4] truncate">
                      {item.detail}
                    </div>
                  </div>
                </div>
                <span
                  className={`text-[11px] font-semibold px-2.5 py-1 rounded-full shrink-0 ${
                    item.ready
                      ? 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                      : 'bg-[#F0E7DA] dark:bg-[#322925] text-[#98672A] dark:text-[#E8CFA8]'
                  }`}
                >
                  {item.ready ? 'Connected' : 'Setup Needed'}
                </span>
              </div>
            ))}

            <div className="flex items-center gap-3 p-3.5 rounded-xl bg-[#F8F5F0] dark:bg-[#1A1512] border border-[#E9E1D8] dark:border-[#3A302B]">
              <div className="w-8 h-8 rounded-lg bg-[#F0E7DA] dark:bg-[#322925] flex items-center justify-center text-[#B98235] shrink-0">
                <Camera size={16} />
              </div>
              <div className="text-xs text-[#77716D] dark:text-[#D8CEC4]">
                <span className="font-medium text-[#241D1A] dark:text-white">
                  Phase 1 Active:
                </span>{' '}
                Admin portal, protected routes, and Focus Studio design tokens are active.
              </div>
              <Cloud className="text-[#77716D] ml-auto shrink-0" size={15} />
            </div>
          </div>
        </section>
      </div>
    </AdminLayout>
  );
}
