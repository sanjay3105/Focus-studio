import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  AlertCircle,
  Calendar,
  Eye,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  RefreshCw,
  Search,
  Trash2,
  X,
} from 'lucide-react';
import { toast } from 'sonner';
import AdminLayout from '../../components/admin/AdminLayout';
import {
  deleteEnquiry,
  fetchEnquiries,
  updateEnquiry,
} from '../../../lib/api/enquiries';
import type { EnquiryRecord, EnquiryStatus } from '../../../lib/types/api';
import { SERVICES_LIST } from '../../../lib/studioData';

interface EnquiriesProps {
  darkMode?: boolean;
  toggleDarkMode?: () => void;
}

const ENQUIRY_STATUSES: EnquiryStatus[] = [
  'NEW',
  'CONTACTED',
  'CONFIRMED',
  'COMPLETED',
  'CANCELLED',
];

const STATUS_BADGE_CLASSES: Record<EnquiryStatus, string> = {
  NEW: 'bg-amber-500/15 text-[#98672A] dark:text-[#E8CFA8] border-amber-500/30',
  CONTACTED: 'bg-[#F0E7DA] dark:bg-[#322925] text-[#241D1A] dark:text-[#E8CFA8] border-[#E8CFA8]/60',
  CONFIRMED: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30',
  COMPLETED: 'bg-[#241D1A] text-white dark:bg-[#E8CFA8] dark:text-[#241D1A] border-[#3A302B]',
  CANCELLED: 'bg-red-500/10 text-red-700 dark:text-red-300 border-red-500/30',
};

function formatDate(dateStr?: string | null) {
  if (!dateStr) return '—';
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return '—';
  return d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
}

export default function Enquiries({ darkMode, toggleDarkMode }: EnquiriesProps) {
  const [enquiries, setEnquiries] = useState<EnquiryRecord[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [serviceFilter, setServiceFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState<EnquiryStatus | 'ALL'>('ALL');

  const [selectedEnquiry, setSelectedEnquiry] = useState<EnquiryRecord | null>(null);
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
      setPage(1);
    }, 280);
    return () => clearTimeout(timer);
  }, [search]);

  const loadEnquiries = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetchEnquiries({
        page,
        limit: 12,
        search: debouncedSearch,
        serviceType: serviceFilter,
        status: statusFilter,
      });
      setEnquiries(res.items);
      setTotal(res.pagination.total);
      setTotalPages(res.pagination.totalPages);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Failed to load enquiries.';
      setError(msg);
    } finally {
      setLoading(false);
    }
  }, [page, debouncedSearch, serviceFilter, statusFilter]);

  useEffect(() => {
    loadEnquiries();
  }, [loadEnquiries]);

  const handleStatusChange = async (id: string, nextStatus: EnquiryStatus) => {
    setUpdatingId(id);
    try {
      const updated = await updateEnquiry(id, { status: nextStatus });
      setEnquiries((prev) => prev.map((item) => (item.id === id ? updated : item)));
      if (selectedEnquiry?.id === id) {
        setSelectedEnquiry(updated);
      }
      toast.success(`Status updated to ${nextStatus}`);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to update status');
    } finally {
      setUpdatingId(null);
    }
  };

  const handleDelete = async (item: EnquiryRecord) => {
    if (!window.confirm(`Delete enquiry from "${item.customerName}"? This cannot be undone.`)) {
      return;
    }
    setDeletingId(item.id);
    try {
      await deleteEnquiry(item.id);
      setEnquiries((prev) => prev.filter((e) => e.id !== item.id));
      setTotal((prev) => Math.max(0, prev - 1));
      if (selectedEnquiry?.id === item.id) {
        setSelectedEnquiry(null);
      }
      toast.success('Enquiry deleted');
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to delete enquiry');
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <AdminLayout darkMode={darkMode} toggleDarkMode={toggleDarkMode}>
      <header className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#B98235] mb-2">
            Client Pipeline
          </p>
          <h1 className="text-3xl font-bold text-[#241D1A] dark:text-white font-serif">
            Enquiries Management
          </h1>
          <p className="text-sm text-[#77716D] dark:text-[#D8CEC4] mt-1">
            Review customer booking enquiries, update follow-up status, and reach out directly.
          </p>
        </div>

        <button
          type="button"
          onClick={loadEnquiries}
          disabled={loading}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white dark:bg-[#241D1A] border border-[#E9E1D8] dark:border-[#3A302B] text-xs font-semibold text-[#241D1A] dark:text-white hover:border-[#B98235] transition-colors cursor-pointer self-start sm:self-auto"
        >
          <RefreshCw size={15} className={loading ? 'animate-spin' : ''} />
          Refresh ({total})
        </button>
      </header>

      {/* Filters */}
      <div className="bg-white dark:bg-[#241D1A] p-4 rounded-2xl border border-[#E9E1D8] dark:border-[#3A302B] mb-6 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div className="relative">
            <Search
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#77716D]"
              size={16}
            />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search name, phone, email, or venue..."
              className="w-full bg-[#F8F5F0] dark:bg-[#1A1512] border border-[#E9E1D8] dark:border-[#3A302B] rounded-xl pl-10 pr-4 py-2.5 text-sm text-[#241D1A] dark:text-white focus:border-[#B98235] focus:outline-none"
            />
          </div>

          <select
            value={serviceFilter}
            onChange={(e) => {
              setServiceFilter(e.target.value);
              setPage(1);
            }}
            className="w-full bg-[#F8F5F0] dark:bg-[#1A1512] border border-[#E9E1D8] dark:border-[#3A302B] rounded-xl px-4 py-2.5 text-sm text-[#241D1A] dark:text-white focus:border-[#B98235] focus:outline-none"
          >
            <option value="All">All Service Types</option>
            {SERVICES_LIST.map((service) => (
              <option key={service} value={service}>
                {service}
              </option>
            ))}
          </select>

          <select
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value as EnquiryStatus | 'ALL');
              setPage(1);
            }}
            className="w-full bg-[#F8F5F0] dark:bg-[#1A1512] border border-[#E9E1D8] dark:border-[#3A302B] rounded-xl px-4 py-2.5 text-sm text-[#241D1A] dark:text-white focus:border-[#B98235] focus:outline-none"
          >
            <option value="ALL">All Statuses</option>
            {ENQUIRY_STATUSES.map((st) => (
              <option key={st} value={st}>
                {st}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Error State */}
      {error && (
        <div className="mb-6 p-5 rounded-2xl bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900/50 text-red-700 dark:text-red-300 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <AlertCircle size={20} className="shrink-0 mt-0.5" />
            <div>
              <div className="font-semibold text-sm">Could not load enquiries</div>
              <p className="text-xs opacity-90 mt-0.5">{error}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={loadEnquiries}
            className="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-semibold shrink-0 cursor-pointer"
          >
            Retry
          </button>
        </div>
      )}

      {/* Loading Skeleton */}
      {loading ? (
        <div className="space-y-3">
          {[0, 1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="h-20 rounded-2xl bg-[#F0E7DA] dark:bg-[#241D1A] animate-pulse"
            />
          ))}
        </div>
      ) : enquiries.length === 0 && !error ? (
        <div className="bg-white dark:bg-[#241D1A] rounded-2xl border border-dashed border-[#E9E1D8] dark:border-[#3A302B] p-12 text-center">
          <div className="w-12 h-12 rounded-full bg-[#F0E7DA] dark:bg-[#322925] text-[#B98235] flex items-center justify-center mx-auto mb-3">
            <MessageSquare size={22} />
          </div>
          <h3 className="font-serif text-lg font-bold text-[#241D1A] dark:text-white mb-1">
            No Enquiries Found
          </h3>
          <p className="text-xs text-[#77716D] dark:text-[#D8CEC4] max-w-md mx-auto">
            {search || serviceFilter !== 'All' || statusFilter !== 'ALL'
              ? 'No enquiries match your active filters. Try resetting your search.'
              : 'Customer enquiries submitted on the public Contact form will appear here automatically.'}
          </p>
        </div>
      ) : (
        <>
          {/* Desktop Table */}
          <div className="hidden lg:block bg-white dark:bg-[#241D1A] rounded-2xl border border-[#E9E1D8] dark:border-[#3A302B] overflow-hidden shadow-xs">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#E9E1D8] dark:border-[#3A302B] bg-[#F8F5F0] dark:bg-[#1A1512] text-[11px] uppercase tracking-wider text-[#77716D] dark:text-[#D8CEC4]">
                    <th className="py-3.5 px-5 font-semibold">Customer</th>
                    <th className="py-3.5 px-4 font-semibold">Service</th>
                    <th className="py-3.5 px-4 font-semibold">Event Date</th>
                    <th className="py-3.5 px-4 font-semibold">Contact</th>
                    <th className="py-3.5 px-4 font-semibold">Status</th>
                    <th className="py-3.5 px-5 font-semibold text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E9E1D8] dark:divide-[#3A302B] text-sm">
                  {enquiries.map((item) => (
                    <tr
                      key={item.id}
                      className="hover:bg-[#F8F5F0]/70 dark:hover:bg-[#322925]/40 transition-colors"
                    >
                      <td className="py-4 px-5">
                        <div className="font-semibold text-[#241D1A] dark:text-white">
                          {item.customerName}
                        </div>
                        <div className="text-xs text-[#77716D] dark:text-[#D8CEC4]">
                          Submitted {formatDate(item.createdAt)}
                        </div>
                      </td>
                      <td className="py-4 px-4">
                        <span className="inline-block px-2.5 py-1 rounded-full text-xs font-medium bg-[#F0E7DA] dark:bg-[#322925] text-[#241D1A] dark:text-[#E8CFA8]">
                          {item.serviceType}
                        </span>
                      </td>
                      <td className="py-4 px-4 text-xs text-[#77716D] dark:text-[#D8CEC4]">
                        {formatDate(item.eventDate)}
                        {item.eventLocation && (
                          <div className="truncate max-w-[160px] text-[11px] opacity-80">
                            {item.eventLocation}
                          </div>
                        )}
                      </td>
                      <td className="py-4 px-4">
                        <div className="flex items-center gap-2">
                          <a
                            href={`tel:${item.phone}`}
                            className="p-2 rounded-lg bg-[#F8F5F0] dark:bg-[#1A1512] border border-[#E9E1D8] dark:border-[#3A302B] text-[#B98235] hover:bg-[#B98235] hover:text-white transition-colors"
                            title={`Call ${item.phone}`}
                          >
                            <Phone size={14} />
                          </a>
                          <a
                            href={`mailto:${item.email}`}
                            className="p-2 rounded-lg bg-[#F8F5F0] dark:bg-[#1A1512] border border-[#E9E1D8] dark:border-[#3A302B] text-[#B98235] hover:bg-[#B98235] hover:text-white transition-colors"
                            title={`Email ${item.email}`}
                          >
                            <Mail size={14} />
                          </a>
                        </div>
                      </td>
                      <td className="py-4 px-4">
                        <select
                          value={item.status}
                          disabled={updatingId === item.id}
                          onChange={(e) =>
                            handleStatusChange(item.id, e.target.value as EnquiryStatus)
                          }
                          className={`text-xs font-semibold px-3 py-1.5 rounded-full border cursor-pointer focus:outline-none ${STATUS_BADGE_CLASSES[item.status]}`}
                        >
                          {ENQUIRY_STATUSES.map((st) => (
                            <option
                              key={st}
                              value={st}
                              className="bg-white dark:bg-[#241D1A] text-[#241D1A] dark:text-white"
                            >
                              {st}
                            </option>
                          ))}
                        </select>
                      </td>
                      <td className="py-4 px-5 text-right">
                        <div className="inline-flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => setSelectedEnquiry(item)}
                            aria-label="View enquiry details"
                            className="p-2 rounded-lg bg-[#F8F5F0] dark:bg-[#1A1512] border border-[#E9E1D8] dark:border-[#3A302B] text-[#241D1A] dark:text-[#E8CFA8] hover:border-[#B98235] transition-colors cursor-pointer"
                          >
                            <Eye size={15} />
                          </button>
                          <button
                            type="button"
                            disabled={deletingId === item.id}
                            onClick={() => handleDelete(item)}
                            aria-label="Delete enquiry"
                            className="p-2 rounded-lg bg-[#F8F5F0] dark:bg-[#1A1512] border border-[#E9E1D8] dark:border-[#3A302B] text-red-600 dark:text-red-400 hover:bg-red-600 hover:text-white transition-colors cursor-pointer disabled:opacity-50"
                          >
                            <Trash2 size={15} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Mobile & Tablet Cards */}
          <div className="lg:hidden grid grid-cols-1 md:grid-cols-2 gap-4">
            {enquiries.map((item) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white dark:bg-[#241D1A] rounded-2xl p-5 border border-[#E9E1D8] dark:border-[#3A302B] space-y-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-serif font-bold text-lg text-[#241D1A] dark:text-white">
                      {item.customerName}
                    </h3>
                    <span className="inline-block mt-1 px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-[#F0E7DA] dark:bg-[#322925] text-[#B98235]">
                      {item.serviceType}
                    </span>
                  </div>
                  <select
                    value={item.status}
                    disabled={updatingId === item.id}
                    onChange={(e) =>
                      handleStatusChange(item.id, e.target.value as EnquiryStatus)
                    }
                    className={`text-[11px] font-semibold px-2.5 py-1 rounded-full border ${STATUS_BADGE_CLASSES[item.status]}`}
                  >
                    {ENQUIRY_STATUSES.map((st) => (
                      <option
                        key={st}
                        value={st}
                        className="bg-white dark:bg-[#241D1A] text-[#241D1A] dark:text-white"
                      >
                        {st}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="text-xs text-[#77716D] dark:text-[#D8CEC4] space-y-1.5">
                  <div className="flex items-center gap-2">
                    <Calendar size={14} className="text-[#B98235]" />
                    <span>Event: {formatDate(item.eventDate)}</span>
                  </div>
                  {item.eventLocation && (
                    <div className="flex items-center gap-2">
                      <MapPin size={14} className="text-[#B98235]" />
                      <span>{item.eventLocation}</span>
                    </div>
                  )}
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-[#E9E1D8] dark:border-[#3A302B]">
                  <div className="flex items-center gap-2">
                    <a
                      href={`tel:${item.phone}`}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#F8F5F0] dark:bg-[#1A1512] text-xs font-medium text-[#241D1A] dark:text-white border border-[#E9E1D8] dark:border-[#3A302B]"
                    >
                      <Phone size={13} className="text-[#B98235]" /> Call
                    </a>
                    <a
                      href={`mailto:${item.email}`}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#F8F5F0] dark:bg-[#1A1512] text-xs font-medium text-[#241D1A] dark:text-white border border-[#E9E1D8] dark:border-[#3A302B]"
                    >
                      <Mail size={13} className="text-[#B98235]" /> Email
                    </a>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setSelectedEnquiry(item)}
                      className="p-2 rounded-lg bg-[#F0E7DA] dark:bg-[#322925] text-[#B98235]"
                      aria-label="Details"
                    >
                      <Eye size={15} />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(item)}
                      className="p-2 rounded-lg bg-red-500/10 text-red-600 dark:text-red-400"
                      aria-label="Delete"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-between mt-6 text-xs text-[#77716D] dark:text-[#D8CEC4]">
              <span>
                Page {page} of {totalPages} ({total} total)
              </span>
              <div className="flex gap-2">
                <button
                  type="button"
                  disabled={page <= 1}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  className="px-4 py-2 rounded-xl bg-white dark:bg-[#241D1A] border border-[#E9E1D8] dark:border-[#3A302B] disabled:opacity-40 cursor-pointer"
                >
                  Previous
                </button>
                <button
                  type="button"
                  disabled={page >= totalPages}
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  className="px-4 py-2 rounded-xl bg-white dark:bg-[#241D1A] border border-[#E9E1D8] dark:border-[#3A302B] disabled:opacity-40 cursor-pointer"
                >
                  Next
                </button>
              </div>
            </div>
          )}
        </>
      )}

      {/* Detail Modal */}
      <AnimatePresence>
        {selectedEnquiry && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedEnquiry(null)}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg bg-white dark:bg-[#241D1A] rounded-3xl p-6 sm:p-8 border border-[#E9E1D8] dark:border-[#3A302B] shadow-2xl space-y-5"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#B98235]">
                    {selectedEnquiry.serviceType}
                  </span>
                  <h2 className="text-2xl font-serif font-bold text-[#241D1A] dark:text-white mt-0.5">
                    {selectedEnquiry.customerName}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedEnquiry(null)}
                  className="p-2 rounded-xl text-[#77716D] hover:bg-[#F0E7DA] dark:hover:bg-[#322925]"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="p-3.5 rounded-xl bg-[#F8F5F0] dark:bg-[#1A1512] border border-[#E9E1D8] dark:border-[#3A302B]">
                  <div className="text-[#77716D] dark:text-[#D8CEC4] mb-1">Phone</div>
                  <a
                    href={`tel:${selectedEnquiry.phone}`}
                    className="font-semibold text-[#B98235] hover:underline"
                  >
                    {selectedEnquiry.phone}
                  </a>
                </div>
                <div className="p-3.5 rounded-xl bg-[#F8F5F0] dark:bg-[#1A1512] border border-[#E9E1D8] dark:border-[#3A302B]">
                  <div className="text-[#77716D] dark:text-[#D8CEC4] mb-1">Email</div>
                  <a
                    href={`mailto:${selectedEnquiry.email}`}
                    className="font-semibold text-[#B98235] hover:underline break-all"
                  >
                    {selectedEnquiry.email}
                  </a>
                </div>
                <div className="p-3.5 rounded-xl bg-[#F8F5F0] dark:bg-[#1A1512] border border-[#E9E1D8] dark:border-[#3A302B]">
                  <div className="text-[#77716D] dark:text-[#D8CEC4] mb-1">Event Date</div>
                  <div className="font-medium text-[#241D1A] dark:text-white">
                    {formatDate(selectedEnquiry.eventDate)}
                  </div>
                </div>
                <div className="p-3.5 rounded-xl bg-[#F8F5F0] dark:bg-[#1A1512] border border-[#E9E1D8] dark:border-[#3A302B]">
                  <div className="text-[#77716D] dark:text-[#D8CEC4] mb-1">Location</div>
                  <div className="font-medium text-[#241D1A] dark:text-white">
                    {selectedEnquiry.eventLocation || 'Not specified'}
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-[#F8F5F0] dark:bg-[#1A1512] border border-[#E9E1D8] dark:border-[#3A302B]">
                <div className="text-xs text-[#77716D] dark:text-[#D8CEC4] mb-1">Message</div>
                <p className="text-sm text-[#241D1A] dark:text-white leading-relaxed">
                  {selectedEnquiry.message || 'No additional notes provided.'}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#E9E1D8] dark:border-[#3A302B]">
                <div className="flex items-center gap-2">
                  <span className="text-xs text-[#77716D] dark:text-[#D8CEC4]">Status:</span>
                  <select
                    value={selectedEnquiry.status}
                    disabled={updatingId === selectedEnquiry.id}
                    onChange={(e) =>
                      handleStatusChange(selectedEnquiry.id, e.target.value as EnquiryStatus)
                    }
                    className={`text-xs font-semibold px-3 py-1.5 rounded-full border ${STATUS_BADGE_CLASSES[selectedEnquiry.status]}`}
                  >
                    {ENQUIRY_STATUSES.map((st) => (
                      <option
                        key={st}
                        value={st}
                        className="bg-white dark:bg-[#241D1A] text-[#241D1A] dark:text-white"
                      >
                        {st}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex items-center gap-2">
                  <a
                    href={`tel:${selectedEnquiry.phone}`}
                    className="px-4 py-2 rounded-xl bg-[#B98235] hover:bg-[#98672A] text-white text-xs font-semibold inline-flex items-center gap-1.5"
                  >
                    <Phone size={14} /> Call Customer
                  </a>
                  <button
                    type="button"
                    onClick={() => handleDelete(selectedEnquiry)}
                    className="px-3 py-2 rounded-xl border border-red-300 dark:border-red-900/50 text-red-600 dark:text-red-400 text-xs font-semibold hover:bg-red-50 dark:hover:bg-red-950/30 cursor-pointer"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </AdminLayout>
  );
}
