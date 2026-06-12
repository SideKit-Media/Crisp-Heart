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

export interface ExpandingCardItem {
  id: string | number;
  title: string;
  description: string;
  imgSrc: string;
  alt?: string;
  icon: React.ReactNode;
}

interface ExpandingCardsProps extends React.HTMLAttributes<HTMLUListElement> {
  items: ExpandingCardItem[];
  defaultActiveIndex?: number;
  /** Max parallax tilt (deg) of the active card. */
  maxTilt?: number;
}

/* A single card: handles its own spring-based parallax tilt + glare. */
function Card({
  item,
  active,
  onActivate,
  maxTilt = 8,
}: {
  item: ExpandingCardItem;
  active: boolean;
  onActivate: () => void;
  maxTilt?: number;
}) {
  const reduce = useReducedMotion();

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const xs = useSpring(x, { stiffness: 250, damping: 25, bounce: 0 });
  const ys = useSpring(y, { stiffness: 250, damping: 25, bounce: 0 });

  const rotateX = useTransform(ys, [-0.5, 0.5], [`${maxTilt}deg`, `${-maxTilt}deg`]);
  const rotateY = useTransform(xs, [-0.5, 0.5], [`${-maxTilt}deg`, `${maxTilt}deg`]);
  const imgX = useTransform(xs, [-0.5, 0.5], ['3%', '-3%']);
  const imgY = useTransform(ys, [-0.5, 0.5], ['3%', '-3%']);
  const glareX = useTransform(xs, [-0.5, 0.5], ['0%', '100%']);
  const glareY = useTransform(ys, [-0.5, 0.5], ['0%', '100%']);
  const glare = useMotionTemplate`radial-gradient(55% 55% at ${glareX} ${glareY}, rgba(255,255,255,0.18), transparent 60%)`;

  // Only tilt the expanded card — a sliver-thin collapsed card shouldn't lean.
  const handleMove = (e: React.MouseEvent<HTMLLIElement>) => {
    if (!active) return;
    const rect = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <li
      className={cn(
        'group relative min-h-0 min-w-0 cursor-pointer overflow-hidden rounded-2xl outline-none md:min-w-[64px]',
        'border border-ch-border/60 bg-ch-deep shadow-xl shadow-black/30 ring-1 ring-white/5',
        'transition-[box-shadow] duration-500 focus-visible:ring-2 focus-visible:ring-ch-green-lt',
        'data-[active=true]:shadow-2xl data-[active=true]:shadow-black/50',
      )}
      onMouseEnter={onActivate}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      onFocus={onActivate}
      onClick={onActivate}
      tabIndex={0}
      data-active={active}
    >
      {/* Parallax tilt layer */}
      <motion.div
        style={reduce ? undefined : { rotateX, rotateY, transformPerspective: 1000 }}
        className="absolute inset-0"
      >
        {/* Over-scaled image, shifted opposite the tilt for depth. Greyscaled
            until the card is active, then it blooms into full colour. */}
        <motion.div
          style={reduce ? { inset: '-6%' } : { x: imgX, y: imgY, inset: '-6%' }}
          className="absolute"
        >
          <Image
            src={item.imgSrc}
            alt={item.alt ?? item.title}
            fill
            quality={95}
            sizes="(min-width: 1024px) 55vw, 95vw"
            className="object-cover grayscale brightness-110 transition-[filter] duration-500 ease-out group-data-[active=true]:grayscale-0 group-data-[active=true]:brightness-[1.18]"
          />
        </motion.div>

        {/* Cursor-following specular glare (active card only). */}
        {!reduce && (
          <motion.div
            aria-hidden
            style={{ background: glare }}
            className="pointer-events-none absolute inset-0 opacity-0 mix-blend-soft-light transition-opacity duration-300 group-data-[active=true]:opacity-100"
          />
        )}
      </motion.div>

      {/* Brand legibility wash. */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ch-deep/80 via-ch-deep/25 to-transparent" />

      {/* Vertical label shown while collapsed (desktop). */}
      <span className="pointer-events-none absolute bottom-5 left-5 hidden origin-bottom-left -rotate-90 whitespace-nowrap font-body text-[11px] uppercase tracking-[0.24em] text-ch-cream/75 transition-opacity duration-300 group-data-[active=true]:opacity-0 md:block">
        {item.title}
      </span>

      {/* Revealed content when active. */}
      <article className="pointer-events-none absolute inset-0 flex flex-col justify-end gap-2.5 p-5">
        <div className="text-ch-amber opacity-0 transition-all delay-75 duration-300 group-data-[active=true]:opacity-100">
          {item.icon}
        </div>
        <h3 className="translate-y-1 font-display text-2xl italic leading-tight text-ch-cream opacity-0 transition-all delay-150 duration-300 group-data-[active=true]:translate-y-0 group-data-[active=true]:opacity-100">
          {item.title}
        </h3>
        <p className="max-w-xs translate-y-1 font-body text-[13px] leading-relaxed text-ch-muted opacity-0 transition-all delay-200 duration-300 group-data-[active=true]:translate-y-0 group-data-[active=true]:opacity-100">
          {item.description}
        </p>
      </article>
    </li>
  );
}

/**
 * A hover-accordion gallery: the active card expands to `5fr` while the rest
 * collapse to `1fr` (columns on desktop, rows on mobile). Each card keeps a
 * spring-smoothed parallax tilt + glare on its image.
 */
export function ExpandingCards({
  items,
  defaultActiveIndex = 0,
  className,
  maxTilt,
  ...props
}: ExpandingCardsProps) {
  const [activeIndex, setActiveIndex] = React.useState<number | null>(defaultActiveIndex);
  const [isDesktop, setIsDesktop] = React.useState(false);

  React.useEffect(() => {
    const handleResize = () => setIsDesktop(window.innerWidth >= 768);
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const gridStyle = React.useMemo(() => {
    if (activeIndex === null) return {};
    const tracks = items.map((_, i) => (i === activeIndex ? '5fr' : '1fr')).join(' ');
    return isDesktop ? { gridTemplateColumns: tracks } : { gridTemplateRows: tracks };
  }, [activeIndex, items, isDesktop]);

  return (
    <ul
      className={cn(
        'grid h-[560px] w-full gap-2.5 md:h-[460px]',
        'transition-[grid-template-columns,grid-template-rows] duration-500 ease-out',
        className,
      )}
      style={{
        ...gridStyle,
        ...(isDesktop ? { gridTemplateRows: '1fr' } : { gridTemplateColumns: '1fr' }),
      }}
      {...props}
    >
      {items.map((item, index) => (
        <Card
          key={item.id}
          item={item}
          active={activeIndex === index}
          onActivate={() => setActiveIndex(index)}
          maxTilt={maxTilt}
        />
      ))}
    </ul>
  );
}

export default ExpandingCards;
