import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowUpRight, ExternalLink } from 'lucide-react';
import { projectsData } from '../data/projectsData';

const GithubMark = ({ className = 'w-4 h-4' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
    />
  </svg>
);

const ProjectActions = ({ project }) => (
  <div className="flex flex-wrap items-center gap-2.5 pt-5 mt-auto border-t border-slate-100 dark:border-white/8">
    {project.github && (
      <a
        href={project.github}
        target="_blank"
        rel="noopener noreferrer"
        onClick={(e) => e.stopPropagation()}
        className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#0f1d2e] hover:bg-[#1a2e47] dark:bg-white dark:hover:bg-slate-100 text-white dark:text-[#0f1d2e] text-[13px] font-semibold tracking-tight transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#184b31] focus-visible:ring-offset-2"
      >
        <GithubMark className="w-[15px] h-[15px]" />
        <span>GitHub</span>
      </a>
    )}
    {project.live && (
      <a
        href={project.live}
        target="_blank"
        rel="noopener noreferrer"
        onClick={(e) => e.stopPropagation()}
        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white dark:bg-[#131d19] hover:bg-[#edf5f0] dark:hover:bg-emerald-950/60 border border-slate-200/95 dark:border-white/15 hover:border-[#184b31]/40 dark:hover:border-emerald-500/40 text-[#0f1d2e] dark:text-slate-100 hover:text-[#184b31] dark:hover:text-emerald-300 text-[13px] font-semibold tracking-tight transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#184b31] focus-visible:ring-offset-2"
      >
        <span>Live Demo</span>
        <ExternalLink size={13} strokeWidth={2.1} aria-hidden="true" />
      </a>
    )}
  </div>
);

const TechStackList = ({ stack = [] }) => (
  <ul className="flex flex-wrap gap-2" aria-label="Technologies used">
    {stack.map((tech) => (
      <li
        key={tech}
        className="text-[12px] font-medium text-slate-700 dark:text-slate-300 bg-[#f4f7f5] dark:bg-[#16201c] border border-[#e3eae5] dark:border-white/10 rounded-lg px-2.5 py-1 leading-none"
      >
        {tech}
      </li>
    ))}
  </ul>
);

const ProjectThumbnail = ({ src, alt, className = '' }) => (
  <div
    className={`relative overflow-hidden bg-slate-100 dark:bg-[#15201b] ${className}`}
  >
    <img
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transform-none"
    />
  </div>
);

const FeaturedProjectCard = ({ project, shouldReduceMotion }) => {
  const navigate = useNavigate();

  const handleOpen = () => navigate(`/projects/${project.id}`);

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleOpen();
    }
  };

  return (
    <motion.div
      initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: shouldReduceMotion ? 0.2 : 0.48, ease: [0.22, 1, 0.36, 1] }}
      className="mb-6 lg:mb-7"
    >
      <article
        role="button"
        tabIndex={0}
        onClick={handleOpen}
        onKeyDown={handleKeyDown}
        aria-label={`View case study for ${project.title}`}
        className="group grid grid-cols-1 lg:grid-cols-12 rounded-[22px] overflow-hidden bg-white dark:bg-[#111916] border border-slate-200/90 dark:border-white/10 shadow-[0_2px_14px_-6px_rgba(15,29,46,0.08)] hover:shadow-[0_18px_36px_-18px_rgba(15,29,46,0.16)] hover:border-[#184b31]/30 dark:hover:border-emerald-500/35 transition-all duration-300 ease-out hover:-translate-y-1 motion-reduce:transform-none cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#184b31]"
      >
        {/* Left: Large UI Thumbnail */}
        <div className="lg:col-span-7 p-3 sm:p-4 lg:p-5 bg-[#f7faf8] dark:bg-[#0e1512] lg:border-r border-b lg:border-b-0 border-slate-100 dark:border-white/8 flex items-center">
          <ProjectThumbnail
            src={project.image}
            alt={`${project.title} project preview`}
            className="w-full aspect-[16/10] rounded-[14px] border border-slate-200/80 dark:border-white/10"
          />
        </div>

        {/* Right: Structured Case-Study Content */}
        <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col">
          <div className="flex items-start justify-between gap-3 mb-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center px-2.5 py-1 rounded-md bg-[#edf5f0] dark:bg-emerald-950/60 border border-[#dbe8df] dark:border-emerald-800/50 text-[#184b31] dark:text-emerald-300 text-[11px] font-bold uppercase tracking-[0.08em]">
                {project.category}
              </span>
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-slate-500 dark:text-slate-400">
                <span className="w-1.5 h-1.5 rounded-full bg-[#1a6e42] dark:bg-emerald-400" />
                Featured
              </span>
            </div>

            <span
              aria-hidden="true"
              className="w-9 h-9 rounded-full border border-slate-200/90 dark:border-white/12 flex items-center justify-center text-slate-500 dark:text-slate-400 group-hover:text-[#184b31] dark:group-hover:text-emerald-300 group-hover:border-[#184b31]/35 dark:group-hover:border-emerald-500/40 transition-colors duration-200 shrink-0"
            >
              <ArrowUpRight
                size={16}
                strokeWidth={2}
                className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transform-none"
              />
            </span>
          </div>

          <h3 className="font-display text-[26px] sm:text-[30px] font-extrabold tracking-[-0.025em] leading-tight text-[#0f1d2e] dark:text-white group-hover:text-[#184b31] dark:group-hover:text-emerald-300 transition-colors duration-200 mb-3">
            {project.title}
          </h3>

          <p className="text-[14.5px] sm:text-[15px] leading-[1.6] text-slate-600 dark:text-slate-300 mb-6">
            {project.description}
          </p>

          <div className="mb-6">
            <TechStackList stack={project.techStack} />
          </div>

          <ProjectActions project={project} />
        </div>
      </article>
    </motion.div>
  );
};

const ProjectCard = ({ project, index, isWide = false, shouldReduceMotion }) => {
  const navigate = useNavigate();

  const handleOpen = () => navigate(`/projects/${project.id}`);

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleOpen();
    }
  };

  return (
    <motion.div
      initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: shouldReduceMotion ? 0.2 : 0.45,
        delay: shouldReduceMotion ? 0 : index * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={`h-full ${isWide ? 'md:col-span-2' : ''}`}
    >
      <article
        role="button"
        tabIndex={0}
        onClick={handleOpen}
        onKeyDown={handleKeyDown}
        aria-label={`View case study for ${project.title}`}
        className={`group h-full rounded-[20px] overflow-hidden bg-white dark:bg-[#111916] border border-slate-200/90 dark:border-white/10 shadow-[0_2px_12px_-6px_rgba(15,29,46,0.07)] hover:shadow-[0_16px_32px_-16px_rgba(15,29,46,0.15)] hover:border-[#184b31]/30 dark:hover:border-emerald-500/35 transition-all duration-300 ease-out hover:-translate-y-1 motion-reduce:transform-none cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#184b31] ${
          isWide ? 'grid grid-cols-1 md:grid-cols-12' : 'flex flex-col'
        }`}
      >
        {/* Thumbnail */}
        <div
          className={`bg-[#f7faf8] dark:bg-[#0e1512] p-3 sm:p-3.5 border-slate-100 dark:border-white/8 ${
            isWide
              ? 'md:col-span-6 border-b md:border-b-0 md:border-r flex items-center'
              : 'border-b'
          }`}
        >
          <ProjectThumbnail
            src={project.image}
            alt={`${project.title} project preview`}
            className="w-full aspect-[16/10] rounded-[12px] border border-slate-200/75 dark:border-white/10"
          />
        </div>

        {/* Content */}
        <div
          className={`p-5 sm:p-6 flex flex-col flex-1 ${
            isWide ? 'md:col-span-6 md:p-7' : ''
          }`}
        >
          <div className="flex items-start justify-between gap-3 mb-3">
            <span className="inline-flex items-center px-2.5 py-1 rounded-md bg-[#edf5f0] dark:bg-emerald-950/60 border border-[#dbe8df] dark:border-emerald-800/50 text-[#184b31] dark:text-emerald-300 text-[10.5px] font-bold uppercase tracking-[0.08em]">
              {project.category}
            </span>

            <span
              aria-hidden="true"
              className="w-8 h-8 rounded-full border border-slate-200/90 dark:border-white/12 flex items-center justify-center text-slate-500 dark:text-slate-400 group-hover:text-[#184b31] dark:group-hover:text-emerald-300 group-hover:border-[#184b31]/35 dark:group-hover:border-emerald-500/40 transition-colors duration-200 shrink-0"
            >
              <ArrowUpRight
                size={15}
                strokeWidth={2}
                className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transform-none"
              />
            </span>
          </div>

          <h3 className="font-display text-[22px] sm:text-[24px] font-extrabold tracking-[-0.02em] leading-snug text-[#0f1d2e] dark:text-white group-hover:text-[#184b31] dark:group-hover:text-emerald-300 transition-colors duration-200 mb-2">
            {project.title}
          </h3>

          <p className="text-[14px] sm:text-[14.5px] leading-[1.58] text-slate-600 dark:text-slate-300 mb-5">
            {project.description}
          </p>

          <div className="mb-5">
            <TechStackList stack={project.techStack} />
          </div>

          <ProjectActions project={project} />
        </div>
      </article>
    </motion.div>
  );
};

export const Projects = () => {
  const shouldReduceMotion = useReducedMotion();

  const featuredProject = projectsData.rescueiq;
  const secondaryProjects = [
    projectsData.techvistar,
    projectsData['online-judge'],
    projectsData['student-portal'],
  ].filter(Boolean);

  return (
    <section
      id="projects"
      aria-label="Selected Work"
      className="relative bg-white dark:bg-[#0b110e] pt-8 pb-8 md:pt-9 md:pb-9 lg:pt-10 lg:pb-10 scroll-mt-24 overflow-x-clip transition-colors duration-200"
    >
      <div className="container-custom">
        {/* Section Header */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: shouldReduceMotion ? 0.2 : 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl mb-10 sm:mb-12"
        >
          <div className="flex items-center gap-3 mb-3">
            <span className="text-[12px] font-bold uppercase tracking-[0.14em] text-[#184b31] dark:text-emerald-400">
              SELECTED WORK
            </span>
            <span
              className="w-10 h-[1.5px] bg-[#184b31]/75 dark:bg-emerald-400/75 rounded-full"
              aria-hidden="true"
            />
          </div>

          <h2 className="font-display text-[36px] sm:text-[46px] lg:text-[52px] font-extrabold tracking-[-0.03em] leading-[1.08] text-[#0f1d2e] dark:text-white mb-3.5">
            <span>Things I&apos;ve </span>
            <span className="text-[#184b31] dark:text-emerald-400">Built.</span>
          </h2>

          <p className="text-[15.5px] sm:text-[16.5px] leading-[1.6] text-slate-600 dark:text-slate-300">
            A selection of products, platforms and experiments built to solve
            practical problems through technology.
          </p>
        </motion.div>

        {/* Featured Project — RescueIQ */}
        {featuredProject && (
          <FeaturedProjectCard
            project={featuredProject}
            shouldReduceMotion={shouldReduceMotion}
          />
        )}

        {/* Secondary Projects — Balanced 2-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-7 items-stretch">
          {secondaryProjects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              isWide={index === secondaryProjects.length - 1 && secondaryProjects.length % 2 === 1}
              shouldReduceMotion={shouldReduceMotion}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
