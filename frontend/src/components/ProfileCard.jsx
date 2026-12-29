import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import adityaPic from '../assets/aditya_pic.jpeg';

const CompanyLogo = ({ card }) => {
  if (card.logoType === 'veenero-mark') {
    // Renders the exact unmodified Veenero PNG, cleanly framed to its left wave mark
    // right inside the transparent gap between the wave icon and the wordmark text.
    return (
      <div className="w-10 h-10 rounded-full bg-white border border-slate-100 flex items-center justify-center shrink-0 overflow-hidden p-1.5 shadow-[0_1px_2px_rgba(15,29,46,0.06)]">
        <svg
          viewBox="2 0 76 144"
          className="h-full w-auto"
          role="img"
          aria-label={card.logoAlt}
        >
          <defs>
            <clipPath id="veenero-wave-clip">
              <polygon points="0,0 69,0 69,68 78,68 78,144 0,144" />
            </clipPath>
          </defs>
          <image
            href={card.logo}
            x="0"
            y="0"
            width="1047"
            height="144"
            clipPath="url(#veenero-wave-clip)"
          />
        </svg>
      </div>
    );
  }

  if (card.logoType === 'circle') {
    return (
      <div className="w-10 h-10 rounded-full bg-white border border-slate-200/80 flex items-center justify-center shrink-0 overflow-hidden shadow-[0_1px_2px_rgba(15,29,46,0.06)]">
        <img
          src={card.logo}
          alt={card.logoAlt}
          className="w-full h-full object-cover"
        />
      </div>
    );
  }

  return (
    <div className="w-10 h-10 rounded-full bg-white border border-slate-200/80 flex items-center justify-center shrink-0 overflow-hidden p-1 shadow-[0_1px_2px_rgba(15,29,46,0.06)]">
      <img
        src={card.logo}
        alt={card.logoAlt}
        className="w-full h-full object-contain"
      />
    </div>
  );
};

const FloatingExperienceCard = ({ card, index, shouldReduceMotion }) => {
  const cardClasses =
    'group flex items-center gap-3 w-full md:w-[248px] xl:w-[274px] pl-2.5 pr-4 py-2.5 rounded-[22px] bg-white dark:bg-[#131c18] border border-slate-200/80 dark:border-white/12 shadow-[0_12px_30px_-14px_rgba(15,29,46,0.16)] hover:shadow-[0_16px_34px_-12px_rgba(20,75,48,0.2)] hover:border-[#184b31]/30 dark:hover:border-emerald-500/40 transition-all duration-300 ease-out hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#184b31]';

  const inner = (
    <>
      <CompanyLogo card={card} />
      <div className="min-w-0 flex-1 text-left">
        <p className="text-[13px] font-bold text-[#0f1d2e] dark:text-white leading-tight truncate">
          {card.title}
        </p>
        <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400 leading-tight mt-0.5 truncate">
          {card.role}
        </p>
      </div>
      <ArrowUpRight
        size={14}
        className="text-slate-400 dark:text-slate-500 group-hover:text-[#184b31] dark:group-hover:text-emerald-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0"
      />
    </>
  );

  const handleAnchorClick = (e) => {
    if (!card.href.startsWith('#')) return;
    e.preventDefault();
    const target = document.getElementById(card.href.slice(1));
    if (target) {
      target.scrollIntoView({ behavior: shouldReduceMotion ? 'auto' : 'smooth' });
    }
  };

  return (
    <motion.div
      initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, x: -14, y: 10 }}
      animate={{ opacity: 1, x: 0, y: 0 }}
      transition={{
        duration: shouldReduceMotion ? 0.2 : 0.45,
        delay: shouldReduceMotion ? 0 : 0.3 + index * 0.09,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {card.isRoute ? (
        <Link to={card.href} className={cardClasses}>
          {inner}
        </Link>
      ) : (
        <a href={card.href} onClick={handleAnchorClick} className={cardClasses}>
          {inner}
        </a>
      )}
    </motion.div>
  );
};

export const ProfileCard = ({ cards = [] }) => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="relative w-full max-w-[430px] lg:max-w-[450px] mx-auto lg:ml-auto lg:mr-0 py-3">
      {/* Subtle organic pale sage-green backing shape behind the portrait */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none hidden sm:block absolute -top-3 -left-8 right-6 bottom-6 rounded-[48px] bg-[#eaf3ec] dark:bg-emerald-950/35 -rotate-[5deg] -z-0"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none select-none hidden sm:block absolute top-14 -right-6 w-32 h-48 rounded-[40px] bg-[#eff6f1] dark:bg-emerald-950/25 rotate-[8deg] -z-0"
      />

      {/* Crisp minimal corner accent strokes (top-right, matching reference) */}
      <svg
        aria-hidden="true"
        width="36"
        height="30"
        viewBox="0 0 36 30"
        fill="none"
        className="hidden sm:block pointer-events-none select-none absolute -top-6 -right-4 text-[#184b31] dark:text-emerald-400 z-10"
      >
        <line x1="6" y1="2" x2="8" y2="12" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
        <line x1="20" y1="4" x2="15" y2="15" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
        <line x1="33" y1="14" x2="23" y2="21" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
      </svg>

      {/* Main Real Photograph Frame */}
      <motion.div
        initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: shouldReduceMotion ? 0.2 : 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 w-full aspect-[4/4.35] rounded-[32px] overflow-hidden border-[4px] border-white dark:border-[#131c18] bg-slate-100 dark:bg-[#141c19] shadow-[0_20px_48px_-22px_rgba(15,29,46,0.24)]"
      >
        <img
          src={adityaPic}
          alt="Aditya Choubey — Full Stack Developer"
          className="w-full h-full object-cover object-[50%_18%]"
          loading="eager"
          decoding="async"
        />
      </motion.div>

      {/* Three Overlapping Floating Experience & Community Cards */}
      <div className="mt-4 grid grid-cols-1 gap-2.5 md:mt-0 md:flex md:flex-col md:gap-3.5 md:absolute md:bottom-12 md:-left-16 lg:-left-24 xl:-left-32 z-20">
        {cards.map((card, index) => (
          <FloatingExperienceCard
            key={card.id}
            card={card}
            index={index}
            shouldReduceMotion={shouldReduceMotion}
          />
        ))}
      </div>
    </div>
  );
};

export default ProfileCard;
