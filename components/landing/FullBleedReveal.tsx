'use client';

import Image from 'next/image';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

const repeatedText = [
  'SOLAR HOMES',
  '·',
  'SOLO LIVING',
  '·',
  'CLEAN ENERGY',
  '·',
  'CRISP HEART',
  '·',
  'SOLAR HOMES',
  '·',
  'SOLO LIVING',
  '·',
  'CLEAN ENERGY',
  '·',
];

export default function FullBleedReveal() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ['8%', '-8%']);
  const textX = useTransform(scrollYProgress, [0, 1], ['5%', '-50%']);

  return (
    <section ref={ref} className="relative overflow-hidden" style={{ height: '85vh' }}>
      <motion.div style={{ y: imageY }} className="absolute inset-0 scale-[1.18]">
        <Image
          src="/images/fullbleed-interior.png"
          alt="Crisp Heart interior at night, warm and dim"
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-ch-bg/60" />
      </motion.div>

      <div className="absolute inset-0 flex items-center overflow-hidden">
        <motion.div
          style={{ x: textX }}
          className="flex items-center gap-6 lg:gap-10 whitespace-nowrap pl-8"
        >
          {repeatedText.map((word, i) => (
            <span
              key={i}
              className={
                word === '·'
                  ? 'text-ch-amber text-4xl lg:text-5xl'
                  : 'font-display font-light italic text-ch-cream'
              }
              style={
                word !== '·'
                  ? { fontSize: 'clamp(44px, 7.5vw, 104px)', letterSpacing: '-0.02em' }
                  : {}
              }
            >
              {word}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
