'use client';

import Image from 'next/image';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import AnimatedSection from '@/components/ui/AnimatedSection';

const bullets = [
  'Average ₹0 monthly electricity bill',
  'Battery backup for nights and cloudy days',
  'Grid export — earn money from excess power',
  'Solar monitoring app included',
  '10-year full infrastructure warranty',
];

export default function SolarLivingSection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ['8%', '-8%']);

  return (
    <section ref={ref} className="bg-ch-bg overflow-hidden py-20 lg:py-32">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-14">
        <div className="grid lg:grid-cols-2 gap-14 lg:gap-24 items-center">
          <AnimatedSection>
            <h2
              className="font-display text-ch-cream leading-[0.92] mb-10"
              style={{ fontSize: 'clamp(52px, 7.5vw, 100px)' }}
            >
              <span className="block" style={{ fontWeight: 300, fontStyle: 'italic' }}>
                SOLAR-
              </span>
              <span className="block" style={{ fontWeight: 500, fontStyle: 'italic' }}>
                POWERED
              </span>
              <span className="block" style={{ fontWeight: 300, fontStyle: 'italic' }}>
                LIVING
              </span>
            </h2>
            <p className="font-body text-ch-muted text-[15px] leading-[1.8] mb-8 max-w-[380px]">
              When your home generates its own energy, everything changes. No more watching
              the meter. No more peak-hour anxiety. Clean, quiet power — as standard.
            </p>
            <div className="space-y-3">
              {bullets.map((b, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + i * 0.08, duration: 0.5 }}
                  className="flex items-center gap-3"
                >
                  <div className="w-1.5 h-1.5 rounded-full bg-ch-amber flex-shrink-0" />
                  <span className="font-body text-ch-muted text-[13px] lg:text-[14px]">
                    {b}
                  </span>
                </motion.div>
              ))}
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.2}>
            <div
              className="relative rounded-2xl overflow-hidden"
              style={{ aspectRatio: '4/5' }}
            >
              <motion.div style={{ y: imageY }} className="absolute inset-0 scale-[1.12]">
                <Image
                  src="/images/solar-living.png"
                  alt="A sunlit living space with a sage-green wall and garden view"
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover"
                />
              </motion.div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
