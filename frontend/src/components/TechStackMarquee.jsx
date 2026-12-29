import React from 'react';
import {
  MonitorSmartphone,
  CloudCog,
  Workflow,
  BookOpen,
  PenTool,
  Palette,
  Lightbulb,
  Users,
  Video,
} from 'lucide-react';

const TechBrandIcon = ({ id }) => {
  switch (id) {
    case 'react':
      return (
        <svg className="w-5 h-5 shrink-0" viewBox="-11.5 -10.23174 23 20.46348" aria-hidden="true">
          <circle cx="0" cy="0" r="2.05" fill="#61DAFB" />
          <g stroke="#61DAFB" strokeWidth="1" fill="none">
            <ellipse rx="11" ry="4.2" />
            <ellipse rx="11" ry="4.2" transform="rotate(60)" />
            <ellipse rx="11" ry="4.2" transform="rotate(120)" />
          </g>
        </svg>
      );
    case 'nextjs':
      return (
        <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="11" fill="#0f172a" />
          <path d="M8.5 16.5V7.5L16.8 18.2" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="15.5" y1="7.5" x2="15.5" y2="13.5" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'typescript':
      return (
        <span
          aria-hidden="true"
          className="w-5 h-5 rounded-[4px] bg-[#3178C6] text-white font-extrabold text-[9.5px] flex items-end justify-end pr-[2px] pb-[1px] leading-none shrink-0"
        >
          TS
        </span>
      );
    case 'javascript':
      return (
        <span
          aria-hidden="true"
          className="w-5 h-5 rounded-[4px] bg-[#F7DF1E] text-black font-extrabold text-[9.5px] flex items-end justify-end pr-[2px] pb-[1px] leading-none shrink-0"
        >
          JS
        </span>
      );
    case 'html-css':
      return (
        <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M3 2L4.8 19.5L12 21.5L19.2 19.5L21 2H3Z" fill="#E44D26" />
          <path d="M12 3.6V19.8L17.7 18.2L19.2 3.6H12Z" fill="#F16529" />
          <path d="M12 7.7H7.7L8 10.9H12V14.1L9.6 13.5L9.4 11.8H7.2L7.6 15.6L12 16.8V14.1H12Z" fill="#EBEBEB" />
          <path d="M12 7.7V10.9H15.9L15.6 14.1L12 15.1V16.8L16.4 15.6L16.8 10.9H12V7.7Z" fill="#FFFFFF" />
        </svg>
      );
    case 'tailwind':
      return (
        <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M12 6c-2.4 0-3.9 1.2-4.5 3.6.9-1.2 1.95-1.65 3.15-1.35.68.17 1.17.67 1.71 1.22.89.9 1.93 1.95 4.14 1.95 2.4 0 3.9-1.2 4.5-3.6-.9 1.2-1.95 1.65-3.15 1.35-.68-.17-1.17-.67-1.71-1.22C15.26 7.05 14.22 6 12 6zm-4.5 6C5.1 12 3.6 13.2 3 15.6c.9-1.2 1.95-1.65 3.15-1.35.68.17 1.17.67 1.71 1.22.89.9 1.93 1.95 4.14 1.95 2.4 0 3.9-1.2 4.5-3.6-.9 1.2-1.95 1.65-3.15 1.35-.68-.17-1.17-.67-1.71-1.22C10.76 13.05 9.72 12 7.5 12z"
            fill="#06B6D4"
          />
        </svg>
      );
    case 'framer-motion':
      return (
        <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M5 1H19V8.5H12L5 1Z" fill="#0055FF" />
          <path d="M5 8.5H12L19 16H5V8.5Z" fill="#FF0055" />
          <path d="M12 16L5 23V16H12Z" fill="#BB4B96" />
        </svg>
      );
    case 'responsive-ui':
      return <MonitorSmartphone className="w-5 h-5 text-indigo-500 shrink-0" strokeWidth={1.9} aria-hidden="true" />;
    case 'nodejs':
      return (
        <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M12 1.8L21 7v10l-9 5.2L3 17V7l9-5.2z"
            fill="#eef6ec"
            stroke="#539E43"
            strokeWidth="1.6"
          />
          <text
            x="12"
            y="14.6"
            textAnchor="middle"
            fontSize="7.4"
            fontWeight="800"
            fontFamily="system-ui, sans-serif"
            fill="#3b7a2e"
          >
            JS
          </text>
        </svg>
      );
    case 'express':
      return (
        <span
          aria-hidden="true"
          className="inline-flex items-center justify-center w-5 h-5 font-sans font-semibold text-[13px] tracking-tighter text-slate-900 dark:text-slate-100 leading-none shrink-0"
        >
          ex
        </span>
      );
    case 'mongodb':
      return (
        <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M12 2s5.5 5.2 5.5 11.2c0 3.7-2.6 6.8-5.5 8.3-2.9-1.5-5.5-4.6-5.5-8.3C6.5 7.2 12 2 12 2z"
            fill="#47A248"
          />
          <path
            d="M12 2.4v18.8c-2.6-1.4-5.1-4.3-5.1-8 0-5.4 4.6-10.3 5.1-10.8z"
            fill="#56B857"
          />
          <path d="M11.6 15.5h.8v6.9h-.8z" fill="#A6A385" />
        </svg>
      );
    case 'postgresql':
      return (
        <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="10" fill="#336791" />
          <path
            d="M12 5.5c-2.8 0-4.8 1.9-4.8 4.8 0 2.6 1 3.7 1.8 5.2.5.9 1.2 2 2.2 2.4.5.2 1.2.2 1.6 0 1-.4 1.7-1.5 2.2-2.4.8-1.5 1.8-2.6 1.8-5.2 0-2.9-2-4.8-4.8-4.8z"
            fill="#ffffff"
          />
          <circle cx="10.2" cy="9.6" r="0.9" fill="#336791" />
          <circle cx="13.8" cy="9.6" r="0.9" fill="#336791" />
        </svg>
      );
    case 'firebase':
      return (
        <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M4.5 18.5L7.2 2.8C7.3 2.3 7.9 2.1 8.2 2.5L12 9.5L4.5 18.5Z" fill="#FFA000" />
          <path d="M12.5 10L14.2 6.5C14.4 6 15.1 6 15.3 6.5L19.5 18.5L12.5 10Z" fill="#F57C00" />
          <path d="M12 22.5L19.5 18.5L15.3 6.5C15.1 6 14.4 6 14.2 6.5L12.5 10L4.5 18.5L12 22.5Z" fill="#FFCA28" />
        </svg>
      );
    case 'java':
      return (
        <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M8.5 17.5C7.2 18 6.5 18.8 6.8 19.6C7.3 20.8 9.8 21.4 13 21.2C15.9 21 18.3 20.1 19 19.1" stroke="#5382A1" strokeWidth="1.7" strokeLinecap="round" />
          <path d="M7.5 14.8C6.6 15.3 6.8 16.4 8.5 16.9C10.9 17.6 14.5 17.5 16.8 16.4" stroke="#5382A1" strokeWidth="1.7" strokeLinecap="round" />
          <path d="M12.5 3.5C13.5 5 11.4 6.7 11.6 8.3C11.8 9.5 13 10.6 11.7 12.6" stroke="#E76F00" strokeWidth="1.7" strokeLinecap="round" />
          <path d="M15.4 6.2C16.1 7.4 14.6 8.8 14.9 10.2C15.1 11.1 15.9 11.8 15 13.1" stroke="#E76F00" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );
    case 'spring-boot':
      return (
        <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="10" fill="#6DB33F" />
          <path d="M16.8 7.2C12 7.8 8 11.8 7.4 16.6C12.2 16 16.2 12 16.8 7.2Z" fill="#ffffff" />
        </svg>
      );
    case 'rest-api':
      return <CloudCog className="w-5 h-5 text-sky-500 shrink-0" strokeWidth={1.9} aria-hidden="true" />;
    case 'docker':
      return (
        <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M13.5 10.2H11V7.9H13.5V10.2ZM10.4 10.2H7.9V7.9H10.4V10.2ZM7.3 10.2H4.8V7.9H7.3V10.2ZM13.5 7.3H11V5H13.5V7.3ZM10.4 7.3H7.9V5H10.4V7.3ZM16.6 10.2H14.1V7.9H16.6V10.2ZM22.8 11.3C22.2 10.7 21.1 10.5 20.3 10.6C20.1 10 19.6 9.3 18.8 8.9L18.2 8.6L17.9 9.2C17.5 9.9 17.4 10.8 17.6 11.6C17.1 11.9 16.3 12.1 15.6 12.1H2.4C2 14.5 2.7 17.1 4.6 18.5C6.8 20.2 11.9 20.3 15.6 18.3C19.5 16.3 21.9 13.1 22.8 11.3Z"
            fill="#2496ED"
          />
        </svg>
      );
    case 'git':
      return (
        <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect
            x="12"
            y="2.1"
            width="14"
            height="14"
            rx="2.2"
            transform="rotate(45 12 2.1)"
            fill="#F05032"
          />
          <circle cx="12" cy="8.5" r="1.45" fill="#fff" />
          <circle cx="12" cy="15.5" r="1.45" fill="#fff" />
          <circle cx="15.4" cy="12" r="1.45" fill="#fff" />
          <path d="M12 9.5v4.8M12 9.5l2.7 2" stroke="#fff" strokeWidth="1.25" />
        </svg>
      );
    case 'github':
      return (
        <svg className="w-5 h-5 text-slate-900 dark:text-white shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
          />
        </svg>
      );
    case 'vite':
      return (
        <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M21.5 4.2L12.6 20.6C12.3 21.1 11.7 21.1 11.4 20.6L2.5 4.2C2.2 3.7 2.6 3.1 3.2 3.2L12 4.8L20.8 3.2C21.4 3.1 21.8 3.7 21.5 4.2Z" fill="#646CFF" />
          <path d="M15.6 2.4L9 11.2H12.9L9.8 18.2L17.4 8.8H13.4L15.6 2.4Z" fill="#FFD62E" />
        </svg>
      );
    case 'vercel-netlify':
      return (
        <svg className="w-5 h-5 text-slate-900 dark:text-white shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 3.2L21.5 19.6H2.5L12 3.2Z" />
        </svg>
      );
    case 'vscode':
      return (
        <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M17.2 2.5L7.4 11.4L3.6 8.5L2 9.5L5.2 12L2 14.5L3.6 15.5L7.4 12.6L17.2 21.5L22 19.2V4.8L17.2 2.5ZM17.2 16.5L10.8 12L17.2 7.5V16.5Z" fill="#007ACC" />
        </svg>
      );
    case 'postman':
      return (
        <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="10" fill="#FF6C37" />
          <path d="M6.8 12.3L15.4 7.5L12.1 16.5L10.5 13.7L6.8 12.3Z" fill="#ffffff" />
        </svg>
      );
    case 'cicd':
      return <Workflow className="w-5 h-5 text-sky-600 shrink-0" strokeWidth={1.9} aria-hidden="true" />;
    case 'linux':
      return (
        <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <ellipse cx="12" cy="13.5" rx="5.5" ry="7" fill="#F1F5F9" stroke="#1E293B" strokeWidth="1.4" />
          <ellipse cx="12" cy="8.2" rx="4.2" ry="3.8" fill="#1E293B" />
          <circle cx="10.6" cy="7.6" r="0.75" fill="#fff" />
          <circle cx="13.4" cy="7.6" r="0.75" fill="#fff" />
          <polygon points="12,8.6 10.7,10.1 13.3,10.1" fill="#F59E0B" />
          <ellipse cx="8.6" cy="20" rx="2.6" ry="1.3" fill="#F59E0B" />
          <ellipse cx="15.4" cy="20" rx="2.6" ry="1.3" fill="#F59E0B" />
        </svg>
      );
    case 'figma':
      return (
        <svg className="w-5 h-5 shrink-0" viewBox="0 0 38 57" fill="none" aria-hidden="true">
          <path d="M19 28.5C19 23.25 23.25 19 28.5 19C33.75 19 38 23.25 38 28.5C38 33.75 33.75 38 28.5 38C23.25 38 19 33.75 19 28.5Z" fill="#1ABCFE" />
          <path d="M0 47.5C0 42.25 4.25 38 9.5 38H19V47.5C19 52.75 14.75 57 9.5 57C4.25 57 0 52.75 0 47.5Z" fill="#0ACF83" />
          <path d="M19 0V19H28.5C33.75 19 38 14.75 38 9.5C38 4.25 33.75 0 28.5 0H19Z" fill="#FF7262" />
          <path d="M0 9.5C0 14.75 4.25 19 9.5 19H19V0H9.5C4.25 0 0 4.25 0 9.5Z" fill="#F24E1E" />
          <path d="M0 28.5C0 33.75 4.25 38 9.5 38H19V19H9.5C4.25 19 0 23.25 0 28.5Z" fill="#A259FF" />
        </svg>
      );
    case 'design-systems':
      return <BookOpen className="w-5 h-5 text-violet-500 shrink-0" strokeWidth={1.9} aria-hidden="true" />;
    case 'brand-identity':
      return <PenTool className="w-5 h-5 text-slate-700 dark:text-slate-300 shrink-0" strokeWidth={1.9} aria-hidden="true" />;
    case 'ui-ux-strategy':
      return <Palette className="w-5 h-5 text-purple-600 shrink-0" strokeWidth={1.9} aria-hidden="true" />;
    case 'product-thinking':
      return <Lightbulb className="w-5 h-5 text-amber-500 shrink-0" strokeWidth={1.9} aria-hidden="true" />;
    case 'community-building':
      return <Users className="w-5 h-5 text-emerald-600 shrink-0" strokeWidth={1.9} aria-hidden="true" />;
    case 'content-creation':
      return <Video className="w-5 h-5 text-violet-600 shrink-0" strokeWidth={1.9} aria-hidden="true" />;
    default:
      return null;
  }
};

const TechPill = ({ tech }) => (
  <li className="inline-flex items-center justify-center gap-2.5 h-[44px] px-4 rounded-full bg-[#f4f7f5] dark:bg-[#131d19] border border-[#dfe6e1] dark:border-white/12 shadow-[0_1px_3px_rgba(15,23,42,0.04)] hover:bg-[#ebf2ee] dark:hover:bg-[#1a2722] hover:border-[#c3d3c8] dark:hover:border-emerald-500/35 transition-colors duration-200 shrink-0 select-none">
    <TechBrandIcon id={tech.id} />
    <span className="text-[13px] font-semibold text-slate-800 dark:text-slate-100 whitespace-nowrap leading-none">
      {tech.name}
    </span>
  </li>
);

export const TechStackMarquee = ({ title, subtitle, items = [] }) => {
  return (
    <div className="mt-12 sm:mt-14 pt-7 border-t border-slate-200/85 dark:border-white/10">
      {/* Header Row: Tech Stack heading + supporting description */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-4 mb-5">
        <h2 className="font-display font-bold text-[15px] text-slate-900 dark:text-white tracking-tight shrink-0">
          {title}
        </h2>
        <span
          className="hidden sm:block h-4 w-px bg-slate-300/90 dark:bg-white/15"
          aria-hidden="true"
        />
        <p className="text-[13px] sm:text-[13.5px] font-medium text-slate-500 dark:text-slate-400">
          {subtitle}
        </p>
      </div>

      {/* Seamless Right-to-Left Infinite Marquee */}
      <div
        className="tech-marquee-viewport overflow-hidden fade-mask-x py-1"
        aria-label="Technologies and skills"
      >
        <div className="tech-marquee-track flex w-max">
          {/* Primary list */}
          <ul className="flex items-center gap-3 pr-3 shrink-0">
            {items.map((tech) => (
              <TechPill key={`a-${tech.id}`} tech={tech} />
            ))}
          </ul>

          {/* Internal duplicate for mathematically seamless -50% loop */}
          <ul className="tech-marquee-duplicate flex items-center gap-3 pr-3 shrink-0" aria-hidden="true">
            {items.map((tech) => (
              <TechPill key={`b-${tech.id}`} tech={tech} />
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default TechStackMarquee;
