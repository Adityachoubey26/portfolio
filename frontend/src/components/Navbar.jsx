import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { useLocation, useNavigate } from 'react-router-dom';
import { ArrowUpRight, Moon, Sun, Menu, X } from 'lucide-react';
import adityaPic from '../assets/aditya_pic.jpeg';
import heroData from '../data/heroData';

const NAV_LINKS = [
  { name: 'About', href: '#about', id: 'about' },
  { name: 'Experience', href: '#experience', id: 'experience' },
  { name: 'Projects', href: '#projects', id: 'projects' },
  { name: 'Community', href: '#ecosystems', id: 'ecosystems' },
  { name: 'Skills', href: '#skills', id: 'skills' },
  { name: 'Education', href: '#education', id: 'education' },
];

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDark, setIsDark] = useState(() => {
    if (typeof window === 'undefined') return false;
    try {
      return localStorage.getItem('portfolio-theme') === 'dark';
    } catch {
      return false;
    }
  });

  const location = useLocation();
  const navigate = useNavigate();
  const shouldReduceMotion = useReducedMotion();

  // Apply theme class to <html>
  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('portfolio-theme', isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage restrictions
    }
  }, [isDark]);

  // Lightweight sticky scroll shadow detection
  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setScrolled(window.scrollY > 12);
          ticking = false;
        });
        ticking = true;
      }
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Track active home section with IntersectionObserver
  useEffect(() => {
    if (location.pathname !== '/') {
      setActiveSection('');
      return;
    }

    const sectionIds = ['hero', ...NAV_LINKS.map((l) => l.id)];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id === 'hero' ? '' : entry.target.id);
          }
        });
      },
      { rootMargin: '-32% 0px -58% 0px', threshold: 0 }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [location.pathname]);

  // Close mobile menu on desktop resize
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Lock body scroll when mobile drawer is open
  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  const handleNavClick = (e, href) => {
    setIsMobileMenuOpen(false);
    if (!href.startsWith('#')) return;

    e.preventDefault();
    const targetId = href.slice(1);

    if (location.pathname !== '/') {
      navigate(`/#${targetId}`);
      return;
    }

    if (targetId === 'hero') {
      window.scrollTo({
        top: 0,
        behavior: shouldReduceMotion ? 'auto' : 'smooth',
      });
      window.history.pushState(null, '', '/');
      return;
    }

    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: shouldReduceMotion ? 'auto' : 'smooth' });
      window.history.pushState(null, '', href);
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 border-b ${
          scrolled
            ? 'bg-white/95 dark:bg-[#0b110e]/95 backdrop-blur-md border-slate-200/90 dark:border-white/10 shadow-[0_1px_12px_rgba(15,23,42,0.06)]'
            : 'bg-white dark:bg-[#0b110e] border-slate-200/75 dark:border-white/10'
        }`}
      >
        <div className="container-custom">
          <nav
            aria-label="Main Navigation"
            className="flex items-center justify-between h-[72px] gap-4"
          >
            {/* Left: Profile Avatar + Identity */}
            <div className="flex items-center gap-5 shrink-0">
              <a
                href="#hero"
                onClick={(e) => handleNavClick(e, '#hero')}
                className="flex items-center gap-3 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#144b30] rounded-lg"
              >
                <div className="w-10 h-10 rounded-full overflow-hidden border border-slate-200 dark:border-white/15 shrink-0">
                  <img
                    src={adityaPic}
                    alt={heroData.brand.name}
                    className="w-full h-full object-cover object-[50%_20%] transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-col leading-tight">
                  <span className="font-display font-bold text-[15px] tracking-tight text-slate-900 dark:text-white group-hover:text-[#144b30] dark:group-hover:text-emerald-400 transition-colors">
                    {heroData.brand.name}
                  </span>
                  <span className="text-[11.5px] font-medium text-slate-500 dark:text-slate-400 mt-0.5">
                    {heroData.brand.subtitle}
                  </span>
                </div>
              </a>

              <span
                className="hidden lg:block h-7 w-px bg-slate-200/90 dark:bg-white/10"
                aria-hidden="true"
              />
            </div>

            {/* Center: Desktop Navigation Links */}
            <div className="hidden lg:flex items-center gap-7 xl:gap-8">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className={`relative py-1.5 text-[14px] font-semibold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#144b30] rounded ${
                      isActive
                        ? 'text-[#144b30] dark:text-emerald-400'
                        : 'text-slate-800 dark:text-slate-200 hover:text-[#144b30] dark:hover:text-emerald-400'
                    }`}
                  >
                    <span>{link.name}</span>
                    {isActive && (
                      <motion.span
                        layoutId="activeNavUnderline"
                        className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#144b30] dark:bg-emerald-400 rounded-full"
                        transition={
                          shouldReduceMotion
                            ? { duration: 0 }
                            : { type: 'spring', stiffness: 420, damping: 32 }
                        }
                      />
                    )}
                  </a>
                );
              })}
            </div>

            {/* Right: Theme Toggle + Let's Talk CTA + Mobile Menu */}
            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => setIsDark((prev) => !prev)}
                aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
                title={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
                className="w-10 h-10 rounded-xl border border-slate-200/90 dark:border-white/15 bg-white dark:bg-[#141c19] text-slate-700 dark:text-slate-200 hover:border-slate-300 dark:hover:border-white/25 hover:bg-slate-50 dark:hover:bg-[#1b2622] flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#144b30]"
              >
                {isDark ? <Sun size={17} strokeWidth={1.9} /> : <Moon size={17} strokeWidth={1.9} />}
              </button>

              <span
                className="hidden sm:block h-7 w-px bg-slate-200/90 dark:bg-white/10"
                aria-hidden="true"
              />

              <a
                href={heroData.ctas.contact.href}
                onClick={(e) => handleNavClick(e, heroData.ctas.contact.href)}
                className="hidden sm:inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#144b30] hover:bg-[#113d28] dark:bg-emerald-700 dark:hover:bg-emerald-600 text-white text-[13.5px] font-semibold tracking-tight transition-all duration-200 shadow-[0_1px_3px_rgba(15,23,42,0.12)] hover:-translate-y-[1px] active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#144b30] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#0b110e]"
              >
                <span>{heroData.ctas.contact.text}</span>
                <ArrowUpRight size={15} strokeWidth={2.1} />
              </a>

              {/* Mobile Menu Trigger */}
              <button
                type="button"
                onClick={() => setIsMobileMenuOpen((prev) => !prev)}
                aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={isMobileMenuOpen}
                className="lg:hidden w-10 h-10 rounded-xl border border-slate-200/90 dark:border-white/15 bg-white dark:bg-[#141c19] text-slate-800 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-[#1b2622] flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#144b30]"
              >
                {isMobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
              </button>
            </div>
          </nav>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.18 }}
            className="fixed inset-0 z-50 bg-slate-950/35 backdrop-blur-sm lg:hidden flex justify-end"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <motion.div
              initial={shouldReduceMotion ? { opacity: 0 } : { x: '100%' }}
              animate={shouldReduceMotion ? { opacity: 1 } : { x: 0 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { x: '100%' }}
              transition={
                shouldReduceMotion
                  ? { duration: 0.15 }
                  : { type: 'spring', damping: 28, stiffness: 280 }
              }
              className="w-full max-w-xs h-full bg-white dark:bg-[#0f1613] border-l border-slate-200 dark:border-white/10 shadow-2xl p-6 flex flex-col justify-between"
              onClick={(e) => e.stopPropagation()}
            >
              <div>
                <div className="flex items-center justify-between pb-5 border-b border-slate-200/80 dark:border-white/10">
                  <div className="flex items-center gap-3">
                    <img
                      src={adityaPic}
                      alt={heroData.brand.name}
                      className="w-9 h-9 rounded-full object-cover object-[50%_20%] border border-slate-200 dark:border-white/15"
                    />
                    <div className="leading-tight">
                      <p className="font-display font-bold text-sm text-slate-900 dark:text-white">
                        {heroData.brand.name}
                      </p>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400">
                        {heroData.brand.subtitle}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setIsMobileMenuOpen(false)}
                    aria-label="Close navigation menu"
                    className="w-8 h-8 rounded-lg border border-slate-200 dark:border-white/15 text-slate-600 dark:text-slate-300 flex items-center justify-center hover:bg-slate-50 dark:hover:bg-white/5"
                  >
                    <X size={16} />
                  </button>
                </div>

                <div className="flex flex-col gap-1 mt-5">
                  {NAV_LINKS.map((link) => {
                    const isActive = activeSection === link.id;
                    return (
                      <a
                        key={link.name}
                        href={link.href}
                        onClick={(e) => handleNavClick(e, link.href)}
                        className={`px-4 py-3 rounded-xl text-[14.5px] font-semibold transition-colors flex items-center justify-between ${
                          isActive
                            ? 'bg-[#edf5f0] dark:bg-emerald-950/60 text-[#144b30] dark:text-emerald-300'
                            : 'text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-white/5'
                        }`}
                      >
                        <span>{link.name}</span>
                        {isActive && (
                          <span className="w-1.5 h-1.5 rounded-full bg-[#144b30] dark:bg-emerald-400" />
                        )}
                      </a>
                    );
                  })}
                </div>
              </div>

              <div className="pt-5 border-t border-slate-200/80 dark:border-white/10 space-y-3">
                <a
                  href={heroData.ctas.contact.href}
                  onClick={(e) => handleNavClick(e, heroData.ctas.contact.href)}
                  className="w-full inline-flex items-center justify-center gap-1.5 px-5 py-3 rounded-xl bg-[#144b30] hover:bg-[#113d28] text-white text-sm font-semibold transition-colors"
                >
                  <span>{heroData.ctas.contact.text}</span>
                  <ArrowUpRight size={15} />
                </a>
                <p className="text-center text-xs text-slate-500 dark:text-slate-400">
                  New Delhi, India • Open to Opportunities
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
