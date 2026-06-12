'use client';

import Image from 'next/image';
import { Sun, Zap, Shield, House } from 'lucide-react';
import { motion } from 'framer-motion';
import AnimatedSection from '@/components/ui/AnimatedSection';

const features = [
  {
    icon: Sun,
    label: 'Full Solar Setup',
    desc: 'Panels, inverter, and battery storage included.',
  },
  {
    icon: Zap,
    label: 'Zero Electricity',
    desc: 'Average monthly bill: ₹0. Not a typo.',
  },
  {
    icon: Shield,
    label: '10-Year Warranty',
    desc: 'Full coverage on all solar infrastructure.',
  },
  {
    icon: House,
    label: 'Solo-First Design',
    desc: 'Every sq.ft optimised for one person.',
  },
];

export default function FeaturesGallery() {
  return (
    <section className="bg-ch-deep py-20 lg:py-32">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-14">
        <AnimatedSection className="mb-12 lg:mb-16">
          <p className="font-body text-[10px] uppercase tracking-[0.18em] text-ch-green-lt">
            What&apos;s Included
          </p>
        </AnimatedSection>

        <div className="grid lg:grid-cols-[1.1fr_1fr] gap-12 lg:gap-20 items-center">
          <div className="grid grid-cols-2 gap-3">
            <AnimatedSection className="col-span-1">
              <div className="rounded-xl overflow-hidden aspect-[3/4]">
                <Image
                  src="/images/feature-solar.png"
                  alt="A solar home silhouetted against a burning sunset, panels rim-lit in gold"
                  width={400}
                  height={533}
                  className="w-full h-full object-cover"
                />
              </div>
            </AnimatedSection>
            <AnimatedSection delay={0.1} className="col-span-1 pt-10">
              <div className="rounded-xl overflow-hidden aspect-[3/4]">
                <Image
                  src="/images/feature-ktichen.png"
                  alt="A premium kitchen with sage-green cabinets and a marble counter under warm light"
                  width={400}
                  height={533}
                  className="w-full h-full object-cover"
                />
              </div>
            </AnimatedSection>
            <AnimatedSection delay={0.18} className="col-span-2">
              <div className="rounded-xl overflow-hidden aspect-[16/7]">
                <Image
                  src="/images/feature-exterior.png"
                  alt="Aerial view of a solar home among mature trees at golden hour"
                  width={800}
                  height={350}
                  className="w-full h-full object-cover"
                />
              </div>
            </AnimatedSection>
          </div>

          <AnimatedSection delay={0.15}>
            <h2
              className="font-display font-light italic text-ch-cream leading-[1.05] mb-10"
              style={{ fontSize: 'clamp(34px, 4vw, 56px)' }}
            >
              Everything you need.
              <br />
              Nothing you don&apos;t.
            </h2>
            <div className="space-y-7">
              {features.map((f, i) => (
                <motion.div
                  key={f.label}
                  initial={{ opacity: 0, x: 24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + i * 0.1, duration: 0.65 }}
                  className="flex items-start gap-5 pb-7 border-b border-ch-border last:border-0 last:pb-0"
                >
                  <div className="w-10 h-10 rounded-xl bg-ch-green/15 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <f.icon size={17} className="text-ch-green-lt" />
                  </div>
                  <div>
                    <p className="font-body text-ch-cream text-[14px] font-medium mb-1">
                      {f.label}
                    </p>
                    <p className="font-body text-ch-muted text-[13px] leading-relaxed">
                      {f.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
