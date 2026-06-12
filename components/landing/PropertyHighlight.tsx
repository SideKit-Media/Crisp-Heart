'use client';

import Image from 'next/image';
import { MapPin, Zap, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import AnimatedSection from '@/components/ui/AnimatedSection';

export default function PropertyHighlight() {
  return (
    <section className="bg-ch-bg">
      <div className="relative min-h-[90vh] lg:min-h-screen overflow-hidden">
        <Image
          src="/images/highlight-exterior.png"
          alt="The Maple — solar home exterior at blue hour"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />

        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(to bottom, transparent 0%, transparent 35%, rgba(17,24,22,0.7) 65%, rgba(17,24,22,0.96) 100%)',
          }}
        />

        <div className="absolute bottom-0 left-0 right-0 max-w-[1400px] mx-auto px-6 lg:px-14 pb-16 lg:pb-24">
          <AnimatedSection>
            <span className="inline-block bg-ch-amber text-ch-cream font-body text-[10px] font-medium uppercase tracking-[0.14em] px-3 py-1.5 rounded-full mb-6">
              Featured Listing
            </span>

            <h2
              className="font-display text-ch-cream font-light italic leading-[1.0] mb-4"
              style={{ fontSize: 'clamp(44px, 7vw, 96px)' }}
            >
              The Maple
            </h2>
            <p className="font-body text-ch-muted text-[14px] lg:text-[15px] leading-relaxed mb-8 max-w-[420px]">
              Our most considered home. 800 sq.ft in Kothrud — Pune&apos;s most connected
              neighbourhood. 5.5kW solar installation. Everything included.
            </p>

            <div className="flex flex-wrap gap-6 mb-10">
              {[
                { icon: MapPin, label: 'Kothrud, Pune' },
                { icon: Zap, label: '5.5 kW Solar' },
              ].map(({ icon: Icon, label }) => (
                <div key={label} className="flex items-center gap-2">
                  <Icon size={13} className="text-ch-green-lt" />
                  <span className="font-body text-ch-muted text-[13px]">{label}</span>
                </div>
              ))}
            </div>

            <div className="flex items-center gap-8">
              <span
                className="font-display text-ch-cream font-light"
                style={{ fontSize: 'clamp(36px, 4.5vw, 56px)' }}
              >
                ₹62L
              </span>
              <Link
                href="/shop"
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white border border-white/20 hover:border-white text-ch-cream hover:text-ch-bg font-body font-medium text-[12px] uppercase tracking-[0.1em] px-7 py-3 rounded-full transition-all duration-300"
              >
                View Details <ArrowRight size={14} />
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
