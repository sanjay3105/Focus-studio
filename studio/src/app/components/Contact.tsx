import { motion } from 'motion/react';
import { AlertCircle, CheckCircle2, Loader2, MessageSquare, Phone } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';
import { createEnquiry } from '../../lib/api/enquiries';
import { SERVICES_LIST, STUDIO_INFO } from '../../lib/studioData';
import contactBg from '../../assets/mes/contact-bg.jpeg';

const INITIAL_FORM = {
  customerName: '',
  phone: '',
  email: '',
  eventDate: '',
  eventLocation: '',
  serviceType: '',
  message: '',
};

export default function Contact() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof typeof INITIAL_FORM, string>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [lastSubmitted, setLastSubmitted] = useState<typeof INITIAL_FORM | null>(null);

  const validate = () => {
    const nextErrors: Partial<Record<keyof typeof INITIAL_FORM, string>> = {};
    if (formData.customerName.trim().length < 2) {
      nextErrors.customerName = 'Please enter your full name.';
    }
    const digits = formData.phone.replace(/\D/g, '');
    if (digits.length < 10) {
      nextErrors.phone = 'Enter a valid 10+ digit phone number.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = 'Enter a valid email address.';
    }
    if (!formData.eventDate) {
      nextErrors.eventDate = 'Please select your preferred event date.';
    }
    if (!formData.serviceType) {
      nextErrors.serviceType = 'Please select an enquiry category.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    if (!validate()) {
      toast.error('Please review the highlighted fields.');
      return;
    }

    setIsSubmitting(true);
    try {
      const snapshot = { ...formData };
      await createEnquiry({
        customerName: formData.customerName.trim(),
        phone: formData.phone.trim(),
        email: formData.email.trim(),
        serviceType: formData.serviceType,
        eventDate: formData.eventDate || null,
        eventLocation: formData.eventLocation.trim() || null,
        message: formData.message.trim() || null,
      });

      setLastSubmitted(snapshot);
      setFormData(INITIAL_FORM);
      setErrors({});
      toast.success('Enquiry saved! Our studio team will contact you soon.');
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : 'Could not submit your enquiry right now. Please try again.';
      setSubmitError(message);
      setLastSubmitted(null);
      toast.error(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const buildWhatsAppLink = (entry: typeof INITIAL_FORM) => {
    const text = `Hello Focus Studio! My name is ${entry.customerName}. Enquiry: ${entry.serviceType} on ${entry.eventDate}${entry.eventLocation ? ` at ${entry.eventLocation}` : ''}. Phone: ${entry.phone}, Email: ${entry.email}.`;
    return `https://wa.me/${STUDIO_INFO.whatsappNumber}?text=${encodeURIComponent(text)}`;
  };

  return (
    <section id="contact" className="relative min-h-screen flex items-center">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src={contactBg}
          alt="Focus Studio backdrop"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 relative z-10 flex justify-center lg:justify-end py-20">
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="w-full max-w-xl bg-white dark:bg-[#241D1A] border border-[#E9E1D8] dark:border-[#3A302B] rounded-3xl p-6 sm:p-8 md:p-10 shadow-2xl transition-colors"
        >
          <div className="mb-6">
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#B98235] block mb-2">
              Get In Touch
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#241D1A] dark:text-white">
              Send us a message
            </h2>
          </div>

          {submitError && (
            <div
              role="alert"
              className="mb-6 p-4 rounded-2xl bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900/50 text-red-700 dark:text-red-300 text-xs flex items-start gap-2.5"
            >
              <AlertCircle size={17} className="shrink-0 mt-0.5" />
              <div>
                <div className="font-semibold">Submission failed — your details were preserved</div>
                <p className="mt-0.5">{submitError}</p>
              </div>
            </div>
          )}

          {lastSubmitted && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-6 p-4 rounded-2xl bg-[#F0E7DA] dark:bg-[#322925] border border-[#E8CFA8] dark:border-[#3A302B] flex flex-col gap-3"
            >
              <div className="flex items-start gap-2.5 text-sm text-[#241D1A] dark:text-white">
                <CheckCircle2 className="text-[#B98235] shrink-0 mt-0.5" size={18} />
                <div>
                  <div className="font-semibold">Thank you, {lastSubmitted.customerName}!</div>
                  <p className="text-xs text-[#77716D] dark:text-[#D8CEC4] mt-0.5">
                    Your {lastSubmitted.serviceType} enquiry has been recorded. You can also message us directly on WhatsApp for faster scheduling.
                  </p>
                </div>
              </div>
              <a
                href={buildWhatsAppLink(lastSubmitted)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-[#B98235] hover:bg-[#98672A] text-white text-xs font-semibold transition-colors self-start"
              >
                <MessageSquare size={14} />
                Send via WhatsApp
              </a>
            </motion.div>
          )}

          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            <div className="grid sm:grid-cols-2 gap-5">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold uppercase tracking-wider text-[#77716D] dark:text-[#D8CEC4]">
                  Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Enter your name"
                  className="w-full px-0 py-2 border-b border-[#E9E1D8] dark:border-[#3A302B] text-[#241D1A] dark:text-white focus:border-[#B98235] focus:outline-none transition-colors bg-transparent"
                  value={formData.customerName}
                  onChange={(e) => {
                    setFormData({ ...formData, customerName: e.target.value });
                    if (errors.customerName) setErrors({ ...errors, customerName: undefined });
                  }}
                />
                {errors.customerName && <p className="text-xs text-red-500">{errors.customerName}</p>}
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold uppercase tracking-wider text-[#77716D] dark:text-[#D8CEC4]">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  required
                  placeholder="+91 88703 78137"
                  className="w-full px-0 py-2 border-b border-[#E9E1D8] dark:border-[#3A302B] text-[#241D1A] dark:text-white focus:border-[#B98235] focus:outline-none transition-colors bg-transparent"
                  value={formData.phone}
                  onChange={(e) => {
                    setFormData({ ...formData, phone: e.target.value });
                    if (errors.phone) setErrors({ ...errors, phone: undefined });
                  }}
                />
                {errors.phone && <p className="text-xs text-red-500">{errors.phone}</p>}
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-5">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold uppercase tracking-wider text-[#77716D] dark:text-[#D8CEC4]">
                  Email *
                </label>
                <input
                  type="email"
                  required
                  placeholder="you@example.com"
                  className="w-full px-0 py-2 border-b border-[#E9E1D8] dark:border-[#3A302B] text-[#241D1A] dark:text-white focus:border-[#B98235] focus:outline-none transition-colors bg-transparent"
                  value={formData.email}
                  onChange={(e) => {
                    setFormData({ ...formData, email: e.target.value });
                    if (errors.email) setErrors({ ...errors, email: undefined });
                  }}
                />
                {errors.email && <p className="text-xs text-red-500">{errors.email}</p>}
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold uppercase tracking-wider text-[#77716D] dark:text-[#D8CEC4]">
                  Booking Date *
                </label>
                <input
                  type="date"
                  required
                  className="w-full px-0 py-2 border-b border-[#E9E1D8] dark:border-[#3A302B] text-[#241D1A] dark:text-white focus:border-[#B98235] focus:outline-none transition-colors bg-transparent"
                  value={formData.eventDate}
                  onChange={(e) => {
                    setFormData({ ...formData, eventDate: e.target.value });
                    if (errors.eventDate) setErrors({ ...errors, eventDate: undefined });
                  }}
                />
                {errors.eventDate && <p className="text-xs text-red-500">{errors.eventDate}</p>}
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-5">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold uppercase tracking-wider text-[#77716D] dark:text-[#D8CEC4]">
                  Enquiry Category *
                </label>
                <select
                  required
                  className="w-full px-0 py-2.5 border-b border-[#E9E1D8] dark:border-[#3A302B] text-[#241D1A] dark:text-white focus:border-[#B98235] focus:outline-none transition-colors bg-transparent cursor-pointer"
                  value={formData.serviceType}
                  onChange={(e) => {
                    setFormData({ ...formData, serviceType: e.target.value });
                    if (errors.serviceType) setErrors({ ...errors, serviceType: undefined });
                  }}
                >
                  <option value="" disabled className="bg-white dark:bg-[#241D1A] text-[#77716D]">
                    Select Enquiry Type
                  </option>
                  {SERVICES_LIST.map((service) => (
                    <option
                      key={service}
                      value={service}
                      className="bg-white dark:bg-[#241D1A] text-[#241D1A] dark:text-white"
                    >
                      {service}
                    </option>
                  ))}
                </select>
                {errors.serviceType && <p className="text-xs text-red-500">{errors.serviceType}</p>}
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold uppercase tracking-wider text-[#77716D] dark:text-[#D8CEC4]">
                  Event Location
                </label>
                <input
                  type="text"
                  placeholder="City or venue (optional)"
                  className="w-full px-0 py-2 border-b border-[#E9E1D8] dark:border-[#3A302B] text-[#241D1A] dark:text-white focus:border-[#B98235] focus:outline-none transition-colors bg-transparent"
                  value={formData.eventLocation}
                  onChange={(e) => setFormData({ ...formData, eventLocation: e.target.value })}
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold uppercase tracking-wider text-[#77716D] dark:text-[#D8CEC4]">
                Notes / Message
              </label>
              <textarea
                rows={2}
                placeholder="Tell us a bit about your celebration (optional)"
                className="w-full px-0 py-2 border-b border-[#E9E1D8] dark:border-[#3A302B] text-[#241D1A] dark:text-white focus:border-[#B98235] focus:outline-none transition-colors bg-transparent resize-none"
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              />
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <motion.button
                whileTap={{ scale: 0.98 }}
                type="submit"
                disabled={isSubmitting}
                className="inline-flex items-center gap-2 px-9 py-3 rounded-full bg-[#B98235] hover:bg-[#98672A] disabled:opacity-60 text-white font-semibold text-sm transition-colors shadow-sm cursor-pointer"
              >
                {isSubmitting && <Loader2 size={16} className="animate-spin" />}
                {isSubmitting ? 'Submitting...' : submitError ? 'Retry Submission' : 'Submit Enquiry'}
              </motion.button>
              <a
                href={`tel:${STUDIO_INFO.phone}`}
                className="text-xs font-medium text-[#77716D] dark:text-[#D8CEC4] hover:text-[#B98235] transition-colors"
              >
                Or call {STUDIO_INFO.phone}
              </a>
            </div>
          </form>
        </motion.div>
      </div>

      {/* Floating Call & WhatsApp Buttons */}
      <div className="fixed bottom-6 left-5 z-40 flex flex-col gap-3">
        <a
          href={`tel:${STUDIO_INFO.phone}`}
          className="w-12 h-12 bg-[#241D1A] dark:bg-[#322925] text-[#E8CFA8] border border-[#E8CFA8]/40 rounded-full flex items-center justify-center shadow-lg hover:bg-[#B98235] hover:text-white hover:scale-105 transition-all"
          aria-label="Call FocusStudio"
        >
          <Phone size={20} />
        </a>
        <a
          href={`https://wa.me/${STUDIO_INFO.whatsappNumber}`}
          target="_blank"
          rel="noopener noreferrer"
          className="w-12 h-12 bg-[#B98235] text-white rounded-full flex items-center justify-center shadow-lg hover:bg-[#98672A] hover:scale-105 transition-all"
          aria-label="WhatsApp FocusStudio"
        >
          <MessageSquare size={20} />
        </a>
      </div>
    </section>
  );
}
