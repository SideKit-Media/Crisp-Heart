'use client';

import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

function cx(...parts: Array<string | undefined | false | null>): string {
  return parts.filter(Boolean).join(' ');
}

export interface FlowSectionProps {
  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
  id?: string;
  'aria-label'?: string;
}

export const FlowSection: React.FC<FlowSectionProps> = ({
  className,
  style = {},
  children,
  id,
  'aria-label': ariaLabel,
}) => (
  <section
    data-flow-section
    id={id}
    aria-label={ariaLabel}
    className={cx('relative min-h-screen w-full overflow-hidden scroll-mt-20', className)}
  >
    <div
      data-flow-inner
      className={cx(
        'flow-art-container relative flex min-h-screen w-full flex-col justify-between gap-6 overflow-hidden px-[4vw] pt-[clamp(2rem,8vw,4vw)] pb-[4vw]',
        'will-change-transform',
      )}
      style={{ transformOrigin: 'bottom left', ...style }}
    >
      {children}
    </div>
  </section>
);

export interface FlowArtProps {
  children: React.ReactNode;
  className?: string;
  'aria-label'?: string;
}

const childCount = (children: React.ReactNode) => React.Children.count(children);

const FlowArt: React.FC<FlowArtProps> = ({
  children,
  className,
  'aria-label': ariaLabel = 'Story scroll',
}) => {
  const containerRef = useRef<HTMLElement>(null);
  const [shouldAnimate, setShouldAnimate] = useState(false);

  useEffect(() => {
    const checkAnimations = () => {
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const isMobile = window.innerWidth < 1024 || window.matchMedia('(pointer: coarse)').matches;
      setShouldAnimate(!reduce && !isMobile);
    };

    checkAnimations();
    window.addEventListener('resize', checkAnimations);
    return () => window.removeEventListener('resize', checkAnimations);
  }, []);

  useGSAP(
    () => {
      if (!containerRef.current || !shouldAnimate) return;

      const sections = Array.from(
        containerRef.current.querySelectorAll<HTMLElement>('[data-flow-section]'),
      );
      if (sections.length === 0) return;

      const triggers: ScrollTrigger[] = [];

      sections.forEach((section, i) => {
        gsap.set(section, { zIndex: i + 1 });

        // The opaque panel lives in the inner container; the section frame is
        // made transparent so that while an incoming card tilts in, the gap
        // behind it reveals the PREVIOUS panel (the real stacked-card look)
        // instead of the section's own dark fill (which read as a black wedge).
        if (i > 0) gsap.set(section, { backgroundColor: 'transparent' });

        const inner = section.querySelector<HTMLElement>('.flow-art-container');
        if (!inner) return;

        const content = inner.querySelector<HTMLElement>('[data-flow-content]');

        if (i > 0) {
          // Card-from-corner entrance: the incoming panel starts as a smaller,
          // rounded, shadowed card tilted up from its bottom-left corner, then
          // swings flat and grows to full-bleed as it settles. Because the
          // section frame is transparent, the area the tilt exposes shows the
          // panel beneath — so it reads as one card sliding over another, with
          // no dark gap. It lands fully flat (scale 1, no tilt, square corners)
          // well before locking in, so each panel then sits perfectly still.
          gsap.set(inner, {
            transformOrigin: 'bottom left',
            scale: 0.9,
            rotationZ: 4,
            yPercent: 4,
            borderRadius: '26px',
            boxShadow: '0 -12px 70px rgba(0,0,0,0.55)',
          });

          const tween = gsap.to(inner, {
            scale: 1,
            rotationZ: 0,
            yPercent: 0,
            borderRadius: '0px',
            boxShadow: '0 0px 0px rgba(0,0,0,0)',
            ease: 'power1.out',
            scrollTrigger: {
              trigger: section,
              start: 'top bottom',
              end: 'top 28%',
              scrub: 1.3, // longer catch-up = softer, more deliberate motion
            },
          });
          if (tween.scrollTrigger) triggers.push(tween.scrollTrigger);

          // Content fades + drifts up as the panel arrives, then holds — so the
          // panel reads as its own composed scene, fully settled, one at a time.
          if (content) {
            const contentTween = gsap.fromTo(
              content,
              { y: 64, autoAlpha: 0 },
              {
                y: 0,
                autoAlpha: 1,
                ease: 'power2.out',
                scrollTrigger: {
                  trigger: section,
                  start: 'top 80%',
                  end: 'top 45%',
                  scrub: 1,
                },
              },
            );
            if (contentTween.scrollTrigger) triggers.push(contentTween.scrollTrigger);
          }
        }

        if (i < sections.length - 1) {
          triggers.push(
            ScrollTrigger.create({
              trigger: section,
              start: 'bottom bottom',
              end: 'bottom top',
              pin: true,
              pinSpacing: false,
              anticipatePin: 1,
            }),
          );
        }
      });

      ScrollTrigger.refresh();

      return () => {
        triggers.forEach((t) => t.kill());
      };
    },
    { scope: containerRef, dependencies: [childCount(children), shouldAnimate] },
  );

  return (
    <main
      ref={containerRef}
      aria-label={ariaLabel}
      className={cx('w-full overflow-x-hidden', className)}
    >
      {children}
    </main>
  );
};

export default FlowArt;
