'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const stats = [
  { display: '47', label: 'Homes\ndelivered', delay: 0 },
  { display: '100%', label: 'Solar\npowered', delay: 0.18 },
  { display: '₹0', label: 'Average monthly\nbill', delay: 0.36 },
];

export default function StatsSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section
      ref={ref}
      className="bg-ch-deep border-y border-ch-border py-20 lg:py-32"
    >
      <div className="max-w-[1400px] mx-auto px-6 lg:px-14">
        {stats.map((s, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -48 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.85, delay: s.delay, ease: [0.25, 0.1, 0, 1] }}
            className="flex items-baseline justify-between border-b border-ch-border py-10 lg:py-14 last:border-b-0"
          >
            <span
              className="font-display font-light text-ch-cream"
              style={{
                fontSize: 'clamp(64px, 10vw, 140px)',
                letterSpacing: '-0.025em',
                lineHeight: 1,
              }}
            >
              {s.display}
            </span>
            <span
              className="font-body text-ch-faint text-[11px] uppercase tracking-[0.15em] text-right leading-[1.8]"
              style={{ whiteSpace: 'pre-line' }}
            >
              {s.label}
            </span>
          </motion.div>
        ))}

      </div>
    </section>
  );
}
