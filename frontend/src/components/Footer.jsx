import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Linkedin,
  Instagram,
  Github,
  MessageCircle,
  Mail,
  ChevronUp,
  CheckCircle2,
  X,
  Users,
  Layers,
  Code2,
  Trophy,
  Calendar,
  GitBranch,
  MapPin,
  Briefcase,
  Zap,
} from 'lucide-react';
import adityaPic from '../assets/aditya_pic.jpeg';

const XMark = ({ className = 'w-[15px] h-[15px]' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const QUICK_LINKS = [
  { name: 'Home', id: 'hero' },
  { name: 'About', id: 'about' },
  { name: 'Experience', id: 'experience' },
  { name: 'Education', id: 'education' },
  { name: 'Projects', id: 'projects' },
  { name: 'Skills', id: 'skills' },
  { name: 'Contact', id: 'contact' },
];

const INITIATIVE_LINKS = [
  { name: 'TechEra', href: '/techera', icon: Users, isRoute: true },
  { name: 'GraphEra', href: '/graphera', icon: Layers, isRoute: true },
  { name: 'Community', anchorId: 'ecosystems', icon: Code2, isAnchor: true },
  { name: 'Hackathons', href: '/techera', icon: Trophy, isRoute: true },
  { name: 'Events', href: '/techera', icon: Calendar, isRoute: true },
  {
    name: 'Open Source',
    href: 'https://github.com/Adityachoubey26',
    icon: GitBranch,
    isExternal: true,
  },
];

const SOCIAL_LINKS = [
  {
    icon: Linkedin,
    url: 'https://www.linkedin.com/in/aditya-c-366b90305/',
    label: 'LinkedIn',
  },
  {
    icon: Instagram,
    url: 'https://www.instagram.com/aditya_choubey26',
    label: 'Instagram',
  },
  {
    icon: Github,
    url: 'https://github.com/Adityachoubey26',
    label: 'GitHub',
  },
  {
    icon: XMark,
    url: 'https://x.com/ChoubeyIx',
    label: 'X (Twitter)',
  },
  {
    icon: MessageCircle,
    url: 'https://wa.me/919310526618',
    label: 'WhatsApp',
  },
];

const LEGAL_CONTENT = {
  privacy: {
    title: 'Privacy Policy',
    content:
      'This portfolio website is operated by Aditya Choubey. We respect your privacy and do not collect, store, or sell personal information beyond details voluntarily provided via the contact form or email inquiries for professional collaboration.',
  },
  terms: {
    title: 'Terms of Service',
    content:
      'All projects, branding, and written materials showcased on this portfolio are the intellectual property of Aditya Choubey and respective project initiatives (TechEra, GraphEra) unless otherwise credited. Commercial reuse requires explicit permission.',
  },
  sitemap: {
    title: 'Portfolio Sitemap',
    content:
      'Pages and Navigation Hierarchy:\n• Home (#hero)\n• About Me (#about)\n• Experience (#experience)\n• Education (#education)\n• Projects Showcase (#projects)\n• Skills (#skills)\n• Ecosystems & Initiatives (#ecosystems)\n• TechEra Community (/techera)\n• GraphEra Digital Agency (/graphera)\n• Contact & Inquiries (#contact)',
  },
};

export const Footer = () => {
  const [email, setEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [subscribed, setSubscribed] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [modalContent, setModalContent] = useState(null);

  const location = useLocation();
  const navigate = useNavigate();

  // Close legal info modal with Escape
  useEffect(() => {
    if (!modalContent) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setModalContent(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [modalContent]);

  const prefersReducedMotion = () =>
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    });
  };

  const handleAnchorNav = (e, id) => {
    e.preventDefault();
    if (location.pathname !== '/') {
      navigate(`/#${id}`);
      return;
    }
    if (id === 'hero') {
      scrollToTop();
      window.history.pushState(null, '', '/');
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
      window.history.pushState(null, '', `#${id}`);
    }
  };

  const handleSubscribe = async (e) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed) return;

    setSubmitting(true);
    setErrorMsg('');
    try {
      const response = await fetch('https://formspree.io/f/mqkrvvpo', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          email: trimmed,
          message: 'Stay Connected update subscription via Footer',
        }),
      });
      if (!response.ok) throw new Error('Subscription failed');
      setSubscribed(true);
      setEmail('');
    } catch {
      setErrorMsg('Could not submit right now. Please try again or reach out via email.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <footer className="relative overflow-hidden bg-[#07110e] text-slate-300 pt-14 sm:pt-16 pb-8 z-20 border-t border-white/[0.08]">
      {/* Subtle restrained corner green undertones */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-0 overflow-hidden"
      >
        <div
          className="absolute -top-32 -left-24 w-[460px] h-[320px] rounded-full opacity-55"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(20, 92, 61, 0.28) 0%, transparent 70%)',
          }}
        />
        <div
          className="absolute -bottom-36 -right-24 w-[460px] h-[320px] rounded-full opacity-50"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(16, 185, 129, 0.16) 0%, transparent 70%)',
          }}
        />
      </div>

      <div className="container-custom relative z-10">
        {/* 4-Column Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-y-10 lg:gap-y-0">
          {/* Column 1: Profile & Socials */}
          <div className="lg:col-span-4 lg:pr-8 xl:pr-10 flex flex-col items-start">
            <a
              href="#hero"
              onClick={(e) => handleAnchorNav(e, 'hero')}
              className="flex items-center gap-3.5 mb-4 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#24d695] rounded-xl"
            >
              <div className="w-12 h-12 rounded-xl overflow-hidden border border-emerald-400/25 bg-[#0f1f1a] shrink-0">
                <img
                  src={adityaPic}
                  alt="Aditya Choubey"
                  className="w-full h-full object-cover object-[50%_20%] transition-transform duration-300 group-hover:scale-105"
                  loading="lazy"
                />
              </div>
              <div>
                <h3 className="font-display text-[19px] font-bold tracking-tight leading-tight text-white">
                  Aditya <span className="text-[#24d695]">Choubey</span>
                </h3>
                <p className="text-[12px] text-[#96ada5] font-medium leading-tight mt-1">
                  Full Stack Developer &amp; Community Builder
                </p>
              </div>
            </a>

            <p className="text-[13.5px] leading-[1.65] text-[#96ada5] max-w-[300px] mb-6">
              Building impactful web experiences, open communities and innovative
              solutions for a better tomorrow.
            </p>

            {/* Social Icons Row */}
            <div className="flex items-center gap-2.5">
              {SOCIAL_LINKS.map((item) => {
                const IconComponent = item.icon;
                return (
                  <a
                    key={item.label}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={item.label}
                    className="w-9 h-9 rounded-lg bg-[#0d1c17] border border-white/[0.1] flex items-center justify-center text-slate-300 hover:text-[#24d695] hover:border-[#24d695]/45 hover:bg-[#11261f] transition-all duration-200 hover:-translate-y-0.5 motion-reduce:transform-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#24d695]"
                  >
                    <IconComponent className="w-[15px] h-[15px]" strokeWidth={1.9} />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2 lg:border-l lg:border-white/[0.08] lg:px-7 xl:px-8">
            <h4 className="font-display font-bold text-[15.5px] text-white tracking-tight">
              Quick Links
            </h4>
            <div className="w-7 h-[2px] bg-[#24d695] rounded-full mt-2 mb-5" />

            <ul className="space-y-2.5">
              {QUICK_LINKS.map((link) => (
                <li key={link.name}>
                  <a
                    href={`/#${link.id}`}
                    onClick={(e) => handleAnchorNav(e, link.id)}
                    className="group flex items-center justify-between text-[13.5px] text-[#b8cbc4] hover:text-white transition-colors duration-200 py-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#24d695] rounded"
                  >
                    <span>{link.name}</span>
                    <ArrowRight
                      size={13}
                      className="text-[#5e776e] group-hover:text-[#24d695] group-hover:translate-x-0.5 transition-all duration-200"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: My Initiatives */}
          <div className="lg:col-span-3 lg:border-l lg:border-white/[0.08] lg:px-7 xl:px-8">
            <h4 className="font-display font-bold text-[15.5px] text-white tracking-tight">
              My Initiatives
            </h4>
            <div className="w-7 h-[2px] bg-[#24d695] rounded-full mt-2 mb-5" />

            <ul className="space-y-2.5">
              {INITIATIVE_LINKS.map((item) => {
                const IconComponent = item.icon;
                const inner = (
                  <>
                    <span className="flex items-center gap-3 min-w-0">
                      <span className="w-7 h-7 rounded-lg bg-[#0e201a] border border-emerald-400/15 flex items-center justify-center text-[#24d695] shrink-0 group-hover:border-[#24d695]/40 transition-colors">
                        <IconComponent size={13} strokeWidth={2} aria-hidden="true" />
                      </span>
                      <span className="truncate">{item.name}</span>
                    </span>
                    {item.isExternal ? (
                      <ArrowRight
                        size={13}
                        className="text-[#5e776e] group-hover:text-[#24d695] group-hover:translate-x-0.5 transition-all duration-200 shrink-0"
                      />
                    ) : (
                      <ArrowUpRight
                        size={13}
                        className="text-[#5e776e] group-hover:text-[#24d695] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200 shrink-0"
                      />
                    )}
                  </>
                );

                const itemClasses =
                  'group flex items-center justify-between gap-2 text-[13.5px] text-[#b8cbc4] hover:text-white transition-colors duration-200 py-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#24d695] rounded-lg';

                return (
                  <li key={item.name}>
                    {item.isExternal ? (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={itemClasses}
                      >
                        {inner}
                      </a>
                    ) : item.isAnchor ? (
                      <a
                        href={`/#${item.anchorId}`}
                        onClick={(e) => handleAnchorNav(e, item.anchorId)}
                        className={itemClasses}
                      >
                        {inner}
                      </a>
                    ) : (
                      <Link to={item.href} className={itemClasses}>
                        {inner}
                      </Link>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Column 4: Stay Connected */}
          <div className="lg:col-span-3 lg:border-l lg:border-white/[0.08] lg:pl-7 xl:pl-8">
            <h4 className="font-display font-bold text-[15.5px] text-white tracking-tight">
              Stay Connected
            </h4>
            <div className="w-7 h-[2px] bg-[#24d695] rounded-full mt-2 mb-5" />

            <p className="text-[13.5px] leading-[1.6] text-[#96ada5] mb-4">
              Get updates about my projects, community events and new content.
            </p>

            <form onSubmit={handleSubscribe} className="mb-6">
              <label htmlFor="footer-email" className="sr-only">
                Email address
              </label>
              <div className="flex items-center rounded-full bg-[#0d1c17] border border-white/[0.14] p-1 pl-3.5 focus-within:border-[#24d695]/70 transition-colors">
                <Mail
                  size={15}
                  className="text-[#789188] mr-2.5 shrink-0"
                  aria-hidden="true"
                />
                <input
                  id="footer-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  required
                  className="w-full min-w-0 bg-transparent text-[13px] text-white placeholder:text-[#6f867e] focus:outline-none py-1.5"
                />
                <button
                  type="submit"
                  disabled={submitting}
                  className="rounded-full bg-[#24d695] hover:bg-[#1ec185] active:scale-[0.98] text-[#051b13] font-bold text-[12.5px] px-4 py-2 transition-all shrink-0 cursor-pointer disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  {submitting ? '...' : subscribed ? 'Done' : 'Subscribe'}
                </button>
              </div>

              {subscribed && (
                <p className="mt-2 flex items-center gap-1.5 text-[12px] text-[#24d695] font-medium">
                  <CheckCircle2 size={13} aria-hidden="true" />
                  <span>Thanks for connecting! I&apos;ll be in touch.</span>
                </p>
              )}
              {errorMsg && (
                <p className="mt-2 text-[12px] text-rose-300">{errorMsg}</p>
              )}
            </form>

            {/* Location, Availability & Response Time */}
            <ul className="space-y-3 text-[13px] text-[#b8cbc4]">
              <li className="flex items-center gap-3">
                <span className="w-7 h-7 rounded-lg bg-[#0e201a] border border-emerald-400/15 flex items-center justify-center text-[#24d695] shrink-0">
                  <MapPin size={13} strokeWidth={2} aria-hidden="true" />
                </span>
                <span>New Delhi, India</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="w-7 h-7 rounded-lg bg-[#0e201a] border border-emerald-400/15 flex items-center justify-center text-[#24d695] shrink-0">
                  <Briefcase size={13} strokeWidth={2} aria-hidden="true" />
                </span>
                <span>Open to Opportunities</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="w-7 h-7 rounded-lg bg-[#0e201a] border border-emerald-400/15 flex items-center justify-center text-[#24d695] shrink-0">
                  <Zap size={13} strokeWidth={2} aria-hidden="true" />
                </span>
                <span>
                  Responds within{' '}
                  <strong className="font-semibold text-white">24 hours</strong>
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal & Back-to-Top Bar */}
        <div className="border-t border-white/[0.08] mt-12 sm:mt-14 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2.5 text-[12.5px] text-[#96ada5] text-center md:text-left">
            <span>© 2026 Aditya Choubey. All rights reserved.</span>
            <span className="hidden sm:inline text-white/20" aria-hidden="true">
              •
            </span>
            <span>
              Built with{' '}
              <span role="img" aria-label="love">
                ❤️
              </span>{' '}
              React and lots of{' '}
              <span role="img" aria-label="coffee">
                ☕
              </span>
            </span>
          </div>

          <div className="flex items-center gap-4 sm:gap-5">
            <div className="flex items-center gap-3 text-[12.5px] text-[#96ada5]">
              <button
                type="button"
                onClick={() => setModalContent(LEGAL_CONTENT.privacy)}
                className="hover:text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#24d695] rounded"
              >
                Privacy Policy
              </button>
              <span className="text-white/15" aria-hidden="true">
                |
              </span>
              <button
                type="button"
                onClick={() => setModalContent(LEGAL_CONTENT.terms)}
                className="hover:text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#24d695] rounded"
              >
                Terms of Service
              </button>
              <span className="text-white/15" aria-hidden="true">
                |
              </span>
              <button
                type="button"
                onClick={() => setModalContent(LEGAL_CONTENT.sitemap)}
                className="hover:text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#24d695] rounded"
              >
                Sitemap
              </button>
            </div>

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Scroll to top"
              className="w-10 h-10 rounded-full border border-[#24d695]/45 bg-[#0c1b16] flex items-center justify-center text-[#24d695] hover:bg-[#24d695]/15 hover:border-[#24d695] transition-all duration-200 hover:-translate-y-0.5 motion-reduce:transform-none cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#24d695]"
            >
              <ChevronUp size={18} strokeWidth={2} />
            </button>
          </div>
        </div>
      </div>

      {/* Accessible Info Modal (Privacy / Terms / Sitemap) */}
      {modalContent && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="footer-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
          onClick={() => setModalContent(null)}
        >
          <div
            className="bg-[#0d1c17] border border-white/12 rounded-2xl p-6 max-w-md w-full shadow-2xl text-left"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4 border-b border-white/10 pb-3">
              <h3
                id="footer-modal-title"
                className="font-display font-bold text-lg text-white"
              >
                {modalContent.title}
              </h3>
              <button
                type="button"
                aria-label="Close dialog"
                onClick={() => setModalContent(null)}
                className="w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 flex items-center justify-center transition-colors cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>
            <p className="text-sm text-slate-300 leading-relaxed whitespace-pre-line">
              {modalContent.content}
            </p>
          </div>
        </div>
      )}
    </footer>
  );
};

export default Footer;
