import { useCallback, useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { animate, motion } from 'motion/react';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Database,
  ExternalLink,
  Heart,
  Image as ImageIcon,
  Mail,
  MessageSquare,
  Phone,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Upload,
  XCircle,
} from 'lucide-react';
import AdminLayout from '../../components/admin/AdminLayout';
import { useAuth } from '../../../context/AuthContext';
import {
  fetchApiHealth,
  fetchDashboardStats,
  fetchRecentEnquiries,
  fetchRecentGallery,
} from '../../../lib/api/dashboard';
import { isCloudinaryConfigured } from '../../../lib/services';
import type {
  ApiHealthStatus,
  DashboardStats,
  EnquiryRecord,
  GalleryRecord,
} from '../../../lib/types/api';
import { STUDIO_INFO } from '../../../lib/studioData';

interface DashboardProps {
  darkMode?: boolean;
  toggleDarkMode?: () => void;
}

function AnimatedNumber({ value }: { value: number }) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    const controls = animate(0, value, {
      duration: 0.65,
      ease: 'easeOut',
      onUpdate: (latest) => setDisplay(Math.round(latest)),
    });
    return () => controls.stop();
  }, [value]);

  return <span>{display.toLocaleString()}</span>;
}

export default function Dashboard({ darkMode, toggleDarkMode }: DashboardProps) {
  const { user, isConfigured: isAuthConfigured } = useAuth();
  const navigate = useNavigate();

  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [recentEnquiries, setRecentEnquiries] = useState<EnquiryRecord[]>([]);
  const [recentGallery, setRecentGallery] = useState<GalleryRecord[]>([]);
  const [health, setHealth] = useState<ApiHealthStatus | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadDashboard = useCallback(async () => {
    setLoading(true);
    setError(null);
    const healthPromise = fetchApiHealth();

    try {
      const [statsRes, enquiriesRes, galleryRes, healthRes] = await Promise.all([
        fetchDashboardStats(),
        fetchRecentEnquiries(5),
        fetchRecentGallery(6),
        healthPromise,
      ]);
      setStats(statsRes);
      setRecentEnquiries(enquiriesRes);
      setRecentGallery(galleryRes);
      setHealth(healthRes);
    } catch (err) {
      const healthRes = await healthPromise;
      setHealth(healthRes);
      setError(
        err instanceof Error ? err.message : 'Unable to load dashboard statistics from API.'
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadDashboard();
  }, [loadDashboard]);

  const statCards = [
    {
      label: 'Total Gallery Images',
      value: stats?.totalGalleryImages ?? 0,
      subtitle: 'Stored in PostgreSQL',
      icon: ImageIcon,
    },
    {
      label: 'Total Enquiries',
      value: stats?.totalEnquiries ?? 0,
      subtitle: 'All customer submissions',
      icon: MessageSquare,
    },
    {
      label: 'New Enquiries',
      value: stats?.newEnquiries ?? 0,
      subtitle: 'Awaiting first contact',
      icon: Sparkles,
    },
    {
      label: 'Contacted Enquiries',
      value: stats?.contactedEnquiries ?? 0,
      subtitle: 'Follow-up in progress',
      icon: Phone,
    },
    {
      label: 'Confirmed Enquiries',
      value: stats?.confirmedEnquiries ?? 0,
      subtitle: 'Booked sessions',
      icon: CheckCircle2,
    },
    {
      label: 'Wedding Projects',
      value: stats?.totalWeddingProjects ?? 0,
      subtitle: 'Phase 3 foundation ready',
      icon: Heart,
    },
  ];

  const integrationChecks = [
    {
      name: 'Supabase PostgreSQL',
      ready: Boolean(health?.services.database),
      detail: health?.services.databaseMessage || 'API health unavailable',
    },
    {
      name: 'Firebase Auth & Admin SDK',
      ready: isAuthConfigured && Boolean(user) && Boolean(health?.services.firebaseAdmin),
      detail: health?.services.firebaseAdmin
        ? `Verified session (${user?.email || 'admin'})`
        : 'Server Firebase Admin credentials needed',
    },
    {
      name: 'Cloudinary Media Upload',
      ready: isCloudinaryConfigured,
      detail: isCloudinaryConfigured
        ? 'Client upload preset configured'
        : 'Set VITE_CLOUDINARY_* env vars',
    },
  ];

  return (
    <AdminLayout darkMode={darkMode} toggleDarkMode={toggleDarkMode}>
      {/* Welcome & Studio Overview */}
      <header className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#B98235] mb-2">
            {STUDIO_INFO.name} · Live Studio Overview
          </p>
          <h1 className="text-3xl md:text-4xl font-bold text-[#241D1A] dark:text-white font-serif">
            Welcome back{user?.email ? `, ${user.email.split('@')[0]}` : ''}
          </h1>
          <p className="text-sm text-[#77716D] dark:text-[#D8CEC4] mt-1">
            Monitor real enquiries, manage database-backed gallery media, and prepare client workflows.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={loadDashboard}
            disabled={loading}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white dark:bg-[#241D1A] border border-[#E9E1D8] dark:border-[#3A302B] text-[#241D1A] dark:text-white hover:border-[#B98235] text-sm font-medium transition-colors cursor-pointer"
          >
            <RefreshCw size={15} className={loading ? 'animate-spin text-[#B98235]' : 'text-[#B98235]'} />
            Refresh
          </button>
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
            Public Site
          </Link>
        </div>
      </header>

      {/* API Error Alert */}
      {error && (
        <div className="mb-8 p-5 rounded-2xl bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900/50 text-red-700 dark:text-red-300 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <AlertCircle size={20} className="shrink-0 mt-0.5" />
            <div>
              <div className="font-semibold text-sm">Could not load live database metrics</div>
              <p className="text-xs opacity-90 mt-0.5">{error}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={loadDashboard}
            className="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-semibold shrink-0 cursor-pointer"
          >
            Retry
          </button>
        </div>
      )}

      {/* Statistics Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-8">
        {statCards.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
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
                {loading ? (
                  <span className="inline-block w-14 h-8 rounded-lg bg-[#F0E7DA] dark:bg-[#322925] animate-pulse" />
                ) : (
                  <AnimatedNumber value={stat.value} />
                )}
              </div>
              <p className="text-xs text-[#77716D] dark:text-[#D8CEC4]">{stat.subtitle}</p>
            </motion.div>
          );
        })}
      </section>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Recent Enquiries */}
        <section className="lg:col-span-2 bg-white dark:bg-[#241D1A] p-6 md:p-7 rounded-2xl border border-[#E9E1D8] dark:border-[#3A302B] shadow-xs">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h2 className="text-xl font-serif font-bold text-[#241D1A] dark:text-white">
                Recent Enquiries
              </h2>
              <p className="text-xs text-[#77716D] dark:text-[#D8CEC4] mt-0.5">
                Latest customer bookings &amp; enquiries from PostgreSQL
              </p>
            </div>
            <Link
              to="/enquiries"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#B98235] hover:text-[#98672A] transition-colors"
            >
              Manage Enquiries
              <ArrowRight size={14} />
            </Link>
          </div>

          {loading ? (
            <div className="space-y-3">
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  className="h-16 rounded-xl bg-[#F0E7DA] dark:bg-[#322925] animate-pulse"
                />
              ))}
            </div>
          ) : recentEnquiries.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-[#E9E1D8] dark:border-[#3A302B] bg-[#F8F5F0] dark:bg-[#1A1512] p-8 text-center">
              <div className="w-12 h-12 rounded-full bg-[#F0E7DA] dark:bg-[#322925] text-[#B98235] flex items-center justify-center mx-auto mb-3">
                <MessageSquare size={20} />
              </div>
              <h3 className="text-base font-serif font-semibold text-[#241D1A] dark:text-white mb-1">
                No Enquiries Yet
              </h3>
              <p className="text-xs text-[#77716D] dark:text-[#D8CEC4] max-w-sm mx-auto">
                Customer submissions from the Contact form will appear here immediately once submitted.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {recentEnquiries.map((item) => (
                <div
                  key={item.id}
                  onClick={() => navigate('/enquiries')}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-xl bg-[#F8F5F0] dark:bg-[#1A1512] border border-[#E9E1D8] dark:border-[#3A302B] hover:border-[#B98235] transition-colors cursor-pointer"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2.5">
                      <span className="font-semibold text-sm text-[#241D1A] dark:text-white truncate">
                        {item.customerName}
                      </span>
                      <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#F0E7DA] dark:bg-[#322925] text-[#B98235]">
                        {item.status}
                      </span>
                    </div>
                    <div className="text-xs text-[#77716D] dark:text-[#D8CEC4] mt-1">
                      {item.serviceType} ·{' '}
                      {new Date(item.createdAt).toLocaleDateString('en-IN', {
                        day: '2-digit',
                        month: 'short',
                      })}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0" onClick={(e) => e.stopPropagation()}>
                    <a
                      href={`tel:${item.phone}`}
                      className="p-2 rounded-lg bg-white dark:bg-[#241D1A] border border-[#E9E1D8] dark:border-[#3A302B] text-[#B98235] hover:bg-[#B98235] hover:text-white transition-colors"
                      title={item.phone}
                    >
                      <Phone size={14} />
                    </a>
                    <a
                      href={`mailto:${item.email}`}
                      className="p-2 rounded-lg bg-white dark:bg-[#241D1A] border border-[#E9E1D8] dark:border-[#3A302B] text-[#B98235] hover:bg-[#B98235] hover:text-white transition-colors"
                      title={item.email}
                    >
                      <Mail size={14} />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* System Health & Quick Actions */}
        <section className="bg-white dark:bg-[#241D1A] p-6 md:p-7 rounded-2xl border border-[#E9E1D8] dark:border-[#3A302B] shadow-xs space-y-5">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-serif font-bold text-[#241D1A] dark:text-white">
              System Health
            </h2>
            <ShieldCheck className="text-[#B98235]" size={20} />
          </div>

          <div className="space-y-3">
            {integrationChecks.map((item) => (
              <div
                key={item.name}
                className="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-[#F8F5F0] dark:bg-[#1A1512] border border-[#E9E1D8] dark:border-[#3A302B]"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  {item.ready ? (
                    <CheckCircle2 className="text-emerald-600 dark:text-emerald-400 shrink-0" size={17} />
                  ) : (
                    <XCircle className="text-[#B98235] shrink-0" size={17} />
                  )}
                  <div className="min-w-0">
                    <div className="text-xs font-semibold text-[#241D1A] dark:text-white truncate">
                      {item.name}
                    </div>
                    <div className="text-[11px] text-[#77716D] dark:text-[#D8CEC4] truncate">
                      {item.detail}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="pt-2 border-t border-[#E9E1D8] dark:border-[#3A302B] grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => navigate('/enquiries')}
              className="p-3 rounded-xl bg-[#F8F5F0] dark:bg-[#1A1512] border border-[#E9E1D8] dark:border-[#3A302B] hover:border-[#B98235] text-xs font-semibold text-left cursor-pointer"
            >
              View Enquiries →
            </button>
            <button
              type="button"
              onClick={() => navigate('/gallery-manager')}
              className="p-3 rounded-xl bg-[#F8F5F0] dark:bg-[#1A1512] border border-[#E9E1D8] dark:border-[#3A302B] hover:border-[#B98235] text-xs font-semibold text-left cursor-pointer"
            >
              Manage Gallery →
            </button>
          </div>
        </section>
      </div>

      {/* Recent Gallery Uploads */}
      <section className="bg-white dark:bg-[#241D1A] p-6 md:p-7 rounded-2xl border border-[#E9E1D8] dark:border-[#3A302B] shadow-xs">
        <div className="flex items-center justify-between mb-5">
          <div>
            <h2 className="text-xl font-serif font-bold text-[#241D1A] dark:text-white">
              Recent Gallery Uploads
            </h2>
            <p className="text-xs text-[#77716D] dark:text-[#D8CEC4] mt-0.5">
              Latest photographs registered in PostgreSQL
            </p>
          </div>
          <Link
            to="/gallery-manager"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#B98235] hover:text-[#98672A] transition-colors"
          >
            Open Gallery Manager
            <ArrowRight size={14} />
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {[0, 1, 2, 3, 4, 5].map((slot) => (
              <div
                key={slot}
                className="aspect-square rounded-xl bg-[#F0E7DA] dark:bg-[#322925] animate-pulse"
              />
            ))}
          </div>
        ) : recentGallery.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[#E9E1D8] dark:border-[#3A302B] bg-[#F8F5F0] dark:bg-[#1A1512] p-8 text-center">
            <div className="w-12 h-12 rounded-full bg-[#F0E7DA] dark:bg-[#322925] text-[#B98235] flex items-center justify-center mx-auto mb-3">
              <Database size={20} />
            </div>
            <h3 className="text-base font-serif font-semibold text-[#241D1A] dark:text-white mb-1">
              No Database Gallery Uploads Yet
            </h3>
            <p className="text-xs text-[#77716D] dark:text-[#D8CEC4] max-w-md mx-auto mb-4">
              Upload new Cloudinary photos or import legacy Google Sheets gallery items from Gallery Manager. Built-in showcase images continue displaying on the public site.
            </p>
            <button
              type="button"
              onClick={() => navigate('/upload')}
              className="px-5 py-2.5 rounded-xl bg-[#B98235] hover:bg-[#98672A] text-white text-xs font-semibold cursor-pointer"
            >
              Upload First Photo
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {recentGallery.map((item) => (
              <div
                key={item.id}
                className="group rounded-xl overflow-hidden border border-[#E9E1D8] dark:border-[#3A302B] bg-[#F8F5F0] dark:bg-[#1A1512]"
              >
                <div className="aspect-square overflow-hidden">
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-2.5">
                  <div className="text-[10px] font-semibold uppercase tracking-wider text-[#B98235] truncate">
                    {item.category}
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
    </AdminLayout>
  );
}
