import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import {
  ArrowUpRight,
  GraduationCap,
  Briefcase,
  Users,
  Calendar,
} from 'lucide-react';
import heroData from '../data/heroData';
import ProfileCard from '../components/ProfileCard';
import TechStackMarquee from '../components/TechStackMarquee';

const GithubMark = ({ className = 'w-[18px] h-[18px]' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
    />
  </svg>
);

const StatIcon = ({ icon }) => {
  const iconClass = 'hero-stat-icon w-[20px] h-[20px] text-[#184b31] dark:text-emerald-400 shrink-0';
  switch (icon) {
    case 'cgpa':
      return <GraduationCap className={iconClass} strokeWidth={1.85} />;
    case 'internships':
      return <Briefcase className={iconClass} strokeWidth={1.85} />;
    case 'community':
      return <Users className={iconClass} strokeWidth={1.85} />;
    case 'events':
      return <Calendar className={iconClass} strokeWidth={1.85} />;
    default:
      return null;
  }
};

const StatItem = ({ stat, index, shouldReduceMotion }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.25 });
  const [displayValue, setDisplayValue] = useState(
    shouldReduceMotion ? stat.value : 0
  );

  useEffect(() => {
    if (shouldReduceMotion) {
      setDisplayValue(stat.value);
      return;
    }
    if (!isInView) return;

    const duration = 850;
    let startTime = null;
    let rafId = null;

    const step = (timestamp) => {
      if (startTime === null) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(progress >= 1 ? stat.value : eased * stat.value);
      if (progress < 1) {
        rafId = window.requestAnimationFrame(step);
      }
    };

    rafId = window.requestAnimationFrame(step);
    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [isInView, stat.value, shouldReduceMotion]);

  const formatted = (() => {
    if (stat.decimals > 0) {
      return displayValue.toFixed(stat.decimals);
    }
    const rounded = Math.round(displayValue);
    return stat.formatLocale ? rounded.toLocaleString('en-US') : String(rounded);
  })();

  const dividerClasses =
    index > 0
      ? 'xl:border-l xl:border-[#dce6df] dark:xl:border-white/10'
      : '';

  return (
    <motion.div
      ref={ref}
      initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{
        duration: shouldReduceMotion ? 0.2 : 0.42,
        delay: shouldReduceMotion ? 0 : index * 0.06,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={`h-full ${dividerClasses}`}
    >
      <div className="hero-stat-item h-full px-3.5 sm:px-4 xl:px-4 py-3.5 sm:py-4 flex items-center gap-3">
        <div className="hero-stat-icon-box w-10 h-10 rounded-[12px] bg-[#e6f0e9] dark:bg-emerald-950/70 flex items-center justify-center shrink-0">
          <StatIcon icon={stat.icon} />
        </div>
        <div className="min-w-0">
          <div className="font-display font-extrabold text-[20px] sm:text-[22px] leading-none tracking-[-0.02em] text-[#0f1d2e] dark:text-white tabular-nums whitespace-nowrap">
            {formatted}
            {stat.suffix}
          </div>
          <div className="text-[11.5px] sm:text-[12px] font-medium text-slate-600 dark:text-slate-400 leading-[1.28] mt-1.5">
            {stat.label}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export const Hero = () => {
  const shouldReduceMotion = useReducedMotion();

  const itemMotion = (delay = 0) => ({
    initial: shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 14 },
    animate: { opacity: 1, y: 0 },
    transition: {
      duration: shouldReduceMotion ? 0.2 : 0.48,
      delay: shouldReduceMotion ? 0 : delay,
      ease: [0.22, 1, 0.36, 1],
    },
  });

  const handleAnchorScroll = (e, href) => {
    if (!href.startsWith('#')) return;
    e.preventDefault();
    const target = document.getElementById(href.slice(1));
    if (target) {
      target.scrollIntoView({ behavior: shouldReduceMotion ? 'auto' : 'smooth' });
      window.history.pushState(null, '', href);
    }
  };

  return (
    <section
      id="hero"
      aria-label="Hero Introduction"
      className="relative bg-white dark:bg-[#0b110e] pt-[108px] sm:pt-[122px] lg:pt-[128px] pb-10 sm:pb-12 transition-colors duration-200 overflow-x-clip"
    >
      <div className="container-custom">
        {/* Top Two-Column Hero Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 xl:gap-10 items-center">
          {/* Left Column: Badge, Headline, Subtitle, Description, CTAs, Stats */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            {/* Open to Opportunities Badge */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: shouldReduceMotion ? 0.2 : 0.4 }}
              className="mb-6"
            >
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#edf5f0] dark:bg-emerald-950/60 border border-[#dbe8df] dark:border-emerald-800/60 text-[#184b31] dark:text-emerald-300 text-[13px] font-semibold tracking-tight">
                <span className="w-2 h-2 rounded-full bg-[#1a6e42] dark:bg-emerald-400 shrink-0" />
                {heroData.badge}
              </span>
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              {...itemMotion(0.06)}
              className="font-display text-[36px] sm:text-[48px] lg:text-[50px] xl:text-[58px] font-extrabold tracking-[-0.03em] leading-[1.08] text-[#0f1d2e] dark:text-white mb-4"
            >
              <span>{heroData.headline.prefix}</span>
              <span className="text-[#184b31] dark:text-emerald-400">
                {heroData.headline.highlight}
              </span>
            </motion.h1>

            {/* Professional Subtitle */}
            <motion.p
              {...itemMotion(0.12)}
              className="text-[14.5px] sm:text-[16px] font-medium text-slate-600 dark:text-slate-300 tracking-tight mb-5"
            >
              {heroData.subtitle}
            </motion.p>

            {/* Concise Highlighted Description */}
            <motion.p
              {...itemMotion(0.18)}
              className="text-[16px] sm:text-[17.5px] leading-[1.6] text-slate-700 dark:text-slate-300 max-w-[590px] mb-8"
            >
              {heroData.description.before}
              <span className="font-semibold text-[#184b31] dark:text-emerald-400">
                {heroData.description.highlight1}
              </span>
              {heroData.description.middle}
              <span className="font-semibold text-[#184b31] dark:text-emerald-400">
                {heroData.description.highlight2}
              </span>
              {heroData.description.after}
            </motion.p>

            {/* Pill CTA Buttons */}
            <motion.div
              {...itemMotion(0.24)}
              className="flex flex-wrap items-center gap-3.5 mb-10"
            >
              <a
                href={heroData.ctas.primary.href}
                onClick={(e) => handleAnchorScroll(e, heroData.ctas.primary.href)}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#184b31] hover:bg-[#123b26] dark:bg-emerald-700 dark:hover:bg-emerald-600 text-white text-[14.5px] font-semibold tracking-tight transition-all duration-300 shadow-[0_8px_20px_-8px_rgba(24,75,49,0.45)] hover:shadow-[0_12px_24px_-8px_rgba(24,75,49,0.5)] hover:-translate-y-[2px] active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#184b31] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#0b110e]"
              >
                <span>{heroData.ctas.primary.text}</span>
                <ArrowUpRight size={16} strokeWidth={2.2} />
              </a>

              <a
                href={heroData.ctas.secondary.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-white dark:bg-[#131c18] hover:bg-[#f7faf8] dark:hover:bg-[#1b2622] border border-slate-200/95 dark:border-white/15 hover:border-[#184b31]/35 dark:hover:border-emerald-500/40 text-[#0f1d2e] dark:text-white text-[14.5px] font-semibold tracking-tight transition-all duration-300 shadow-[0_4px_14px_-8px_rgba(15,29,46,0.12)] hover:-translate-y-[2px] active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#184b31] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#0b110e]"
              >
                <GithubMark className="w-[18px] h-[18px]" />
                <span>{heroData.ctas.secondary.text}</span>
              </a>
            </motion.div>

            {/* Unified Horizontal Stats Panel */}
            <div className="hero-stats-panel w-full max-w-[710px] rounded-[22px] bg-[#f7faf8] dark:bg-[#111916] border border-[#e3ebe5] dark:border-white/10 overflow-hidden">
              <div className="grid grid-cols-2 xl:grid-cols-4 items-stretch">
                {heroData.stats.map((stat, idx) => (
                  <div
                    key={stat.id}
                    className={`${
                      idx % 2 === 1
                        ? 'border-l border-[#e3ebe5] dark:border-white/10 xl:border-l-0'
                        : ''
                    } ${
                      idx >= 2
                        ? 'border-t border-[#e3ebe5] dark:border-white/10 xl:border-t-0'
                        : ''
                    }`}
                  >
                    <StatItem
                      stat={stat}
                      index={idx}
                      shouldReduceMotion={shouldReduceMotion}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Real Portrait + Backing Shape + Floating Experience Cards */}
          <div className="lg:col-span-5 md:pl-16 lg:pl-12 xl:pl-10">
            <ProfileCard cards={heroData.floatingCards} />
          </div>
        </div>

        {/* Preserved Tech Stack Infinite Marquee */}
        <motion.div {...itemMotion(0.32)}>
          <TechStackMarquee
            title={heroData.techStack.title}
            subtitle={heroData.techStack.subtitle}
            items={heroData.techStack.items}
          />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
