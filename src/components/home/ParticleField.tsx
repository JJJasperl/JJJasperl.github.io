import { useEffect, useRef } from 'react';

type Particle = {
  x: number;
  y: number;
  radius: number;
  alpha: number;
  driftX: number;
  driftY: number;
};

function makeParticle(width: number, height: number): Particle {
  return {
    x: Math.random() * width,
    y: Math.random() * height,
    radius: 0.65 + Math.random() * 0.9,
    alpha: 0.14 + Math.random() * 0.16,
    driftX: 0.025 + Math.random() * 0.09,
    driftY: -0.02 - Math.random() * 0.065,
  };
}

export default function ParticleField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');
    if (!canvas || !context) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const finePointer = window.matchMedia('(pointer: fine)');
    const pointer = { x: 0, y: 0, active: false };
    let width = 0;
    let height = 0;
    let dpr = 1;
    let particles: Particle[] = [];
    let frameId: number | null = null;
    let pageVisible = !document.hidden;

    const particleCount = () => {
      if (width < 640) return 46;
      if (width < 1024) return 86;
      return 132;
    };

    const readColor = () => {
      const value = getComputedStyle(document.documentElement)
        .getPropertyValue('--particle-rgb')
        .trim();
      return value || '76 84 77';
    };

    const draw = () => {
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      context.clearRect(0, 0, width, height);
      const color = readColor();

      for (const particle of particles) {
        context.beginPath();
        context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
        context.fillStyle = `rgb(${color} / ${particle.alpha})`;
        context.fill();
      }
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      particles = Array.from({ length: particleCount() }, () => makeParticle(width, height));
      draw();
    };

    const animate = (time = 0) => {
      for (const particle of particles) {
        particle.x += particle.driftX + Math.sin(time * 0.00035 + particle.y * 0.006) * 0.018;
        particle.y += particle.driftY;

        if (pointer.active) {
          const dx = particle.x - pointer.x;
          const dy = particle.y - pointer.y;
          const distanceSquared = dx * dx + dy * dy;
          if (distanceSquared > 0 && distanceSquared < 18_000) {
            const influence = (18_000 - distanceSquared) / 18_000;
            const distance = Math.sqrt(distanceSquared);
            particle.x += (dx / distance) * influence * 0.16;
            particle.y += (dy / distance) * influence * 0.16;
          }
        }

        if (particle.x < -4) particle.x = width + 4;
        if (particle.x > width + 4) particle.x = -4;
        if (particle.y < -4) particle.y = height + 4;
      }

      draw();
      frameId = window.requestAnimationFrame(animate);
    };

    const stop = () => {
      if (frameId !== null) {
        window.cancelAnimationFrame(frameId);
        frameId = null;
      }
    };

    const start = () => {
      stop();
      if (!reducedMotion.matches && pageVisible) {
        frameId = window.requestAnimationFrame(animate);
      } else {
        draw();
      }
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (!finePointer.matches || reducedMotion.matches) return;
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      pointer.active = true;
    };

    const handlePointerLeave = () => {
      pointer.active = false;
    };

    const handleVisibility = () => {
      pageVisible = !document.hidden;
      start();
    };

    const handleMotionPreference = () => start();
    const handleResize = () => {
      resize();
      start();
    };

    const themeObserver = new MutationObserver(() => draw());
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    });

    resize();
    start();
    window.addEventListener('resize', handleResize, { passive: true });
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', handlePointerLeave);
    document.addEventListener('visibilitychange', handleVisibility);
    reducedMotion.addEventListener('change', handleMotionPreference);

    return () => {
      stop();
      themeObserver.disconnect();
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('pointermove', handlePointerMove);
      document.documentElement.removeEventListener('pointerleave', handlePointerLeave);
      document.removeEventListener('visibilitychange', handleVisibility);
      reducedMotion.removeEventListener('change', handleMotionPreference);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-0 h-dvh w-full"
      aria-hidden="true"
    />
  );
}
