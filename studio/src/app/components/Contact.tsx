import { motion } from 'motion/react';
import { CheckCircle2, Phone, MessageSquare } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';
import { SERVICES_LIST, STUDIO_INFO } from '../../lib/studioData';
import contactBg from '../../assets/mes/contact-bg.jpeg';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    bookingDate: '',
    enquiry: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof typeof formData, string>>>({});
  const [lastSubmitted, setLastSubmitted] = useState<typeof formData | null>(null);

  const validate = () => {
    const nextErrors: Partial<Record<keyof typeof formData, string>> = {};
    if (formData.name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name.';
    }
    const digits = formData.phone.replace(/\D/g, '');
    if (digits.length < 10) {
      nextErrors.phone = 'Enter a valid 10+ digit phone number.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = 'Enter a valid email address.';
    }
    if (!formData.bookingDate) {
      nextErrors.bookingDate = 'Please select your preferred event date.';
    }
    if (!formData.enquiry) {
      nextErrors.enquiry = 'Please select an enquiry category.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) {
      toast.error('Please review the highlighted fields.');
      return;
    }

    setLastSubmitted({ ...formData });
    toast.success('Enquiry prepared! You can also send it directly on WhatsApp.');
    setFormData({ name: '', phone: '', email: '', bookingDate: '', enquiry: '' });
  };

  const buildWhatsAppLink = (entry: typeof formData) => {
    const text = `Hello Focus Studio! My name is ${entry.name}. Enquiry: ${entry.enquiry} on ${entry.bookingDate}. Phone: ${entry.phone}, Email: ${entry.email}.`;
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
          <div className="mb-7">
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#B98235] block mb-2">
              Get In Touch
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#241D1A] dark:text-white">
              Send us a message
            </h2>
          </div>

          {lastSubmitted && (
            <div className="mb-6 p-4 rounded-2xl bg-[#F0E7DA] dark:bg-[#322925] border border-[#E8CFA8] dark:border-[#3A302B] flex flex-col gap-3">
              <div className="flex items-start gap-2.5 text-sm text-[#241D1A] dark:text-white">
                <CheckCircle2 className="text-[#B98235] shrink-0 mt-0.5" size={18} />
                <div>
                  <div className="font-semibold">Thank you, {lastSubmitted.name}!</div>
                  <p className="text-xs text-[#77716D] dark:text-[#D8CEC4] mt-0.5">
                    Online enquiry storage is being connected in Phase 2. For an immediate response, send your enquiry directly via WhatsApp or call {STUDIO_INFO.phone}.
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
            </div>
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
                  value={formData.name}
                  onChange={(e) => {
                    setFormData({ ...formData, name: e.target.value });
                    if (errors.name) setErrors({ ...errors, name: undefined });
                  }}
                />
                {errors.name && <p className="text-xs text-red-500">{errors.name}</p>}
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
                  value={formData.bookingDate}
                  onChange={(e) => {
                    setFormData({ ...formData, bookingDate: e.target.value });
                    if (errors.bookingDate) setErrors({ ...errors, bookingDate: undefined });
                  }}
                />
                {errors.bookingDate && <p className="text-xs text-red-500">{errors.bookingDate}</p>}
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold uppercase tracking-wider text-[#77716D] dark:text-[#D8CEC4]">
                Enquiry Category *
              </label>
              <select
                required
                className="w-full px-0 py-2.5 border-b border-[#E9E1D8] dark:border-[#3A302B] text-[#241D1A] dark:text-white focus:border-[#B98235] focus:outline-none transition-colors bg-transparent cursor-pointer"
                value={formData.enquiry}
                onChange={(e) => {
                  setFormData({ ...formData, enquiry: e.target.value });
                  if (errors.enquiry) setErrors({ ...errors, enquiry: undefined });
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
              {errors.enquiry && <p className="text-xs text-red-500">{errors.enquiry}</p>}
            </div>

            <div className="pt-3 flex flex-wrap items-center gap-4">
              <motion.button
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="px-9 py-3 rounded-full bg-[#B98235] hover:bg-[#98672A] text-white font-semibold text-sm transition-colors shadow-sm cursor-pointer"
              >
                Submit Enquiry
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
