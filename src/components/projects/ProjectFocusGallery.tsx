import { motion, useReducedMotion } from 'motion/react';
import { useState } from 'react';
import type { ProjectPreview } from './HomeProjectStage';

interface ProjectFocusGalleryProps {
  projects: ProjectPreview[];
}

function ArrowUpRightIcon() {
  return (
    <svg viewBox="0 0 20 20" className="h-5 w-5" fill="none" aria-hidden="true">
      <path d="M5 15 15 5M7 5h8v8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const layoutClasses = [
  'lg:col-span-7 lg:row-span-2 lg:min-h-[44rem]',
  'lg:col-span-5 lg:min-h-[21.5rem]',
  'lg:col-span-5 lg:min-h-[21.5rem]',
  'lg:col-span-6 lg:min-h-[38rem]',
  'lg:col-span-6 lg:min-h-[38rem]',
];

export default function ProjectFocusGallery({ projects }: ProjectFocusGalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="grid gap-5 lg:grid-cols-12" onPointerLeave={() => setActiveIndex(null)}>
      {projects.map((project, index) => {
        const isActive = activeIndex === index;
        const isQuiet = activeIndex !== null && !isActive;

        return (
          <motion.a
            key={project.slug}
            href={`/projects/${project.slug}/`}
            className={`group relative isolate grid min-h-[28rem] grid-rows-[minmax(0,1fr)_auto] overflow-hidden rounded-3xl border border-ink/10 bg-surface shadow-[0_20px_60px_rgba(66,55,42,0.10)] outline-none focus-visible:ring-2 focus-visible:ring-accent dark:border-cloud/10 dark:bg-[#20231f] ${layoutClasses[index] ?? 'lg:col-span-6'}`}
            onPointerEnter={() => setActiveIndex(index)}
            onFocus={() => setActiveIndex(index)}
            onBlur={(event) => {
              if (!event.currentTarget.parentElement?.contains(event.relatedTarget as Node)) setActiveIndex(null);
            }}
            animate={{ scale: isActive && !prefersReducedMotion ? 1.012 : 1 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.24, ease: [0.22, 1, 0.36, 1] }}
          >
            <div
              className="relative min-h-0 overflow-hidden bg-mist dark:bg-cloud/5"
              style={{ backgroundColor: project.coverBackground }}
            >
              {project.cover ? (
                <motion.img
                  src={project.cover}
                  alt={project.coverAlt}
                  className={`absolute inset-0 h-full w-full ${project.coverFit === 'contain' ? 'object-contain' : 'object-cover'}`}
                  style={{ objectPosition: project.coverPosition ?? 'center' }}
                  loading={index < 2 ? 'eager' : 'lazy'}
                  animate={{
                    opacity: isQuiet ? 0.58 : 1,
                    filter: isQuiet ? 'saturate(0.68) blur(1px)' : 'saturate(1) blur(0px)',
                    scale: project.coverFit !== 'contain' && isActive && !prefersReducedMotion ? 1.018 : 1,
                  }}
                  transition={{ duration: prefersReducedMotion ? 0 : 0.3, ease: 'easeOut' }}
                />
              ) : (
                <motion.div
                  className="absolute inset-0 flex items-end bg-mist p-6 dark:bg-cloud/5"
                  animate={{ opacity: isQuiet ? 0.58 : 1 }}
                  transition={{ duration: prefersReducedMotion ? 0 : 0.3, ease: 'easeOut' }}
                >
                  <span className="font-display text-[11px] uppercase tracking-[0.12em] text-ink/45 dark:text-cloud/45">Cover study pending</span>
                </motion.div>
              )}
              <span className="absolute left-5 top-5 rounded-full bg-surface/90 px-3 py-1.5 font-display text-[10px] uppercase tracking-[0.14em] text-ink backdrop-blur-sm dark:bg-night/80 dark:text-cloud">
                {project.focus}
              </span>
            </div>

            <div className="relative z-10 bg-surface p-5 dark:bg-[#20231f] sm:p-6">
              <div className="flex items-end justify-between gap-5">
                <h2 className="max-w-2xl text-2xl font-semibold tracking-[-0.03em] sm:text-3xl">{project.title}</h2>
                <span className="shrink-0 text-accent transition-transform duration-300 group-hover:translate-x-1"><ArrowUpRightIcon /></span>
              </div>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-ink/65 dark:text-cloud/65 lg:hidden">
                {project.summary}
              </p>
              <p className="mt-3 hidden max-w-2xl text-sm leading-6 text-ink/65 dark:text-cloud/65 lg:block">
                {project.summary}
              </p>
            </div>
          </motion.a>
        );
      })}
    </div>
  );
}
