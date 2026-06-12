'use client';

import * as React from 'react';
import Image from 'next/image';
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useMotionTemplate,
  useReducedMotion,
} from 'framer-motion';

import { cn } from '@/lib/utils';

export interface ParallaxTiltImageProps {
  src: string;
  alt: string;
  /** Outer frame styles — set the aspect ratio / sizing here. */
  className?: string;
  sizes?: string;
  priority?: boolean;
  /** Max tilt in degrees at the corners. Smaller = subtler. */
  maxTilt?: number;
  /** Anything rendered on top of the image (gradients, labels…). */
  children?: React.ReactNode;
}

/**
 * A premium hover-parallax image frame.
 *
 * Distilled from the ParallaxTiltCard pattern: the pointer position is tracked,
 * smoothed through a spring, then mapped to a 3D `rotateX`/`rotateY` tilt. The
 * image itself is over-scaled and shifted the opposite way for genuine parallax
 * depth, and a soft specular glare follows the cursor. Falls back to a still
 * image when the user prefers reduced motion.
 */
export function ParallaxTiltImage({
  src,
  alt,
  className,
  sizes = '(min-width: 1024px) 50vw, 100vw',
  priority,
  maxTilt = 9,
  children,
}: ParallaxTiltImageProps) {
  const reduce = useReducedMotion();

  // Raw pointer position, normalised to -0.5 … 0.5 across the frame.
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Spring-smoothed for that fluid, weighted follow.
  const xs = useSpring(x, { stiffness: 250, damping: 25, bounce: 0 });
  const ys = useSpring(y, { stiffness: 250, damping: 25, bounce: 0 });

  // Pointer → 3D tilt.
  const rotateX = useTransform(ys, [-0.5, 0.5], [`${maxTilt}deg`, `${-maxTilt}deg`]);
  const rotateY = useTransform(xs, [-0.5, 0.5], [`${-maxTilt}deg`, `${maxTilt}deg`]);

  // Pointer → counter-parallax on the over-scaled image (depth).
  const imgX = useTransform(xs, [-0.5, 0.5], ['3.5%', '-3.5%']);
  const imgY = useTransform(ys, [-0.5, 0.5], ['3.5%', '-3.5%']);

  // Pointer → specular glare position.
  const glareX = useTransform(xs, [-0.5, 0.5], ['0%', '100%']);
  const glareY = useTransform(ys, [-0.5, 0.5], ['0%', '100%']);
  const glare = useMotionTemplate`radial-gradient(60% 60% at ${glareX} ${glareY}, rgba(255,255,255,0.22), transparent 60%)`;

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  if (reduce) {
    return (
      <div
        className={cn(
          'relative overflow-hidden rounded-2xl ring-1 ring-white/10 shadow-2xl shadow-black/50',
          className,
        )}
      >
        <Image src={src} alt={alt} fill priority={priority} sizes={sizes} className="object-cover" />
        {children}
      </div>
    );
  }

  return (
    <motion.div
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ rotateX, rotateY, transformPerspective: 1100 }}
      whileHover={{ scale: 1.02 }}
      transition={{ type: 'spring', stiffness: 250, damping: 25 }}
      className={cn(
        'group relative overflow-hidden rounded-2xl ring-1 ring-white/10 shadow-2xl shadow-black/50 will-change-transform',
        className,
      )}
    >
      {/* Over-scaled image, shifted opposite the tilt for parallax depth. */}
      <motion.div style={{ x: imgX, y: imgY, scale: 1.14 }} className="absolute inset-0">
        <Image src={src} alt={alt} fill priority={priority} sizes={sizes} className="object-cover" />
      </motion.div>

      {/* Cursor-following specular glare (only while hovering). */}
      <motion.div
        aria-hidden
        style={{ background: glare }}
        className="pointer-events-none absolute inset-0 opacity-0 mix-blend-soft-light transition-opacity duration-300 group-hover:opacity-100"
      />

      {/* Crisp inner edge for that lit-card feel. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/10"
      />

      {children}
    </motion.div>
  );
}

export default ParallaxTiltImage;
