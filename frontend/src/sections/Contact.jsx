import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  Mail,
  Linkedin,
  Github,
  MessageCircle,
  Instagram,
  MapPin,
  Send,
  Zap,
  Loader2,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';

const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || '').trim().replace(/\/+$/, '');
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const XMark = ({ className = 'w-[18px] h-[18px]' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const contactLinks = [
  {
    id: 'email',
    label: 'Email',
    value: 'aditya.choubey.soe@gmail.com',
    href: 'mailto:aditya.choubey.soe@gmail.com',
    icon: Mail,
    external: false,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    value: 'in/aditya-c-366b90305',
    href: 'https://www.linkedin.com/in/aditya-c-366b90305/',
    icon: Linkedin,
    external: true,
  },
  {
    id: 'github',
    label: 'GitHub',
    value: 'github.com/Adityachoubey26',
    href: 'https://github.com/Adityachoubey26',
    icon: Github,
    external: true,
  },
  {
    id: 'whatsapp',
    label: 'WhatsApp',
    value: '+91 93105 26618',
    href: 'https://wa.me/919310526618',
    icon: MessageCircle,
    external: true,
  },
  {
    id: 'instagram',
    label: 'Instagram',
    value: '@aditya_choubey26',
    href: 'https://www.instagram.com/aditya_choubey26',
    icon: Instagram,
    external: true,
  },
  {
    id: 'x',
    label: 'X (Twitter)',
    value: '@ChoubeyIx',
    href: 'https://x.com/ChoubeyIx',
    icon: XMark,
    external: true,
  },
];

export const Contact = () => {
  const shouldReduceMotion = useReducedMotion();
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [fieldErrors, setFieldErrors] = useState({});
  const [status, setStatus] = useState('idle'); // 'idle' | 'submitting' | 'success' | 'error'
  const [feedback, setFeedback] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (fieldErrors[name]) {
      setFieldErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (status === 'error' || status === 'success') {
      setStatus('idle');
      setFeedback('');
    }
  };

  const validateForm = () => {
    const errors = {};
    const trimmedName = formData.name.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedMessage = formData.message.trim();

    if (!trimmedName) {
      errors.name = 'Please enter your name.';
    } else if (trimmedName.length > 120) {
      errors.name = 'Name must be 120 characters or fewer.';
    }

    if (!trimmedEmail) {
      errors.email = 'Please enter your email address.';
    } else if (!EMAIL_REGEX.test(trimmedEmail)) {
      errors.email = 'Please enter a valid email address.';
    }

    if (!trimmedMessage) {
      errors.message = 'Please enter your message.';
    } else if (trimmedMessage.length > 5000) {
      errors.message = 'Message must be 5000 characters or fewer.';
    }

    return errors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status === 'submitting') return;

    const errors = validateForm();
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setStatus('error');
      setFeedback('Please fix the highlighted fields and try again.');
      return;
    }

    setStatus('submitting');
    setFieldErrors({});
    setFeedback('');

    try {
      const response = await fetch(`${API_BASE_URL}/api/v1/contact/submissions`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          message: formData.message.trim(),
        }),
      });

      const data = await response.json().catch(() => null);

      if (!response.ok) {
        if (response.status === 400 && data?.errors?.fieldErrors) {
          const backendErrors = {};
          Object.entries(data.errors.fieldErrors).forEach(([key, msgs]) => {
            if (Array.isArray(msgs) && msgs.length > 0) {
              backendErrors[key] = msgs[0];
            }
          });
          setFieldErrors(backendErrors);
        }
        throw new Error(
          data?.message || 'Unable to send your message right now. Please try again.'
        );
      }

      setStatus('success');
      setFeedback("Thank you for reaching out! Your message has been sent and I'll get back to you within 24 hours.");
      setFormData({ name: '', email: '', message: '' });
    } catch (error) {
      setStatus('error');
      setFeedback(
        error instanceof TypeError
          ? 'Could not reach the server. Please try again in a moment or email me directly at aditya.choubey.soe@gmail.com.'
          : error.message || 'Something went wrong. Please try again later.'
      );
    }
  };

  const isSubmitting = status === 'submitting';

  const reveal = (delay = 0) => ({
    initial: shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 14 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.2 },
    transition: {
      duration: shouldReduceMotion ? 0.2 : 0.46,
      delay: shouldReduceMotion ? 0 : delay,
      ease: [0.22, 1, 0.36, 1],
    },
  });

  return (
    <section
      id="contact"
      aria-label="Contact"
      className="relative bg-white dark:bg-[#0b110e] pt-8 pb-16 md:pt-9 md:pb-20 lg:pt-10 lg:pb-24 scroll-mt-24 overflow-x-clip transition-colors duration-200"
    >
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 xl:gap-16 items-start">
          {/* ============================================================ */}
          {/* Left Column — Heading, Intro, 2-Column Contact Grid, Location */}
          {/* ============================================================ */}
          <div className="lg:col-span-6 flex flex-col items-start">
            <motion.div {...reveal(0)}>
              <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#edf5f0] dark:bg-emerald-950/60 border border-[#dbe8df] dark:border-emerald-800/50 text-[#184b31] dark:text-emerald-300 text-[11px] font-bold uppercase tracking-[0.14em] mb-4">
                Get In Touch
              </span>

              <h2 className="font-display text-[36px] sm:text-[46px] lg:text-[50px] font-extrabold tracking-[-0.03em] leading-[1.08] text-[#0f1d2e] dark:text-white mb-4">
                <span className="block">Let&apos;s Connect &amp;</span>
                <span className="block text-[#184b31] dark:text-emerald-400">
                  Collaborate
                </span>
              </h2>

              <p className="text-[15.5px] sm:text-[16.5px] leading-[1.6] text-slate-600 dark:text-slate-300 max-w-[490px] mb-8">
                Whether you&apos;re looking to discuss internships, full-time
                roles, freelance projects, or tech community initiatives,
                I&apos;m always open to connecting.
              </p>
            </motion.div>

            {/* 2-Column Contact Links Grid */}
            <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-7">
              {contactLinks.map((item, idx) => {
                const IconComponent = item.icon;
                return (
                  <motion.div key={item.id} {...reveal(0.06 + idx * 0.04)}>
                    <a
                      href={item.href}
                      target={item.external ? '_blank' : undefined}
                      rel={item.external ? 'noopener noreferrer' : undefined}
                      className="group flex items-center gap-3.5 px-4 py-3.5 rounded-2xl bg-white dark:bg-[#111916] border border-slate-200/90 dark:border-white/10 shadow-[0_2px_10px_-6px_rgba(15,29,46,0.08)] hover:border-[#184b31]/35 dark:hover:border-emerald-500/40 hover:shadow-[0_10px_22px_-12px_rgba(24,75,49,0.18)] hover:-translate-y-0.5 motion-reduce:transform-none transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#184b31]"
                    >
                      <div className="w-10 h-10 rounded-xl bg-[#edf5f0] dark:bg-emerald-950/70 text-[#184b31] dark:text-emerald-400 group-hover:bg-[#dcebe1] dark:group-hover:bg-emerald-900/70 flex items-center justify-center shrink-0 transition-colors duration-200">
                        <IconComponent className="w-[18px] h-[18px]" strokeWidth={1.9} />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-[10.5px] font-bold uppercase tracking-[0.1em] text-slate-500 dark:text-slate-400 leading-tight">
                          {item.label}
                        </p>
                        <p className="text-[13.5px] font-semibold text-[#0f1d2e] dark:text-white group-hover:text-[#184b31] dark:group-hover:text-emerald-300 transition-colors truncate mt-0.5">
                          {item.value}
                        </p>
                      </div>
                    </a>
                  </motion.div>
                );
              })}
            </div>

            {/* Location Note */}
            <motion.p
              {...reveal(0.28)}
              className="inline-flex items-center gap-2 text-[13.5px] sm:text-[14px] text-slate-600 dark:text-slate-400"
            >
              <MapPin
                size={16}
                strokeWidth={2}
                className="text-[#184b31] dark:text-emerald-400 shrink-0"
                aria-hidden="true"
              />
              <span>
                Based in{' '}
                <strong className="font-semibold text-[#0f1d2e] dark:text-white">
                  Delhi, India
                </strong>{' '}
                · Open to remote &amp; on-site opportunities.
              </span>
            </motion.p>
          </div>

          {/* ============================================================ */}
          {/* Right Column — Clean Form Card + Availability Note           */}
          {/* ============================================================ */}
          <div className="lg:col-span-6 w-full">
            <motion.div {...reveal(0.1)}>
              <div className="rounded-[22px] bg-white dark:bg-[#111916] border border-slate-200/90 dark:border-white/10 shadow-[0_12px_34px_-18px_rgba(15,29,46,0.14)] p-6 sm:p-8">
                <h3 className="font-display text-[21px] sm:text-[23px] font-bold tracking-tight text-[#0f1d2e] dark:text-white mb-1">
                  Send a Direct Message
                </h3>
                <p className="text-[13.5px] sm:text-[14px] text-slate-500 dark:text-slate-400 mb-6">
                  Fill in your details below and I&apos;ll get back to you
                  promptly.
                </p>

                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="space-y-4 sm:space-y-5"
                >
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-[12.5px] font-semibold text-[#0f1d2e] dark:text-slate-200 mb-1.5"
                    >
                      Full Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Your Name"
                      disabled={isSubmitting}
                      aria-invalid={Boolean(fieldErrors.name)}
                      required
                      className={`w-full rounded-xl bg-[#f7faf8] dark:bg-[#0d1411] border px-4 py-3 text-[14px] text-[#0f1d2e] dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:bg-white dark:focus:bg-[#101915] focus:ring-2 transition-all disabled:opacity-60 ${
                        fieldErrors.name
                          ? 'border-rose-400 dark:border-rose-500/70 focus:border-rose-500 focus:ring-rose-500/15'
                          : 'border-slate-200/90 dark:border-white/12 focus:border-[#184b31] dark:focus:border-emerald-400 focus:ring-[#184b31]/15 dark:focus:ring-emerald-400/20'
                      }`}
                    />
                    {fieldErrors.name && (
                      <p className="mt-1 text-[12px] text-rose-600 dark:text-rose-400">
                        {fieldErrors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-[12.5px] font-semibold text-[#0f1d2e] dark:text-slate-200 mb-1.5"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="you@company.com"
                      disabled={isSubmitting}
                      aria-invalid={Boolean(fieldErrors.email)}
                      required
                      className={`w-full rounded-xl bg-[#f7faf8] dark:bg-[#0d1411] border px-4 py-3 text-[14px] text-[#0f1d2e] dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:bg-white dark:focus:bg-[#101915] focus:ring-2 transition-all disabled:opacity-60 ${
                        fieldErrors.email
                          ? 'border-rose-400 dark:border-rose-500/70 focus:border-rose-500 focus:ring-rose-500/15'
                          : 'border-slate-200/90 dark:border-white/12 focus:border-[#184b31] dark:focus:border-emerald-400 focus:ring-[#184b31]/15 dark:focus:ring-emerald-400/20'
                      }`}
                    />
                    {fieldErrors.email && (
                      <p className="mt-1 text-[12px] text-rose-600 dark:text-rose-400">
                        {fieldErrors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-[12.5px] font-semibold text-[#0f1d2e] dark:text-slate-200 mb-1.5"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows="4"
                      placeholder="Share a brief overview of your inquiry or opportunity..."
                      disabled={isSubmitting}
                      aria-invalid={Boolean(fieldErrors.message)}
                      required
                      className={`w-full rounded-xl bg-[#f7faf8] dark:bg-[#0d1411] border px-4 py-3 text-[14px] text-[#0f1d2e] dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:bg-white dark:focus:bg-[#101915] focus:ring-2 transition-all resize-none disabled:opacity-60 ${
                        fieldErrors.message
                          ? 'border-rose-400 dark:border-rose-500/70 focus:border-rose-500 focus:ring-rose-500/15'
                          : 'border-slate-200/90 dark:border-white/12 focus:border-[#184b31] dark:focus:border-emerald-400 focus:ring-[#184b31]/15 dark:focus:ring-emerald-400/20'
                      }`}
                    />
                    {fieldErrors.message && (
                      <p className="mt-1 text-[12px] text-rose-600 dark:text-rose-400">
                        {fieldErrors.message}
                      </p>
                    )}
                  </div>

                  {status === 'success' && feedback && (
                    <div
                      role="status"
                      className="flex items-start gap-2.5 rounded-xl bg-[#edf5f0] dark:bg-emerald-950/60 border border-[#cfe3d6] dark:border-emerald-800/60 px-4 py-3 text-[13px] text-[#144b30] dark:text-emerald-200"
                    >
                      <CheckCircle2
                        size={16}
                        className="shrink-0 mt-0.5 text-[#184b31] dark:text-emerald-400"
                        aria-hidden="true"
                      />
                      <span>{feedback}</span>
                    </div>
                  )}

                  {status === 'error' && feedback && (
                    <div
                      role="alert"
                      className="flex items-start gap-2.5 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800/60 px-4 py-3 text-[13px] text-rose-700 dark:text-rose-300"
                    >
                      <AlertCircle
                        size={16}
                        className="shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{feedback}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#184b31] hover:bg-[#123b26] dark:bg-emerald-700 dark:hover:bg-emerald-600 text-white text-[14.5px] font-semibold tracking-tight shadow-[0_6px_18px_-8px_rgba(24,75,49,0.45)] hover:-translate-y-0.5 active:translate-y-0 motion-reduce:transform-none transition-all duration-200 cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#184b31] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#111916]"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2
                          size={16}
                          className="animate-spin"
                          aria-hidden="true"
                        />
                        <span>Sending Message...</span>
                      </>
                    ) : (
                      <>
                        <Send size={15} strokeWidth={2.1} aria-hidden="true" />
                        <span>Send Message</span>
                      </>
                    )}
                  </button>
                </form>
              </div>

              {/* Subtle Availability & Response-Time Row */}
              <div className="mt-4 px-2 flex flex-wrap items-center justify-between gap-2 text-[12.5px] sm:text-[13px] text-slate-600 dark:text-slate-400">
                <span className="inline-flex items-center gap-2 font-medium text-[#0f1d2e] dark:text-slate-200">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" />
                  Available for opportunities
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Zap
                    size={13}
                    strokeWidth={2.2}
                    className="text-[#184b31] dark:text-emerald-400 shrink-0"
                    aria-hidden="true"
                  />
                  <span>
                    Responds within{' '}
                    <strong className="font-semibold text-[#0f1d2e] dark:text-white">
                      24 hours
                    </strong>
                  </span>
                </span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
