import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react';
import { useRef } from 'react';

type ParallaxPortraitProps = {
  src: string;
  alt: string;
  className?: string;
  imageClassName?: string;
  priority?: boolean;
};

export default function ParallaxPortrait({
  src,
  alt,
  className = '',
  imageClassName = '',
  priority = false,
}: ParallaxPortraitProps) {
  const target = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target,
    offset: ['start end', 'end start'],
  });
  const rawY = useTransform(scrollYProgress, [0, 1], [-34, 34]);
  const smoothY = useSpring(rawY, { stiffness: 120, damping: 28, mass: 0.35 });

  return (
    <figure ref={target} className={`relative overflow-hidden ${className}`}>
      <motion.img
        src={src}
        alt={alt}
        className={`h-full w-full object-cover ${imageClassName}`}
        decoding="async"
        fetchPriority={priority ? 'high' : 'auto'}
        style={{ y: reduceMotion ? 0 : smoothY, scale: 1.08 }}
      />
    </figure>
  );
}
