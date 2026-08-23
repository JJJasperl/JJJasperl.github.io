import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react';
import { useEffect, useRef, useState } from 'react';

type HomeScene = {
  id: string;
  src: string;
  alt: string;
  objectPosition?: string;
};

type IndexItem = {
  label: string;
  description: string;
  href: string;
  sceneId: string;
  tint: string;
};

const DEFAULT_SCENE_ID = 'coast-sunset';
const HOVER_INTENT_DELAY = 120;
const RETURN_TO_DEFAULT_DELAY = 250;

// These paintings are derived from author-selected travel photographs. Travel
// and reserve scenes stay preloaded until their matching sections are added.
const scenes: HomeScene[] = [
  {
    id: DEFAULT_SCENE_ID,
    src: '/images/home/coast-sunset.webp',
    alt: 'Watercolor memory of the coast at sunset',
    objectPosition: 'left center',
  },
  {
    id: 'projects-window',
    src: '/images/home/projects-window.webp',
    alt: 'Painted lodge windows framing a mountain range',
    objectPosition: 'left center',
  },
  {
    id: 'places-yellowstone',
    src: '/images/home/places-yellowstone.webp',
    alt: 'Watercolor memory of a Yellowstone thermal spring',
    objectPosition: 'left center',
  },
  {
    id: 'travel-snow-forest',
    src: '/images/home/travel-snow-forest.webp',
    alt: 'Watercolor memory of a car beside a snow-covered forest',
    objectPosition: 'left center',
  },
  {
    id: 'reserve-mountain-reflection',
    src: '/images/home/reserve-mountain-reflection.webp',
    alt: 'Watercolor memory of mountains reflected in still water',
    objectPosition: 'left center',
  },
];

const indexItems: IndexItem[] = [
  {
    label: 'Projects',
    description: 'Things I have made',
    href: '#projects',
    sceneId: 'projects-window',
    tint: 'rgba(59, 70, 88, 0.08)',
  },
  {
    label: 'Places',
    description: 'Photographs from somewhere I have been',
    href: '#places',
    sceneId: 'places-yellowstone',
    tint: 'rgba(189, 101, 68, 0.08)',
  },
  {
    label: 'Interests',
    description: 'A selective public list',
    href: '#interests',
    sceneId: 'travel-snow-forest',
    tint: 'rgba(120, 130, 120, 0.12)',
  },
  {
    label: 'Practices',
    description: 'Learning and training records',
    href: '#practices',
    sceneId: 'reserve-mountain-reflection',
    tint: 'rgba(36, 39, 32, 0.1)',
  },
];

function getScene(sceneId: string) {
  return scenes.find((scene) => scene.id === sceneId) ?? scenes[0];
}

export default function LandscapeHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const hoverTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [activeSceneId, setActiveSceneId] = useState(DEFAULT_SCENE_ID);
  const [activeTint, setActiveTint] = useState('rgba(59, 70, 88, 0.04)');
  const reduceMotion = useReducedMotion();
  const activeScene = getScene(activeSceneId);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const imageY = useSpring(useTransform(scrollYProgress, [0, 1], [-18, 42]), {
    stiffness: 90,
    damping: 24,
  });
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.035, 1.1]);

  const clearHoverTimer = () => {
    if (hoverTimerRef.current) {
      clearTimeout(hoverTimerRef.current);
      hoverTimerRef.current = null;
    }
  };

  const showItemScene = (item: IndexItem, delay = HOVER_INTENT_DELAY) => {
    clearHoverTimer();
    hoverTimerRef.current = setTimeout(() => {
      setActiveSceneId(item.sceneId);
      setActiveTint(item.tint);
    }, reduceMotion ? 0 : delay);
  };

  const returnToDefaultScene = () => {
    clearHoverTimer();
    hoverTimerRef.current = setTimeout(() => {
      setActiveSceneId(DEFAULT_SCENE_ID);
      setActiveTint('rgba(59, 70, 88, 0.04)');
    }, reduceMotion ? 0 : RETURN_TO_DEFAULT_DELAY);
  };

  useEffect(() => {
    for (const scene of scenes) {
      const image = new Image();
      image.src = scene.src;
    }

    return clearHoverTimer;
  }, []);

  return (
    <section ref={sectionRef} className="relative pb-10 lg:min-h-[calc(100dvh-8rem)] lg:pb-16" aria-labelledby="home-title">
      <div className="relative overflow-hidden rounded-3xl bg-[#f3f0e8] shadow-[0_28px_80px_rgba(66,55,42,0.16)] dark:bg-night lg:grid lg:min-h-[calc(100dvh-9rem)] lg:max-h-[52rem] lg:grid-cols-[minmax(0,1.7fr)_minmax(24rem,0.78fr)]">
        <div className="relative min-h-[31rem] overflow-hidden bg-[#f3f0e8] sm:min-h-[40rem] lg:min-h-0">
          <motion.div
            className="absolute -inset-8"
            style={reduceMotion ? undefined : { y: imageY, scale: imageScale }}
          >
            <AnimatePresence initial={false} mode="sync">
              <motion.img
                key={activeScene.id}
                src={activeScene.src}
                alt={activeScene.alt}
                className="ink-scene absolute inset-0 h-full w-full object-cover"
                style={{
                  objectPosition: activeScene.objectPosition,
                  WebkitMaskSize: 'var(--ink-size)',
                  maskSize: 'var(--ink-size)',
                }}
                initial={
                  reduceMotion
                    ? false
                    : {
                        opacity: 0,
                        scale: 1.008,
                        filter: 'blur(5px)',
                        '--ink-size': '58% 76%',
                      }
                }
                animate={{
                  opacity: 1,
                  scale: 1,
                  filter: 'blur(0px)',
                  '--ink-size': '148% 172%',
                }}
                exit={
                  reduceMotion
                    ? undefined
                    : {
                        opacity: 0,
                        scale: 1.006,
                        filter: 'blur(3px)',
                      }
                }
                transition={{ duration: reduceMotion ? 0 : 0.82, ease: [0.22, 1, 0.36, 1] }}
                fetchPriority="high"
              />
            </AnimatePresence>
            <motion.div
              className="absolute inset-0"
              animate={{ backgroundColor: activeTint }}
              transition={{ duration: reduceMotion ? 0 : 0.45 }}
              aria-hidden="true"
            />
          </motion.div>

          <div className="absolute inset-0 bg-gradient-to-t from-night/10 via-transparent to-transparent" aria-hidden="true" />
        </div>

        <div className="relative z-10 mx-4 -mt-16 rounded-3xl border border-ink/10 bg-surface/95 p-6 shadow-[0_24px_70px_rgba(66,55,42,0.2)] backdrop-blur-md dark:border-cloud/10 dark:bg-night/95 sm:mx-8 sm:-mt-24 sm:p-7 lg:mx-0 lg:my-auto lg:mt-auto lg:w-auto lg:rounded-none lg:border-0 lg:border-l lg:border-ink/10 lg:bg-transparent lg:p-8 lg:shadow-none lg:backdrop-blur-none dark:lg:border-cloud/10 dark:lg:bg-transparent">
          <div>
            <h1 id="home-title" className="text-4xl font-semibold leading-[0.95] tracking-[-0.04em] [word-spacing:0.08em] sm:text-5xl">Jasper Liu</h1>
            <p className="mt-5 max-w-sm text-base leading-7 text-ink/70 dark:text-cloud/70">Projects, places, and a few things I keep returning to.</p>
          </div>

          <nav
            className="mt-8 border-t border-ink/80 dark:border-cloud/80"
            aria-label="Explore Jasper's personal index"
            onMouseLeave={returnToDefaultScene}
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
                returnToDefaultScene();
              }
            }}
          >
            {indexItems.map((item) => (
              <a
                key={item.label}
                className="group grid min-h-12 grid-cols-[7rem_1fr] items-center gap-3 border-b border-ink/15 py-2.5 transition-[background-color,transform] hover:translate-x-1 hover:bg-accent hover:text-cloud focus-visible:bg-accent focus-visible:text-cloud dark:border-cloud/15 sm:grid-cols-[7.5rem_1fr]"
                href={item.href}
                onMouseEnter={() => showItemScene(item)}
                onFocus={() => showItemScene(item, 0)}
              >
                <span className="pl-2 font-medium sm:pl-3">{item.label}</span>
                <span className="pr-2 text-sm text-ink/60 transition-colors group-hover:text-cloud group-focus-visible:text-cloud dark:text-cloud/60 sm:pr-3">{item.description}</span>
              </a>
            ))}
          </nav>
        </div>
      </div>
    </section>
  );
}
