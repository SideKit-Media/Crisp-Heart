'use client';

import { useState, useEffect, useRef, HTMLAttributes } from 'react';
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

// A single property card shown in the 3D ring.
export interface GalleryItem {
  /** Property name, e.g. "The Aura". */
  name: string;
  /** Spec line, e.g. "1 BHK · 720 sq.ft". */
  spec: string;
  /** Headline price, e.g. "₹55L". */
  price: string;
  /** Public path to the property image. */
  image: string;
}

interface CircularGalleryProps extends HTMLAttributes<HTMLDivElement> {
  items: GalleryItem[];
  /** Depth the cards sit from the centre (desktop). Scales down on small screens. */
  radius?: number;
  /** Idle rotation speed in degrees per frame. */
  autoRotateSpeed?: number;
  /** Small label rendered above the 3D centre title. */
  centerEyebrow?: string;
  /** Lines of the big 3D title that sits at the heart of the ring. */
  centerTitle?: string[];
}

const FRONT_COLOR = 'rgba(232, 148, 58, 0.6)'; // ch-amber @ 60%
const IDLE_COLOR = '#2A3428'; // ch-border

// A deep stack of offset shadows building down-and-left builds a genuine extruded
// block beneath the white face (matching the 3D-text reference); the soft drop +
// amber glow seat it as a lit 3D object in the scene.
const TITLE_SHADOW = [
  '-1px 1px 0 #e9e4d9',
  '-2px 2px 0 #dcd6c9',
  '-3px 3px 0 #cfc8ba',
  '-4px 4px 0 #c1b9aa',
  '-5px 5px 0 #b3ab9b',
  '-6px 6px 0 #a59d8d',
  '-7px 7px 0 #978f7f',
  '-8px 8px 0 #8a8171',
  '-9px 9px 0 #7c7363',
  '-10px 10px 0 #6e6555',
  '-11px 11px 0 #605748',
  '-12px 12px 0 #524a3c',
  '-14px 14px 9px rgba(0,0,0,0.45)',
  '-24px 24px 38px rgba(0,0,0,0.55)',
  '0 0 70px rgba(232,148,58,0.18)',
].join(', ');

interface Dims {
  radius: number;
  cardW: number;
  cardH: number;
}

/**
 * One card in the ring. Carries the same pointer-parallax treatment the story
 * panels use — spring-smoothed 3D tilt, counter-parallax image shift, and a
 * cursor-following specular glare — layered on top of its place in the carousel.
 * Hovering reports up so the parent can pause the spin while you inspect it.
 */
function GalleryCard({
  item,
  angle,
  dims,
  registerRef,
  onHover,
}: {
  item: GalleryItem;
  angle: number;
  dims: Dims;
  registerRef: (el: HTMLDivElement | null) => void;
  onHover: (hovering: boolean) => void;
}) {
  const reduce = useReducedMotion();

  // Raw pointer position, normalised to -0.5 … 0.5 across the card.
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  // Spring-smoothed for that fluid, weighted follow.
  const xs = useSpring(x, { stiffness: 250, damping: 25, bounce: 0 });
  const ys = useSpring(y, { stiffness: 250, damping: 25, bounce: 0 });

  // Pointer → 3D tilt.
  const rotateX = useTransform(ys, [-0.5, 0.5], ['10deg', '-10deg']);
  const rotateY = useTransform(xs, [-0.5, 0.5], ['-10deg', '10deg']);
  // Pointer → counter-parallax on the over-scaled image (depth).
  const imgX = useTransform(xs, [-0.5, 0.5], ['4%', '-4%']);
  const imgY = useTransform(ys, [-0.5, 0.5], ['4%', '-4%']);
  // Pointer → specular glare position.
  const glareX = useTransform(xs, [-0.5, 0.5], ['0%', '100%']);
  const glareY = useTransform(ys, [-0.5, 0.5], ['0%', '100%']);
  const glare = useMotionTemplate`radial-gradient(60% 60% at ${glareX} ${glareY}, rgba(255,255,255,0.22), transparent 60%)`;

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };
  const handleEnter = () => onHover(true);
  const handleLeave = () => {
    x.set(0);
    y.set(0);
    onHover(false);
  };

  // Positioned slot in the ring. Transform here is static; the parent's rAF only
  // mutates this element's opacity (and its child's border colour).
  const slotStyle: React.CSSProperties = {
    width: dims.cardW,
    height: dims.cardH,
    left: '50%',
    top: '50%',
    marginLeft: -dims.cardW / 2,
    marginTop: -dims.cardH / 2,
    transform: `rotateY(${angle}deg) translateZ(${dims.radius}px)`,
    willChange: 'opacity',
  };

  const Overlay = (
    <>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ch-deep via-ch-deep/30 to-transparent" />
      <div className="pointer-events-none absolute bottom-0 left-0 w-full p-5">
        <span className="block font-body text-[10px] uppercase tracking-[0.16em] text-ch-green-lt mb-1.5">
          {item.spec}
        </span>
        <h3 className="font-display font-light italic text-ch-cream text-[24px] leading-tight">
          {item.name}
        </h3>
        <p className="font-display font-light text-ch-amber text-[19px] mt-0.5">{item.price}</p>
      </div>
    </>
  );

  // Reduced motion: a still card, no tilt or glare.
  if (reduce) {
    return (
      <div ref={registerRef} role="group" aria-label={item.name} className="absolute" style={slotStyle}>
        <div
          className="relative h-full w-full rounded-2xl overflow-hidden border bg-ch-surface shadow-2xl"
          style={{ borderColor: IDLE_COLOR }}
        >
          <Image
            src={item.image}
            alt={`${item.name} — solar home exterior`}
            fill
            draggable={false}
            sizes="(min-width: 1024px) 300px, (min-width: 640px) 250px, 190px"
            className="object-cover pointer-events-none"
          />
          {Overlay}
        </div>
      </div>
    );
  }

  return (
    <div ref={registerRef} role="group" aria-label={item.name} className="absolute" style={slotStyle}>
      <motion.div
        onMouseMove={handleMove}
        onMouseEnter={handleEnter}
        onMouseLeave={handleLeave}
        style={{ rotateX, rotateY, transformPerspective: 1100, borderColor: IDLE_COLOR }}
        className="group relative h-full w-full rounded-2xl overflow-hidden border bg-ch-surface shadow-2xl will-change-transform"
      >
        {/* Over-scaled image, shifted opposite the tilt for parallax depth. */}
        <motion.div style={{ x: imgX, y: imgY, scale: 1.14 }} className="absolute inset-0">
          <Image
            src={item.image}
            alt={`${item.name} — solar home exterior`}
            fill
            draggable={false}
            sizes="(min-width: 1024px) 300px, (min-width: 640px) 250px, 190px"
            className="object-cover pointer-events-none"
          />
        </motion.div>

        {/* Cursor-following specular glare (only while hovering). */}
        <motion.div
          aria-hidden
          style={{ background: glare }}
          className="pointer-events-none absolute inset-0 opacity-0 mix-blend-soft-light transition-opacity duration-300 group-hover:opacity-100"
        />

        {Overlay}
      </motion.div>
    </div>
  );
}

export function CircularGallery({
  items,
  className,
  radius = 620,
  autoRotateSpeed = 0.05,
  centerEyebrow,
  centerTitle,
  ...props
}: CircularGalleryProps) {
  // Responsive geometry — shrinks the ring and cards on narrow viewports.
  const [dims, setDims] = useState<Dims>({ radius, cardW: 300, cardH: 400 });

  const containerRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const centerRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const rotationRef = useRef(0);
  const velocityRef = useRef(0);
  const frontIndexRef = useRef(-1);
  const dragRef = useRef<{ active: boolean; lastX: number }>({ active: false, lastX: 0 });
  const pausedRef = useRef(false); // true while a card is hovered → hold the spin
  const frameRef = useRef<number | null>(null);

  const anglePerItem = 360 / items.length;

  // Measure viewport once on mount and on resize to pick a fitting ring size.
  useEffect(() => {
    const measure = () => {
      const w = window.innerWidth;
      if (w < 640) {
        setDims({ radius: Math.min(radius, w * 0.62), cardW: 190, cardH: 255 });
      } else if (w < 1024) {
        setDims({ radius: Math.min(radius, 460), cardW: 250, cardH: 335 });
      } else {
        setDims({ radius, cardW: 300, cardH: 400 });
      }
    };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [radius]);

  // Scroll feeds spin velocity — but only while the whole gallery sits inside the
  // viewport. When you're scrolling toward or away from it, it just keeps
  // auto-rotating; once you're fully parked on the section, your scroll drives it.
  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const delta = window.scrollY - lastY;
      lastY = window.scrollY; // always advance so deltas never pile up

      const rect = containerRef.current?.getBoundingClientRect();
      const fullyInView = rect && rect.top >= 0 && rect.bottom <= window.innerHeight;
      if (!fullyInView) return;

      // Gentler than before so user scroll nudges the ring rather than flinging it.
      velocityRef.current += delta * 0.018;
      velocityRef.current = Math.max(-3.5, Math.min(3.5, velocityRef.current));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Single rAF loop. Mutates the DOM directly (transform + opacity) so React never
  // re-renders during animation — that's what keeps it buttery at 60fps.
  // Honours prefers-reduced-motion by dropping the idle drift (drag still works).
  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const drift = reduceMotion ? 0 : autoRotateSpeed;

    const tick = () => {
      // Drag always sets rotation directly; otherwise drift + glide, unless a card
      // is hovered (then we hold so it can be inspected).
      if (!dragRef.current.active && !pausedRef.current) {
        rotationRef.current += drift + velocityRef.current;
        // Gentle decay → long, smooth glide rather than an abrupt stop.
        velocityRef.current *= 0.94;
        if (Math.abs(velocityRef.current) < 0.001) velocityRef.current = 0;
      }

      const rot = rotationRef.current;
      const ring = ringRef.current;
      if (ring) ring.style.transform = `rotateY(${rot}deg)`;

      // Centre title lives in the ring's 3D space (so cards pass in front of and
      // behind it) but counter-rotates to stay square to the viewer.
      const center = centerRef.current;
      if (center) center.style.transform = `translate(-50%, -50%) rotateY(${-rot}deg)`;

      // Per-card depth cues + track which card faces the viewer.
      let frontIndex = 0;
      let frontNorm = Infinity;
      const mod = ((rot % 360) + 360) % 360;
      const w = typeof window !== 'undefined' ? window.innerWidth : 1024;
      const minScale = w < 640 ? 0.35 : (w < 1024 ? 0.55 : 0.75);

      for (let i = 0; i < items.length; i++) {
        const el = cardRefs.current[i];
        if (!el) continue;
        const rel = (i * anglePerItem + mod) % 360;
        const norm = rel > 180 ? 360 - rel : rel;
        el.style.opacity = String(Math.max(0.18, 1 - norm / 180));

        // Dynamic scale to avoid overlaps and add premium 3D depth
        const scale = 1 - (norm / 180) * (1 - minScale);
        el.style.transform = `rotateY(${i * anglePerItem}deg) translateZ(${dims.radius}px) scale(${scale})`;

        if (norm < frontNorm) {
          frontNorm = norm;
          frontIndex = i;
        }
      }

      // Only touch border colour when the front card actually changes.
      if (frontIndex !== frontIndexRef.current) {
        const prev = cardRefs.current[frontIndexRef.current]?.firstElementChild as HTMLElement | undefined;
        const next = cardRefs.current[frontIndex]?.firstElementChild as HTMLElement | undefined;
        if (prev) prev.style.borderColor = IDLE_COLOR;
        if (next) next.style.borderColor = FRONT_COLOR;
        frontIndexRef.current = frontIndex;
      }

      frameRef.current = requestAnimationFrame(tick);
    };

    frameRef.current = requestAnimationFrame(tick);
    return () => {
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
    };
  }, [autoRotateSpeed, anglePerItem, items.length, dims.radius]);

  // Pointer drag to spin the ring directly.
  const onPointerDown = (e: React.PointerEvent) => {
    dragRef.current = { active: true, lastX: e.clientX };
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };
  const onPointerMove = (e: React.PointerEvent) => {
    if (!dragRef.current.active) return;
    const dx = e.clientX - dragRef.current.lastX;
    dragRef.current.lastX = e.clientX;
    rotationRef.current += dx * 0.3;
    velocityRef.current = dx * 0.3; // hand off momentum on release
  };
  const endDrag = (e: React.PointerEvent) => {
    dragRef.current.active = false;
    try {
      (e.currentTarget as HTMLElement).releasePointerCapture(e.pointerId);
    } catch {}
  };

  return (
    <div
      ref={containerRef}
      role="region"
      aria-label="Property gallery"
      className={cn(
        'relative w-full h-full flex items-center justify-center cursor-grab active:cursor-grabbing touch-pan-y select-none',
        className,
      )}
      style={{ perspective: '2200px' }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endDrag}
      onPointerLeave={endDrag}
      onPointerCancel={endDrag}
      {...props}
    >
      <div
        ref={ringRef}
        className="relative w-full h-full"
        style={{ transformStyle: 'preserve-3d', willChange: 'transform' }}
      >
        {items.map((item, i) => (
          <GalleryCard
            key={item.image}
            item={item}
            angle={i * anglePerItem}
            dims={dims}
            registerRef={(el) => {
              cardRefs.current[i] = el;
            }}
            onHover={(hovering) => {
              pausedRef.current = hovering;
            }}
          />
        ))}

        {(centerEyebrow || centerTitle) && (
          <div
            ref={centerRef}
            className="absolute left-1/2 top-1/2 z-0 w-max select-none text-center pointer-events-none"
            style={{ transform: 'translate(-50%, -50%)', willChange: 'transform' }}
          >
            {centerEyebrow && (
              <p className="mb-5 font-body text-[12px] sm:text-[14px] font-semibold uppercase tracking-[0.45em] text-ch-green-lt drop-shadow-[0_2px_6px_rgba(0,0,0,0.6)]">
                {centerEyebrow}
              </p>
            )}
            {centerTitle && (
              <h2
                className="uppercase leading-[0.98] text-white"
                style={{ fontFamily: 'var(--font-anton), sans-serif' }}
              >
                {centerTitle.map((line) => (
                  <span
                    key={line}
                    className="block whitespace-nowrap"
                    style={{
                      fontSize: 'clamp(66px, 15vw, 256px)',
                      letterSpacing: '-0.005em',
                      textShadow: TITLE_SHADOW,
                    }}
                  >
                    {line}
                  </span>
                ))}
              </h2>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
