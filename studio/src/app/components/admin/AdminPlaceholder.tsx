import { useEffect, useState } from 'react';
import { CheckCircle2, Heart, LayoutTemplate, Moon, Settings, Sun, XCircle } from 'lucide-react';
import AdminLayout from './AdminLayout';
import { useAuth } from '../../../context/AuthContext';
import { fetchApiHealth } from '../../../lib/api/dashboard';
import { isCloudinaryConfigured, isSheetsConfigured } from '../../../lib/services';
import type { ApiHealthStatus } from '../../../lib/types/api';
import { STUDIO_INFO } from '../../../lib/studioData';

interface AdminPlaceholderProps {
  section: 'weddings' | 'templates' | 'settings';
  darkMode?: boolean;
  toggleDarkMode?: () => void;
}

export default function AdminPlaceholder({
  section,
  darkMode = false,
  toggleDarkMode,
}: AdminPlaceholderProps) {
  const { user, isConfigured: isAuthConfigured } = useAuth();
  const [health, setHealth] = useState<ApiHealthStatus | null>(null);

  useEffect(() => {
    if (section !== 'settings') return;
    fetchApiHealth().then(setHealth);
  }, [section]);

  if (section === 'settings') {
    const integrations = [
      { label: 'Firebase Client Authentication', ok: isAuthConfigured },
      { label: 'Express API & Firebase Admin', ok: Boolean(health?.services.firebaseAdmin) },
      { label: 'Supabase PostgreSQL (Prisma)', ok: Boolean(health?.services.database) },
      { label: 'Cloudinary Client Upload', ok: isCloudinaryConfigured },
      { label: 'Cloudinary Server Deletion', ok: Boolean(health?.services.cloudinaryAdmin) },
      { label: 'Legacy Google Sheets Import', ok: isSheetsConfigured },
    ];

    return (
      <AdminLayout darkMode={darkMode} toggleDarkMode={toggleDarkMode}>
        <header className="mb-8">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#B98235] mb-2">
            Preferences &amp; Status
          </p>
          <h1 className="text-3xl font-bold font-serif text-[#241D1A] dark:text-white">
            Studio Settings
          </h1>
          <p className="text-sm text-[#77716D] dark:text-[#D8CEC4] mt-1">
            Review studio profile, theme preference, and backend integration health.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-5xl">
          <section className="bg-white dark:bg-[#241D1A] p-6 rounded-2xl border border-[#E9E1D8] dark:border-[#3A302B] space-y-4">
            <div className="flex items-center gap-3">
              <Settings className="text-[#B98235]" size={20} />
              <h2 className="text-lg font-serif font-bold">Studio Profile</h2>
            </div>

            <div className="space-y-3 text-sm">
              <div className="p-3.5 rounded-xl bg-[#F8F5F0] dark:bg-[#1A1512] border border-[#E9E1D8] dark:border-[#3A302B]">
                <div className="text-xs text-[#77716D] dark:text-[#D8CEC4]">Studio Name</div>
                <div className="font-medium">{STUDIO_INFO.name}</div>
              </div>
              <div className="p-3.5 rounded-xl bg-[#F8F5F0] dark:bg-[#1A1512] border border-[#E9E1D8] dark:border-[#3A302B]">
                <div className="text-xs text-[#77716D] dark:text-[#D8CEC4]">Admin Account</div>
                <div className="font-medium">{user?.email || 'Not signed in'}</div>
              </div>
              <div className="p-3.5 rounded-xl bg-[#F8F5F0] dark:bg-[#1A1512] border border-[#E9E1D8] dark:border-[#3A302B]">
                <div className="text-xs text-[#77716D] dark:text-[#D8CEC4]">Contact &amp; Hours</div>
                <div className="font-medium">
                  {STUDIO_INFO.phone} · {STUDIO_INFO.email}
                </div>
                <div className="text-xs text-[#77716D] dark:text-[#D8CEC4] mt-0.5">
                  {STUDIO_INFO.hours}
                </div>
              </div>
            </div>
          </section>

          <section className="bg-white dark:bg-[#241D1A] p-6 rounded-2xl border border-[#E9E1D8] dark:border-[#3A302B] space-y-5">
            <div>
              <h2 className="text-lg font-serif font-bold mb-1">Appearance &amp; Integrations</h2>
              <p className="text-xs text-[#77716D] dark:text-[#D8CEC4]">
                Switch interface theme and verify backend service status.
              </p>
            </div>

            {toggleDarkMode && (
              <div className="flex items-center justify-between p-4 rounded-xl bg-[#F8F5F0] dark:bg-[#1A1512] border border-[#E9E1D8] dark:border-[#3A302B]">
                <div className="flex items-center gap-3">
                  {darkMode ? (
                    <Moon className="text-[#B98235]" size={18} />
                  ) : (
                    <Sun className="text-[#B98235]" size={18} />
                  )}
                  <div>
                    <div className="text-sm font-semibold">Theme Mode</div>
                    <div className="text-xs text-[#77716D] dark:text-[#D8CEC4]">
                      Currently using {darkMode ? 'Dark Charcoal' : 'Warm Ivory'}
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={toggleDarkMode}
                  className="px-4 py-2 rounded-xl bg-[#B98235] hover:bg-[#98672A] text-white text-xs font-semibold cursor-pointer"
                >
                  Switch to {darkMode ? 'Light' : 'Dark'}
                </button>
              </div>
            )}

            <div className="space-y-2.5">
              {integrations.map((item) => (
                <div
                  key={item.label}
                  className="flex items-center justify-between p-3.5 rounded-xl bg-[#F8F5F0] dark:bg-[#1A1512] border border-[#E9E1D8] dark:border-[#3A302B] text-sm"
                >
                  <span>{item.label}</span>
                  {item.ok ? (
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                      <CheckCircle2 size={15} /> Ready
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#B98235]">
                      <XCircle size={15} /> Needs Setup
                    </span>
                  )}
                </div>
              ))}
            </div>
          </section>
        </div>
      </AdminLayout>
    );
  }

  const isWeddings = section === 'weddings';
  const Icon = isWeddings ? Heart : LayoutTemplate;

  return (
    <AdminLayout darkMode={darkMode} toggleDarkMode={toggleDarkMode}>
      <div className="max-w-2xl mx-auto mt-6 bg-white dark:bg-[#241D1A] rounded-3xl p-8 md:p-12 border border-[#E9E1D8] dark:border-[#3A302B] text-center shadow-xs">
        <div className="w-16 h-16 rounded-2xl bg-[#F0E7DA] dark:bg-[#322925] border border-[#E8CFA8]/60 dark:border-[#3A302B] text-[#B98235] flex items-center justify-center mx-auto mb-5">
          <Icon size={28} />
        </div>
        <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.22em] text-[#B98235] bg-[#F0E7DA] dark:bg-[#322925] px-3 py-1 rounded-full mb-4">
          {isWeddings ? 'Scheduled for Phase 3' : 'Scheduled for Phase 4'}
        </span>
        <h1 className="text-3xl font-serif font-bold text-[#241D1A] dark:text-white mb-3">
          {isWeddings ? 'Wedding Client Management' : 'Wedding Website Templates'}
        </h1>
        <p className="text-sm text-[#77716D] dark:text-[#D8CEC4] leading-relaxed">
          {isWeddings
            ? 'The WeddingProject database model is now ready in PostgreSQL. Wedding intake forms and client management UI will be added in Phase 3.'
            : 'The WeddingTemplate database model is now ready in PostgreSQL. Template selection, preview, and customization UI will be added in Phase 4.'}
        </p>
      </div>
    </AdminLayout>
  );
}
