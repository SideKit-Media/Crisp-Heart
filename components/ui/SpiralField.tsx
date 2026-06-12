'use client';

import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

interface Props {
  /** Number of dots in the phyllotaxis spiral. */
  points?: number;
  /** Base dot radius in px. */
  dotRadius?: number;
  /** Pulse cycle length in seconds. */
  duration?: number;
  className?: string;
}

/**
 * A Vogel / golden-angle phyllotaxis spiral of softly pulsing dots, tinted with
 * the Crisp Heart palette (green → amber → cream). Rendered as raw SVG so the
 * pulse runs on SMIL with zero per-frame JS. Decorative only — aria-hidden.
 */
export default function SpiralField({
  points = 640,
  dotRadius = 1.8,
  duration = 3.6,
  className,
}: Props) {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const SIZE = 560;
    const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5));
    const N = points;
    const DOT = dotRadius;
    const CENTER = SIZE / 2;
    const PADDING = 4;
    const MAX_R = CENTER - PADDING - DOT;

    const svgNS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(svgNS, 'svg');
    svg.setAttribute('width', String(SIZE));
    svg.setAttribute('height', String(SIZE));
    svg.setAttribute('viewBox', `0 0 ${SIZE} ${SIZE}`);

    // Brand gradient: deep green → amber → cream.
    const stops = ['#3D6B52', '#4A8060', '#E8943A', '#EDE5D8'];
    const defs = document.createElementNS(svgNS, 'defs');
    const grad = document.createElementNS(svgNS, 'linearGradient');
    grad.setAttribute('id', 'spiralGradient');
    grad.setAttribute('gradientUnits', 'userSpaceOnUse');
    grad.setAttribute('x1', '0');
    grad.setAttribute('y1', '0');
    grad.setAttribute('x2', String(SIZE));
    grad.setAttribute('y2', String(SIZE));
    stops.forEach((color, idx) => {
      const stop = document.createElementNS(svgNS, 'stop');
      stop.setAttribute('offset', `${(idx * 100) / (stops.length - 1)}%`);
      stop.setAttribute('stop-color', color);
      grad.appendChild(stop);
    });
    defs.appendChild(grad);
    svg.appendChild(defs);

    for (let i = 0; i < N; i++) {
      const idx = i + 0.5;
      const frac = idx / N;
      const r = Math.sqrt(frac) * MAX_R;
      const theta = idx * GOLDEN_ANGLE;
      const x = CENTER + r * Math.cos(theta);
      const y = CENTER + r * Math.sin(theta);

      const c = document.createElementNS(svgNS, 'circle');
      c.setAttribute('cx', x.toFixed(3));
      c.setAttribute('cy', y.toFixed(3));
      c.setAttribute('r', String(DOT));
      c.setAttribute('fill', 'url(#spiralGradient)');
      c.setAttribute('opacity', reduceMotion ? '0.55' : '0.6');

      if (!reduceMotion) {
        const begin = `${(frac * duration).toFixed(3)}s`;

        const animR = document.createElementNS(svgNS, 'animate');
        animR.setAttribute('attributeName', 'r');
        animR.setAttribute('values', `${DOT * 0.5};${DOT * 1.4};${DOT * 0.5}`);
        animR.setAttribute('dur', `${duration}s`);
        animR.setAttribute('begin', begin);
        animR.setAttribute('repeatCount', 'indefinite');
        animR.setAttribute('calcMode', 'spline');
        animR.setAttribute('keySplines', '0.4 0 0.6 1;0.4 0 0.6 1');
        animR.setAttribute('keyTimes', '0;0.5;1');
        c.appendChild(animR);

        const animO = document.createElementNS(svgNS, 'animate');
        animO.setAttribute('attributeName', 'opacity');
        animO.setAttribute('values', '0.2;0.85;0.2');
        animO.setAttribute('dur', `${duration}s`);
        animO.setAttribute('begin', begin);
        animO.setAttribute('repeatCount', 'indefinite');
        animO.setAttribute('calcMode', 'spline');
        animO.setAttribute('keySplines', '0.4 0 0.6 1;0.4 0 0.6 1');
        animO.setAttribute('keyTimes', '0;0.5;1');
        c.appendChild(animO);
      }

      svg.appendChild(c);
    }

    host.replaceChildren(svg);
    return () => host.replaceChildren();
  }, [points, dotRadius, duration, reduceMotion]);

  return <div ref={hostRef} className={className} aria-hidden />;
}
