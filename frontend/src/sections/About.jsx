import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Code2, BookOpen, Users, Target } from 'lucide-react';
import adityaPortrait from '../assets/Aditya_Photo.png';

const VALUES = [
  {
    id: 'build',
    title: 'Build',
    description: 'Turn ideas into working products.',
    icon: Code2,
  },
  {
    id: 'learn',
    title: 'Learn',
    description: 'Explore new tools and improve my craft.',
    icon: BookOpen,
  },
  {
    id: 'collaborate',
    title: 'Collaborate',
    description: 'Work with peers, share knowledge and grow together.',
    icon: Users,
  },
];

export const About = () => {
  const shouldReduceMotion = useReducedMotion();

  const fadeUp = (delay = 0, yOffset = 14) => ({
    initial: shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: yOffset },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.2 },
    transition: {
      duration: shouldReduceMotion ? 0.2 : 0.48,
      delay: shouldReduceMotion ? 0 : delay,
      ease: [0.22, 1, 0.36, 1],
    },
  });

  return (
    <section
      id="about"
      aria-label="About Me"
      className="relative bg-white dark:bg-[#0b110e] pt-6 pb-8 md:pt-7 md:pb-9 lg:pt-7 lg:pb-10 scroll-mt-20 overflow-x-clip transition-colors duration-200"
    >
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-12 xl:gap-16 items-center">
          {/* ============================================================ */}
          {/* LEFT COLUMN — Real Studio Portrait & Floating Identity Badge */}
          {/* ============================================================ */}
          <div className="lg:col-span-4 flex justify-center lg:justify-start">
            <motion.div
              {...fadeUp(0, 18)}
              className="relative w-full max-w-[330px] sm:max-w-[350px] lg:max-w-[360px]"
            >
              {/* Soft pale mint-green organic backing shape */}
              <div
                aria-hidden="true"
                className="pointer-events-none select-none absolute -top-4 -left-4 right-2 -bottom-4 rounded-[44px] bg-[#e7f1ea] dark:bg-emerald-950/35 -rotate-[4deg]"
              />

              {/* Small decorative forest-green strokes near top-right */}
              <svg
                aria-hidden="true"
                width="38"
                height="32"
                viewBox="0 0 38 32"
                fill="none"
                className="pointer-events-none select-none hidden sm:block absolute -top-6 -right-8 text-[#184b31] dark:text-emerald-400 z-10"
              >
                <line
                  x1="6"
                  y1="3"
                  x2="5"
                  y2="14"
                  stroke="currentColor"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                />
                <line
                  x1="21"
                  y1="5"
                  x2="15"
                  y2="16"
                  stroke="currentColor"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                />
                <line
                  x1="34"
                  y1="15"
                  x2="23"
                  y2="23"
                  stroke="currentColor"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                />
              </svg>

              {/* Main Portrait Container */}
              <div className="relative z-10 aspect-[4/5] w-full rounded-[28px] overflow-hidden border-[5px] border-white dark:border-[#131c18] bg-slate-100 dark:bg-[#141c19] shadow-[0_22px_48px_-18px_rgba(24,75,49,0.22)]">
                <img
                  src={adityaPortrait}
                  alt="Aditya Choubey — Full Stack Developer"
                  className="w-full h-full object-cover object-[50%_18%]"
                  loading="lazy"
                  decoding="async"
                />
              </div>

              {/* Floating White Identity Badge (lower-left overlap) */}
              <motion.div
                {...fadeUp(0.22, 10)}
                className="absolute bottom-5 -left-2 sm:-left-6 lg:-left-7 z-20 inline-flex items-center gap-3 pl-2.5 pr-5 py-2 rounded-full bg-white dark:bg-[#131c18] border border-slate-200/80 dark:border-white/12 shadow-[0_14px_30px_-12px_rgba(15,29,46,0.18)]"
              >
                <div className="w-10 h-10 rounded-full bg-[#1f5c3e] dark:bg-emerald-700 text-white flex items-center justify-center shrink-0 shadow-[0_4px_12px_-4px_rgba(24,75,49,0.45)]">
                  <Code2 size={18} strokeWidth={2.1} aria-hidden="true" />
                </div>
                <div className="leading-tight">
                  <p className="font-display text-[14px] sm:text-[14.5px] font-bold text-[#0f1d2e] dark:text-white tracking-tight whitespace-nowrap">
                    Aditya Choubey
                  </p>
                  <p className="text-[11.5px] sm:text-[12px] font-medium text-slate-500 dark:text-slate-400 mt-0.5 whitespace-nowrap">
                    Full Stack Developer
                  </p>
                </div>
              </motion.div>
            </motion.div>
          </div>

          {/* ============================================================ */}
          {/* RIGHT COLUMN — Editorial Bio, Value Columns & Focus Strip    */}
          {/* ============================================================ */}
          <div className="lg:col-span-8 flex flex-col">
            {/* Eyebrow */}
            <motion.div {...fadeUp(0.05, 10)} className="flex items-center gap-3 mb-3">
              <span className="text-[12px] sm:text-[12.5px] font-bold uppercase tracking-[0.14em] text-[#184b31] dark:text-emerald-400">
                ABOUT ME
              </span>
              <span
                className="w-10 h-[1.5px] bg-[#184b31]/75 dark:bg-emerald-400/75 rounded-full"
                aria-hidden="true"
              />
            </motion.div>

            {/* Main Heading with Hand-Drawn Forest-Green Underline */}
            <motion.h2
              {...fadeUp(0.1, 12)}
              className="font-display text-[40px] sm:text-[50px] lg:text-[56px] font-extrabold tracking-[-0.03em] leading-[1.06] text-[#0f1d2e] dark:text-white mb-7"
            >
              <span>More About </span>
              <span className="relative inline-block text-[#184b31] dark:text-emerald-400">
                Me
                <svg
                  aria-hidden="true"
                  viewBox="0 0 110 14"
                  fill="none"
                  preserveAspectRatio="none"
                  className="absolute left-[-4%] -bottom-2 w-[112%] h-[11px] text-[#184b31] dark:text-emerald-400 pointer-events-none select-none"
                >
                  <path
                    d="M3 10.5C34 3.5 72 2.2 107 4.5"
                    stroke="currentColor"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </motion.h2>

            {/* Paragraphs */}
            <div className="space-y-4 text-[16px] sm:text-[17px] leading-[1.6] text-[#0f1d2e]/85 dark:text-slate-300 max-w-[700px] mb-9">
              <motion.p {...fadeUp(0.16, 10)}>
                I&apos;m a 3rd-year{' '}
                <strong className="font-bold text-[#0f1d2e] dark:text-white">
                  B.Tech IT
                </strong>{' '}
                student at GGSIPU who enjoys building practical products,
                exploring new technologies and working on real-world problems.
              </motion.p>
              <motion.p {...fadeUp(0.22, 10)}>
                I like to keep things simple — write clean code, ship useful
                features and continuously learn through projects, internships
                and tech communities.
              </motion.p>
            </div>

            {/* Three Horizontal Value Columns */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-y-5 sm:gap-y-0 mb-9">
              {VALUES.map((item, idx) => {
                const IconComponent = item.icon;
                return (
                  <motion.div
                    key={item.id}
                    {...fadeUp(0.28 + idx * 0.08, 12)}
                    className={`${
                      idx > 0
                        ? 'sm:border-l sm:border-[#e2ebe4] dark:sm:border-white/10 sm:pl-5 lg:pl-6'
                        : ''
                    } ${idx < VALUES.length - 1 ? 'sm:pr-4 lg:pr-5' : ''}`}
                  >
                    <div className="about-value-item flex items-start gap-3.5 rounded-xl p-2 -m-2 h-full">
                      <div className="about-value-icon-box w-11 h-11 rounded-[12px] bg-[#edf5ef] dark:bg-emerald-950/70 flex items-center justify-center shrink-0 mt-0.5">
                        <IconComponent
                          className="about-value-icon w-[21px] h-[21px] text-[#184b31] dark:text-emerald-400"
                          strokeWidth={1.85}
                          aria-hidden="true"
                        />
                      </div>
                      <div className="min-w-0">
                        <h3 className="font-display text-[17.5px] font-bold text-[#0f1d2e] dark:text-white tracking-tight leading-snug">
                          {item.title}
                        </h3>
                        <p className="text-[13.5px] leading-[1.45] text-slate-600 dark:text-slate-400 mt-1">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Bottom Focus Strip */}
            <motion.div
              {...fadeUp(0.46, 12)}
              className="w-full rounded-[18px] bg-[#f1f7f3] dark:bg-[#111b17] border border-[#e3ede6] dark:border-white/10 px-5 sm:px-7 py-4 sm:py-5 flex flex-col md:flex-row md:items-center gap-3 md:gap-6"
            >
              <div className="flex items-center gap-3 shrink-0">
                <Target
                  className="w-7 h-7 text-[#184b31] dark:text-emerald-400 shrink-0"
                  strokeWidth={1.9}
                  aria-hidden="true"
                />
                <h3 className="font-display text-[16.5px] sm:text-[17.5px] font-bold text-[#184b31] dark:text-emerald-400 tracking-tight whitespace-nowrap">
                  Currently Focused On
                </h3>
              </div>

              <span
                className="hidden md:block h-8 w-px bg-[#dce6df] dark:bg-white/12 shrink-0"
                aria-hidden="true"
              />

              <p className="text-[14.5px] sm:text-[15px] leading-[1.52] text-[#0f1d2e]/85 dark:text-slate-300">
                Building impactful projects, improving my DSA &amp; System
                Design skills and preparing for full-time opportunities.
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
