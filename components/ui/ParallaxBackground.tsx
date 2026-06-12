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

export interface ParallaxBackgroundProps {
  src: string;
  alt: string;
  /** CSS background painted over the image for legibility. */
  overlay?: string;
  priority?: boolean;
  sizes?: string;
  /** Max tilt in degrees at the corners. Kept small for a full-bleed layer. */
  maxTilt?: number;
  /** Anything rendered on top of the image inside this layer. */
  children?: React.ReactNode;
}

/**
 * The full-bleed sibling of {@link ParallaxTiltImage}.
 *
 * Panels 1 and 5 use an edge-to-edge background with text composited on top, so
 * the tilt can't live on the image element (it sits *behind* the z-10 content
 * and would never see the pointer there). Instead the pointer is tracked across
 * the whole panel via a window listener and mapped through the exact same spring
 * → rotateX/rotateY tilt, counter-parallax image shift, and cursor glare. The
 * image is over-scaled a touch more than the card variant so the tilt never
 * exposes an edge, and the whole layer stays `pointer-events-none` so it doesn't
 * intercept clicks on the overlaid links/buttons. Falls back to a still image
 * under reduced motion.
 */
export function ParallaxBackground({
  src,
  alt,
  overlay,
  priority,
  sizes = '100vw',
  maxTilt = 4,
  children,
}: ParallaxBackgroundProps) {
  const reduce = useReducedMotion();
  const ref = React.useRef<HTMLDivElement>(null);

  // Raw pointer position, normalised to -0.5 … 0.5 across the panel.
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Spring-smoothed for that fluid, weighted follow.
  const xs = useSpring(x, { stiffness: 250, damping: 25, bounce: 0 });
  const ys = useSpring(y, { stiffness: 250, damping: 25, bounce: 0 });

  // Pointer → 3D tilt.
  const rotateX = useTransform(ys, [-0.5, 0.5], [`${maxTilt}deg`, `${-maxTilt}deg`]);
  const rotateY = useTransform(xs, [-0.5, 0.5], [`${-maxTilt}deg`, `${maxTilt}deg`]);

  // Pointer → counter-parallax on the over-scaled image (depth).
  const imgX = useTransform(xs, [-0.5, 0.5], ['2.5%', '-2.5%']);
  const imgY = useTransform(ys, [-0.5, 0.5], ['2.5%', '-2.5%']);

  // Pointer → specular glare position.
  const glareX = useTransform(xs, [-0.5, 0.5], ['0%', '100%']);
  const glareY = useTransform(ys, [-0.5, 0.5], ['0%', '100%']);
  const glare = useMotionTemplate`radial-gradient(50% 50% at ${glareX} ${glareY}, rgba(255,255,255,0.10), transparent 60%)`;

  React.useEffect(() => {
    if (reduce) return;
    const onMove = (e: MouseEvent) => {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const insideX = e.clientX >= rect.left && e.clientX <= rect.right;
      const insideY = e.clientY >= rect.top && e.clientY <= rect.bottom;
      if (!insideX || !insideY) {
        // Pointer left this panel — ease back to rest.
        x.set(0);
        y.set(0);
        return;
      }
      x.set((e.clientX - rect.left) / rect.width - 0.5);
      y.set((e.clientY - rect.top) / rect.height - 0.5);
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, [reduce, x, y]);

  if (reduce) {
    return (
      <div ref={ref} className="absolute inset-0">
        <Image src={src} alt={alt} fill priority={priority} sizes={sizes} className="object-cover" />
        {overlay && (
          <div className="pointer-events-none absolute inset-0" style={{ background: overlay }} />
        )}
        {children}
      </div>
    );
  }

  return (
    <div ref={ref} className="pointer-events-none absolute inset-0 overflow-hidden">
      <motion.div
        style={{ rotateX, rotateY, transformPerspective: 1400 }}
        className="absolute inset-0 will-change-transform"
      >
        {/* Over-scaled image, shifted opposite the tilt for parallax depth.
            The generous over-scale keeps the tilted edges covered. */}
        <motion.div style={{ x: imgX, y: imgY, scale: 1.2 }} className="absolute inset-0">
          <Image
            src={src}
            alt={alt}
            fill
            priority={priority}
            sizes={sizes}
            className="object-cover"
          />
        </motion.div>

        {/* Cursor-following specular glare. */}
        <motion.div
          aria-hidden
          style={{ background: glare }}
          className="absolute inset-0 mix-blend-soft-light"
        />
      </motion.div>

      {overlay && (
        <div className="pointer-events-none absolute inset-0" style={{ background: overlay }} />
      )}
      {children}
    </div>
  );
}

export default ParallaxBackground;
