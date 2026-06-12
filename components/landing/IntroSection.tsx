'use client';

import Image from 'next/image';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import AnimatedSection from '@/components/ui/AnimatedSection';

export default function IntroSection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ['6%', '-6%']);

  return (
    <section ref={ref} className="bg-ch-bg overflow-hidden py-20 lg:py-28">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-14">
        <div className="grid lg:grid-cols-[1fr_1.1fr] gap-14 lg:gap-20 items-center">
          <AnimatedSection className="order-2 lg:order-1">
            <p className="font-body text-[10px] uppercase tracking-[0.2em] text-ch-green-lt mb-6">
              About Crisp Heart
            </p>
            <h2
              className="font-display font-light italic text-ch-cream leading-[1.06] mb-8"
              style={{ fontSize: 'clamp(36px, 4.5vw, 58px)' }}
            >
              Built for clarity.
              <br />
              Powered by the sun.
            </h2>
            <p className="font-body text-ch-muted text-[15px] leading-[1.8] mb-5 max-w-[380px]">
              Crisp Heart homes are designed for one kind of person: someone who knows
              exactly what they want, values their independence, and refuses to pay for
              space they will never use.
            </p>
            <p className="font-body text-ch-muted text-[15px] leading-[1.8] max-w-[380px]">
              Every home runs entirely on solar. Every floor plan is optimised for one.
              Every detail earns its place.
            </p>
          </AnimatedSection>

          <div className="relative rounded-2xl overflow-hidden aspect-[4/3] order-1 lg:order-2">
            <motion.div style={{ y: imageY }} className="absolute inset-0 scale-[1.12]">
              <Image
                src="/images/intro-interior.png"
                alt="A warm Crisp Heart living interior with a garden view"
                fill
                sizes="(min-width: 1024px) 55vw, 100vw"
                className="object-cover"
              />
            </motion.div>
            <div className="absolute inset-0 bg-gradient-to-t from-ch-bg/30 to-transparent pointer-events-none" />
          </div>
        </div>
      </div>
    </section>
  );
}
