import { animate, motion, useMotionTemplate, useMotionValue, useReducedMotion, useTransform } from 'motion/react';
import { useEffect, useRef, type KeyboardEvent } from 'react';

const title = 'Lumen-Inspired Global Illumination';
const summary = 'Real-time global illumination through signed distance fields, surface caches, and limited-bounce tracing.';
const facts = ['Signed distance fields', 'Surface cache', 'Two-bounce tracing'];

function CoverCopy() {
  return (
    <div className="bg-surface px-5 py-5 text-ink dark:bg-[#20231f] dark:text-cloud sm:px-6">
      <h3 className="text-2xl font-semibold tracking-[-0.03em]">{title}</h3>
      <p className="mt-2 max-w-2xl text-sm leading-6 text-ink/65 dark:text-cloud/65">{summary}</p>
      <ul className="mt-5 grid gap-2 border-t border-ink/10 pt-4 font-display text-[10px] uppercase tracking-[0.12em] text-ink/55 dark:border-cloud/10 dark:text-cloud/55 sm:grid-cols-3">
        {facts.map((fact) => <li key={fact}>{fact}</li>)}
      </ul>
    </div>
  );
}

function EvidencePoster() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <article aria-labelledby="lumen-direction-a">
      <header className="mb-5 grid grid-cols-[2rem_minmax(0,1fr)] gap-4 border-t border-ink/20 pt-4 dark:border-cloud/20">
        <span className="font-display text-sm text-accent" aria-hidden="true">A</span>
        <div>
          <h2 id="lumen-direction-a" className="text-2xl font-semibold tracking-[-0.03em]">Evidence composition</h2>
          <p className="mt-2 max-w-xl leading-7 text-ink/65 dark:text-cloud/65">The renderer leads. Debug views become supporting evidence instead of decoration.</p>
        </div>
      </header>

      <div className="group overflow-hidden rounded-3xl border border-ink/10 bg-night dark:border-cloud/10">
        <div className="grid h-[32rem] grid-rows-[1.35fr_0.65fr] overflow-hidden md:h-[34rem] md:grid-cols-[1.55fr_0.62fr] md:grid-rows-1">
          <figure className="relative min-h-0 overflow-hidden bg-night">
            <img
              src={prefersReducedMotion ? '/images/projects/lumen/renderer-still.webp' : '/images/projects/lumen/renderer-loop.webp'}
              alt="Animated renderer output showing indirect red and blue light around rabbit models inside a Cornell box"
              className="h-full w-full object-cover transition-transform duration-500 ease-out motion-reduce:transition-none md:group-hover:scale-[1.018]"
              loading="eager"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-night/45 via-transparent to-transparent" aria-hidden="true" />
          </figure>

          <div className="grid min-h-0 grid-cols-2 border-t border-cloud/15 md:grid-cols-1 md:grid-rows-2 md:border-l md:border-t-0">
            <figure className="min-h-0 overflow-hidden bg-[#6d6d6a] p-3">
              <img
                src="/images/projects/lumen/surface-cards.png"
                alt="Red wireframe surface cards distributed around a rabbit model"
                className="h-full w-full object-contain transition-transform duration-500 ease-out motion-reduce:transition-none group-hover:scale-[1.025]"
                loading="eager"
              />
            </figure>
            <figure className="min-h-0 overflow-hidden border-l border-cloud/15 bg-night p-3 md:border-l-0 md:border-t">
              <img
                src="/images/projects/lumen/sdf-revision.png"
                alt="Grayscale signed distance field visualization of a rabbit inside a Cornell box"
                className="h-full w-full object-contain opacity-90 transition-transform duration-500 ease-out motion-reduce:transition-none group-hover:scale-[1.025]"
                loading="eager"
              />
            </figure>
          </div>
        </div>
        <CoverCopy />
      </div>
    </article>
  );
}

function SignalField() {
  const fieldRef = useRef<HTMLDivElement>(null);
  const activeRef = useRef(false);
  const x = useMotionValue(280);
  const y = useMotionValue(300);
  const radius = useMotionValue(116);
  const reveal = useMotionTemplate`circle(${radius}px at ${x}px ${y}px)`;
  const ringScale = useTransform(radius, [116, 184], [0.63, 1]);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const field = fieldRef.current;
    if (!field) return;

    const center = () => {
      if (activeRef.current) return;
      x.set(field.clientWidth * 0.46);
      y.set(field.clientHeight * 0.62);
    };

    center();
    const observer = new ResizeObserver(center);
    observer.observe(field);
    return () => observer.disconnect();
  }, [x, y]);

  const moveReveal = (clientX: number, clientY: number) => {
    const field = fieldRef.current;
    if (!field) return;
    const rect = field.getBoundingClientRect();
    x.set(clientX - rect.left);
    y.set(clientY - rect.top);
  };

  const openReveal = () => {
    activeRef.current = true;
    animate(radius, 184, { duration: prefersReducedMotion ? 0 : 0.32, ease: [0.22, 1, 0.36, 1] });
  };

  const resetReveal = () => {
    activeRef.current = false;
    const field = fieldRef.current;
    if (field) {
      animate(x, field.clientWidth * 0.46, { duration: prefersReducedMotion ? 0 : 0.38, ease: [0.22, 1, 0.36, 1] });
      animate(y, field.clientHeight * 0.62, { duration: prefersReducedMotion ? 0 : 0.38, ease: [0.22, 1, 0.36, 1] });
    }
    animate(radius, 116, { duration: prefersReducedMotion ? 0 : 0.3, ease: [0.22, 1, 0.36, 1] });
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const field = fieldRef.current;
    if (!field) return;

    const step = event.shiftKey ? 72 : 32;
    const directions: Record<string, [number, number]> = {
      ArrowLeft: [-step, 0],
      ArrowRight: [step, 0],
      ArrowUp: [0, -step],
      ArrowDown: [0, step],
    };
    const direction = directions[event.key];

    if (direction) {
      event.preventDefault();
      activeRef.current = true;
      x.set(Math.min(field.clientWidth, Math.max(0, x.get() + direction[0])));
      y.set(Math.min(field.clientHeight, Math.max(0, y.get() + direction[1])));
      animate(radius, 184, { duration: prefersReducedMotion ? 0 : 0.22, ease: [0.22, 1, 0.36, 1] });
      return;
    }

    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      activeRef.current = true;
      animate(radius, radius.get() > 140 ? 116 : 184, {
        duration: prefersReducedMotion ? 0 : 0.22,
        ease: [0.22, 1, 0.36, 1],
      });
    }
  };

  return (
    <article aria-labelledby="lumen-direction-b">
      <header className="mb-5 grid grid-cols-[2rem_minmax(0,1fr)] gap-4 border-t border-ink/20 pt-4 dark:border-cloud/20">
        <span className="font-display text-sm text-accent" aria-hidden="true">B</span>
        <div>
          <h2 id="lumen-direction-b" className="text-2xl font-semibold tracking-[-0.03em]">Representation to result</h2>
          <p id="lumen-field-instruction" className="mt-2 max-w-xl leading-7 text-ink/65 dark:text-cloud/65">Move across the field to reveal the rendered light beneath the debug representation. Use the arrow keys when the field is focused.</p>
          <p id="lumen-field-description" className="sr-only">The foreground combines a signed distance field and red wireframe surface cards. The revealed result shows indirect red and blue light around rabbit models inside a Cornell box.</p>
        </div>
      </header>

      <div className="overflow-hidden rounded-3xl border border-ink/10 bg-night dark:border-cloud/10">
        <div
          ref={fieldRef}
          role="group"
          tabIndex={0}
          aria-label="Interactive Lumen cover showing a technical representation over the rendered result"
          aria-describedby="lumen-field-instruction lumen-field-description"
          className="relative h-[32rem] overflow-hidden bg-night outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent md:h-[34rem]"
          style={{
            backgroundImage: 'linear-gradient(rgba(244,238,227,0.055) 1px, transparent 1px), linear-gradient(90deg, rgba(244,238,227,0.055) 1px, transparent 1px)',
            backgroundSize: '42px 42px',
          }}
          onPointerEnter={openReveal}
          onPointerMove={(event) => moveReveal(event.clientX, event.clientY)}
          onPointerLeave={resetReveal}
          onFocus={openReveal}
          onBlur={resetReveal}
          onKeyDown={handleKeyDown}
        >
          <img
            src="/images/projects/lumen/sdf-revision.png"
            alt="Grayscale signed distance field visualization of a rabbit inside a Cornell box"
            className="pointer-events-none absolute inset-0 h-full w-full scale-125 object-contain opacity-30 mix-blend-screen"
          />
          <img
            src="/images/projects/lumen/surface-cards.png"
            alt="Red wireframe surface cards distributed around a rabbit model"
            className="pointer-events-none absolute inset-0 h-full w-full object-contain opacity-60 mix-blend-screen"
          />

          <motion.img
            src={prefersReducedMotion ? '/images/projects/lumen/renderer-still.webp' : '/images/projects/lumen/renderer-loop.webp'}
            alt="Rendered result showing indirect red and blue light around rabbit models inside a Cornell box"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover"
            style={{ clipPath: reveal }}
            loading="eager"
          />

          <motion.div
            className="pointer-events-none absolute left-0 top-0 h-7 w-7 rounded-full border border-accent bg-accent/15"
            style={{ x, y, marginLeft: '-0.875rem', marginTop: '-0.875rem' }}
            aria-hidden="true"
          />
          <motion.div
            className="pointer-events-none absolute left-0 top-0 h-[23rem] w-[23rem] rounded-full border border-cloud/25"
            style={{ x, y, marginLeft: '-11.5rem', marginTop: '-11.5rem', scale: ringScale }}
            aria-hidden="true"
          />
        </div>
        <CoverCopy />
      </div>
    </article>
  );
}

export default function LumenCoverStudy() {
  return (
    <div className="grid gap-16 xl:grid-cols-2 xl:gap-7">
      <EvidencePoster />
      <SignalField />
    </div>
  );
}
