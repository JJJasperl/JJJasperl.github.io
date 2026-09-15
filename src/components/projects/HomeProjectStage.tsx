import { useEffect, useRef } from 'react';
import type { MouseEvent as ReactMouseEvent, PointerEvent as ReactPointerEvent } from 'react';

export interface ProjectPreview {
  slug: string;
  title: string;
  summary: string;
  cover?: string;
  coverAlt: string;
  coverPosition?: string;
  coverFit?: 'cover' | 'contain';
  coverBackground?: string;
  focus: string;
}

interface HomeProjectStageProps {
  projects: ProjectPreview[];
}

interface ProjectRailCardProps {
  project: ProjectPreview;
  index: number;
  duplicate?: boolean;
}

const cardWidths = [
  'md:w-[34rem]',
  'md:w-[24rem]',
  'md:w-[20rem]',
  'md:w-[36rem]',
  'md:w-[36rem]',
  'md:w-[23rem]',
];

function ArrowUpRightIcon() {
  return (
    <svg viewBox="0 0 20 20" className="h-5 w-5" fill="none" aria-hidden="true">
      <path d="M5 15 15 5M7 5h8v8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ProjectRailCard({ project, index, duplicate = false }: ProjectRailCardProps) {
  return (
    <a
      href={`/projects/${project.slug}/`}
      tabIndex={duplicate ? -1 : undefined}
      className={`group grid h-[29rem] w-[82vw] max-w-[22rem] shrink-0 snap-start grid-rows-[minmax(0,1fr)_auto] rounded-3xl outline-none transition-transform duration-300 hover:-translate-y-1 focus-visible:-translate-y-1 focus-visible:ring-2 focus-visible:ring-accent sm:h-[30rem] md:max-w-none ${cardWidths[index] ?? 'md:w-[25rem]'}`}
    >
      <div
        className="relative min-h-0 overflow-hidden rounded-3xl border border-ink/10 bg-surface dark:border-cloud/10 dark:bg-cloud/5"
        style={{ backgroundColor: project.coverBackground }}
      >
        {project.cover ? (
          <img
            src={project.cover}
            alt={duplicate ? '' : project.coverAlt}
            className={`pointer-events-none absolute inset-0 h-full w-full select-none transition-transform duration-700 ${project.coverFit === 'contain' ? 'object-contain' : 'object-cover group-hover:scale-[1.025] group-focus-visible:scale-[1.025]'}`}
            style={{ objectPosition: project.coverPosition ?? 'center' }}
            loading={duplicate || index > 1 ? 'lazy' : 'eager'}
            draggable={false}
          />
        ) : (
          <div className="absolute inset-0 flex items-end bg-mist p-6 dark:bg-cloud/5">
            <span className="font-display text-[11px] uppercase tracking-[0.12em] text-ink/45 dark:text-cloud/45">Cover study pending</span>
          </div>
        )}

        <div className="pointer-events-none absolute inset-x-3 bottom-3 translate-y-3 rounded-xl bg-surface/95 p-4 opacity-0 shadow-[0_12px_35px_rgba(66,55,42,0.16)] backdrop-blur-md transition-[opacity,transform] duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 dark:bg-night/90">
          <p className="text-sm leading-6 text-ink/70 dark:text-cloud/70">{project.summary}</p>
          <span className="mt-3 inline-flex items-center gap-2 text-sm font-medium text-accent">
            Open project
            <ArrowUpRightIcon />
          </span>
        </div>
      </div>

      <div className="px-1 pt-4">
        <div className="flex items-start justify-between gap-4">
          <h3 className="text-2xl font-semibold tracking-[-0.03em]">{project.title}</h3>
          <span className="shrink-0 text-accent transition-transform duration-300 group-hover:translate-x-1 group-focus-visible:translate-x-1">
            <ArrowUpRightIcon />
          </span>
        </div>
        <p className="mt-2 font-display text-[10px] uppercase tracking-[0.12em] text-ink/45 dark:text-cloud/45">{project.focus}</p>
        <p className="project-card-touch-summary mt-3 text-sm leading-6 text-ink/65 dark:text-cloud/65">{project.summary}</p>
      </div>
    </a>
  );
}

export default function HomeProjectStage({ projects }: HomeProjectStageProps) {
  const railRef = useRef<HTMLDivElement>(null);
  const suppressClickRef = useRef(false);
  const dragRef = useRef({ active: false, startX: 0, startScroll: 0, moved: false, pointerId: -1 });

  const normalizeRail = (rail: HTMLDivElement) => {
    const groupWidth = rail.scrollWidth / 3;
    if (!Number.isFinite(groupWidth) || groupWidth <= 0) return;

    if (rail.scrollLeft < groupWidth * 0.5) {
      rail.scrollLeft += groupWidth;
      if (dragRef.current.active) dragRef.current.startScroll += groupWidth;
    } else if (rail.scrollLeft > groupWidth * 1.5) {
      rail.scrollLeft -= groupWidth;
      if (dragRef.current.active) dragRef.current.startScroll -= groupWidth;
    }
  };

  useEffect(() => {
    const rail = railRef.current;
    if (!rail || projects.length === 0) return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce), (hover: none), (pointer: coarse)');
    let canAutoMove = !motionQuery.matches;

    const centerRail = () => {
      const groupWidth = rail.scrollWidth / 3;
      if (groupWidth > 0) rail.scrollLeft = groupWidth;
    };

    const interval = window.setInterval(() => {
      const interactionPaused = dragRef.current.active || rail.matches(':hover') || rail.contains(document.activeElement);
      if (canAutoMove && !interactionPaused) {
        rail.scrollLeft += 1;
        normalizeRail(rail);
      }
    }, 32);

    const handleMotionChange = () => {
      canAutoMove = !motionQuery.matches;
    };

    const centerFrame = window.requestAnimationFrame(centerRail);
    motionQuery.addEventListener('change', handleMotionChange);

    return () => {
      window.cancelAnimationFrame(centerFrame);
      window.clearInterval(interval);
      motionQuery.removeEventListener('change', handleMotionChange);
    };
  }, [projects.length]);

  if (projects.length === 0) return null;

  const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== 'mouse' || event.button !== 0 || !railRef.current) return;

    dragRef.current = {
      active: true,
      startX: event.clientX,
      startScroll: railRef.current.scrollLeft,
      moved: false,
      pointerId: event.pointerId,
    };
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const rail = railRef.current;
    if (!rail || !dragRef.current.active) return;

    const distance = event.clientX - dragRef.current.startX;
    if (Math.abs(distance) > 4 && !dragRef.current.moved) {
      dragRef.current.moved = true;
      event.currentTarget.setPointerCapture(event.pointerId);
    }
    rail.scrollLeft = dragRef.current.startScroll - distance;
    normalizeRail(rail);
    if (dragRef.current.moved) event.preventDefault();
  };

  const finishDrag = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active) return;

    suppressClickRef.current = dragRef.current.moved;
    dragRef.current.active = false;
    if (dragRef.current.pointerId >= 0 && event.currentTarget.hasPointerCapture(dragRef.current.pointerId)) {
      event.currentTarget.releasePointerCapture(dragRef.current.pointerId);
    }
  };

  const handleClickCapture = (event: ReactMouseEvent<HTMLDivElement>) => {
    if (!suppressClickRef.current) return;
    event.preventDefault();
    event.stopPropagation();
    suppressClickRef.current = false;
  };

  const projectGroups = [
    { key: 'before', duplicate: true },
    { key: 'primary', duplicate: false },
    { key: 'after', duplicate: true },
  ];

  return (
    <div>
      <div className="project-marquee-shell relative -mx-5 border-y border-ink/15 bg-transparent py-6 dark:border-cloud/15 sm:-mx-8" aria-label="Selected projects">
        <div
          ref={railRef}
          className="project-marquee-viewport select-none px-5 sm:px-8"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={finishDrag}
          onPointerCancel={finishDrag}
          onClickCapture={handleClickCapture}
          onScroll={(event) => {
            if (!dragRef.current.active) normalizeRail(event.currentTarget);
          }}
        >
          <div className="project-marquee-track">
            {projectGroups.map((group) => (
              <div key={group.key} className="project-marquee-group" aria-hidden={group.duplicate ? 'true' : undefined}>
                {projects.map((project, index) => (
                  <ProjectRailCard key={`${group.key}-${project.slug}`} project={project} index={index} duplicate={group.duplicate} />
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-5 flex justify-end">
        <a className="inline-flex min-h-11 items-center gap-3 border-b-2 border-accent font-medium outline-none transition-colors hover:bg-accent hover:px-2 hover:text-cloud focus-visible:bg-accent focus-visible:px-2 focus-visible:text-cloud" href="/projects/">
          View all projects
          <ArrowUpRightIcon />
        </a>
      </div>
    </div>
  );
}
