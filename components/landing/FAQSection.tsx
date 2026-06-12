'use client';

import { useState, useRef, MouseEvent } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Plus } from 'lucide-react';
import AnimatedSection from '@/components/ui/AnimatedSection';
import SpiralField from '@/components/ui/SpiralField';

const faqs = [
  {
    q: 'How does the solar system actually work?',
    a: 'Every Crisp Heart home ships with solar panels, an inverter, and a battery pack — fully installed. The system generates power during daylight hours, stores excess in the battery, and keeps your home running through the night. For most residents, the monthly electricity bill is ₹0.',
  },
  {
    q: 'Are these homes designed only for one person?',
    a: "Yes, intentionally. Our floor plans are specifically sized for solo living — compact without feeling small. Every square foot is there for a reason. You can absolutely have guests, but you'll never pay for space you don't need.",
  },
  {
    q: 'What is included in the listed price?',
    a: 'The listed price includes the home, full solar installation (panels, inverter, battery), all fittings and fixtures, a one-year maintenance contract, and complete legal documentation support. No hidden fees.',
  },
  {
    q: 'Which cities are Crisp Heart homes available in?',
    a: 'We currently have the largest portfolio in Pune, with properties across Baner, Wakad, Hinjewadi, Kothrud, Aundh, and Viman Nagar. We operate in 12 cities across India. Call us for availability in your city.',
  },
  {
    q: 'Can I visit a property before committing?',
    a: 'Yes — we run weekend open homes for every listing. Call us on +91 98765 43210 to book. We strongly recommend visiting in person. Bring questions. We will have answers.',
  },
  {
    q: 'How do I get started?',
    a: "Call us. That's it. +91 98765 43210. Monday to Saturday, 9am to 6pm. A real person picks up.",
  },
];

export default function FAQSection() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className="relative bg-ch-bg py-20 lg:py-32 overflow-hidden">
      {/* Decorative phyllotaxis spiral — drifts behind the questions */}
      <div
        className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-[0.4] [mask-image:radial-gradient(circle_at_center,rgba(255,255,255,1),rgba(255,255,255,0.25)_55%,transparent_82%)]"
        style={{ mixBlendMode: 'screen' }}
      >
        <SpiralField className="scale-125 sm:scale-150 lg:scale-[1.7]" />
      </div>

      <div className="relative max-w-[1080px] mx-auto px-6 lg:px-14">
        <AnimatedSection className="mb-14 lg:mb-20 text-center">
          <span className="font-body text-[12px] tracking-[0.28em] uppercase text-ch-green-lt">
            FAQ
          </span>
          <h2
            className="mt-4 font-display font-light italic text-ch-cream leading-[1.0]"
            style={{ fontSize: 'clamp(44px, 7.5vw, 100px)' }}
          >
            Your questions
            <br />
            answered.
          </h2>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-5">
          {faqs.map((faq, i) => (
            <FAQCard
              key={i}
              index={i}
              q={faq.q}
              a={faq.a}
              isOpen={open === i}
              onToggle={() => setOpen(open === i ? null : i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

interface CardProps {
  index: number;
  q: string;
  a: string;
  isOpen: boolean;
  onToggle: () => void;
}

function FAQCard({ index, q, a, isOpen, onToggle }: CardProps) {
  const ref = useRef<HTMLButtonElement | null>(null);
  const reduceMotion = useReducedMotion();

  // Track the pointer so the spotlight follows the cursor across the card.
  const handleMove = (e: MouseEvent<HTMLButtonElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--x', `${e.clientX - rect.left}px`);
    el.style.setProperty('--y', `${e.clientY - rect.top}px`);
  };

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 24 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ delay: index * 0.06, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
    >
      <button
        ref={ref}
        onMouseMove={handleMove}
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls={`faq-answer-${index}`}
        className={`group relative w-full overflow-hidden rounded-2xl border bg-ch-surface/40 px-6 py-6 lg:px-7 lg:py-7 text-left backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 ${
          isOpen
            ? 'border-ch-green-lt/60 bg-ch-surface/70'
            : 'border-ch-border hover:border-ch-green/60'
        }`}
      >
        {/* Cursor-following spotlight */}
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background:
              'radial-gradient(260px circle at var(--x, 50%) var(--y, 50%), rgba(74,128,96,0.18), transparent 70%)',
          }}
        />

        <div className="relative flex items-start justify-between gap-4">
          <div className="flex items-baseline gap-3 lg:gap-4 pr-2">
            <span className="font-display text-[18px] lg:text-[20px] italic text-ch-green-lt/80 tabular-nums leading-none">
              {String(index + 1).padStart(2, '0')}
            </span>
            <h3 className="font-body text-[15px] lg:text-[17px] font-medium leading-snug text-ch-cream/90 transition-colors duration-200 group-hover:text-ch-cream">
              {q}
            </h3>
          </div>

          <span
            className={`mt-0.5 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
              isOpen
                ? 'rotate-45 border-ch-green-lt bg-ch-green-lt/15 text-ch-green-lt'
                : 'border-ch-border text-ch-faint group-hover:border-ch-green-lt group-hover:text-ch-green-lt'
            }`}
          >
            <Plus size={14} aria-hidden />
          </span>
        </div>

        <AnimatePresence initial={false}>
          {isOpen && (
            <motion.div
              id={`faq-answer-${index}`}
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.25, 0.1, 0, 1] }}
              style={{ overflow: 'hidden' }}
              className="relative"
            >
              <p className="font-body text-[14px] lg:text-[15px] text-ch-muted leading-[1.8] pt-4 pl-8 lg:pl-9 pr-2">
                {a}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </button>
    </motion.div>
  );
}
