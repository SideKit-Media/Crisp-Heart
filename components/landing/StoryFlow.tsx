'use client';

import Link from 'next/link';
import { Sun, Zap, Shield, House, MapPin, ArrowRight, ChefHat, Trees } from 'lucide-react';
import FlowArt, { FlowSection } from '@/components/ui/FlowArt';
import { ParallaxTiltImage } from '@/components/ui/ParallaxTiltImage';
import { ParallaxBackground } from '@/components/ui/ParallaxBackground';
import { ExpandingCards, type ExpandingCardItem } from '@/components/ui/ExpandingCards';

/* Shared building blocks ------------------------------------------------ */

// Distinct per-panel background scene (gradient + soft accent glow).
function PanelScene({ background }: { background: string }) {
  return <div className="absolute inset-0 pointer-events-none" style={{ background }} />;
}

// Hairline at the very top edge — emphasises each panel as its own card
// as it slides up over the one beneath.
function TopEdge({ tone = 'green' }: { tone?: 'green' | 'amber' }) {
  return (
    <div
      className={`absolute inset-x-0 top-0 z-20 h-px bg-gradient-to-r from-transparent ${
        tone === 'amber' ? 'via-ch-amber/50' : 'via-ch-green-lt/45'
      } to-transparent`}
    />
  );
}

function Eyebrow({ label, index }: { label: string; index: string }) {
  return (
    <div className="relative z-10 mx-auto flex w-full max-w-[1400px] items-center justify-between">
      <p className="group cursor-default font-body text-[11px] font-semibold uppercase tracking-[0.22em] text-ch-cream transition-colors duration-300 hover:text-white">
        <span className="relative inline-block">
          {label}
          <span className="absolute -bottom-1 left-0 h-px w-0 bg-white/80 transition-all duration-300 ease-out group-hover:w-full" />
        </span>
      </p>
      <p className="group cursor-default font-body text-[11px] font-semibold uppercase tracking-[0.22em] text-ch-cream transition-colors duration-300 hover:text-white">
        {index}{' '}
        <span className="text-ch-cream/40 transition-colors duration-300 group-hover:text-white/60">
          / 05
        </span>
      </p>
    </div>
  );
}

const features = [
  { icon: Sun, label: 'Full Solar Setup', desc: 'Panels, inverter, and battery storage included.' },
  { icon: Zap, label: 'Zero Electricity', desc: 'Average monthly bill: ₹0. Not a typo.' },
  { icon: Shield, label: '10-Year Warranty', desc: 'Full coverage on all solar infrastructure.' },
  { icon: House, label: 'Solo-First Design', desc: 'Every sq.ft optimised for one person.' },
];

// Panel 03 gallery — the spaces, shown as an expanding hover-accordion.
const spaces: ExpandingCardItem[] = [
  {
    id: 'interior',
    title: 'Interiors',
    description: 'Light-filled, calm, and shaped entirely around a single resident.',
    imgSrc: '/images/fullbleed-interior.png',
    alt: 'A serene, light-filled Crisp Heart interior',
    icon: <House size={18} />,
  },
  {
    id: 'kitchen',
    title: 'The Kitchen',
    description: 'Sage-green cabinetry and stone counters under warm, even light.',
    imgSrc: '/images/feature-ktichen.png',
    alt: 'A premium kitchen with sage-green cabinets and a marble counter under warm light',
    icon: <ChefHat size={18} />,
  },
  {
    id: 'exterior',
    title: 'Exterior',
    description: 'A solar roof tucked discreetly among mature trees at golden hour.',
    imgSrc: '/images/feature-exterior.png',
    alt: 'Aerial view of a solar home among mature trees at golden hour',
    icon: <Trees size={18} />,
  },
];

const solarBullets = [
  'Average ₹0 monthly electricity bill',
  'Battery backup for nights and cloudy days',
  'Grid export — earn money from excess power',
  'Solar monitoring app included',
  '10-year full infrastructure warranty',
];

/* The story flow -------------------------------------------------------- */

export default function StoryFlow() {
  return (
    <FlowArt aria-label="The Crisp Heart story" className="bg-ch-bg">
      {/* 01 — Solar Homes for Solo Living */}
      <FlowSection className="bg-ch-deep" aria-label="Solar Homes for Solo Living">
        <ParallaxBackground
          src="/images/feature-solar.png"
          alt="A solar home silhouetted against a burning sunset, panels rim-lit in gold"
          overlay="linear-gradient(to bottom, rgba(13,20,16,0.55) 0%, rgba(13,20,16,0.4) 45%, rgba(13,20,16,0.92) 100%)"
          priority
        />
        <TopEdge />
        <Eyebrow label="Solar Homes for Solo Living" index="01" />
        <div data-flow-content className="relative z-10 mx-auto w-full max-w-[1400px]">
          <h2
            className="font-display font-light italic text-ch-cream leading-[1.04] mb-7 max-w-[14ch]"
            style={{ fontSize: 'clamp(40px, 6vw, 88px)' }}
          >
            Homes built for one, powered by the sun.
          </h2>
          <p className="font-body text-ch-muted text-[15px] leading-[1.8] max-w-[440px] mb-7">
            Crisp Heart builds solar-powered homes designed around a single resident —
            compact, self-sufficient, and free of electricity bills. Clean energy and
            considered design, across India.
          </p>
          <a
            href="tel:+919876543210"
            className="font-body text-ch-muted text-[12px] uppercase tracking-[0.1em] hover:text-ch-cream transition-colors duration-200"
          >
            +91 98765 43210
          </a>
        </div>
      </FlowSection>

      {/* 02 — About Crisp Heart */}
      <FlowSection id="about" className="bg-ch-surface" aria-label="About Crisp Heart">
        <PanelScene background="radial-gradient(120% 85% at 85% 0%, rgba(74,128,96,0.20), transparent 55%), linear-gradient(160deg, #1A2118 0%, #0D1410 100%)" />
        <TopEdge />
        <Eyebrow label="About Crisp Heart" index="02" />
        <div
          data-flow-content
          className="relative z-10 mx-auto grid w-full max-w-[1400px] items-center gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-20"
        >
          <div className="order-2 lg:order-1">
            <h2
              className="font-display font-light italic text-ch-cream leading-[1.06] mb-8"
              style={{ fontSize: 'clamp(34px, 4.4vw, 60px)' }}
            >
              Built for clarity.
              <br />
              Powered by the sun.
            </h2>
            <p className="font-body text-ch-muted text-[15px] leading-[1.8] mb-5 max-w-[400px]">
              Crisp Heart homes are designed for one kind of person: someone who knows
              exactly what they want, values their independence, and refuses to pay for
              space they will never use.
            </p>
            <p className="font-body text-ch-muted text-[15px] leading-[1.8] max-w-[400px]">
              Every home runs entirely on solar. Every floor plan is optimised for one.
              Every detail earns its place.
            </p>
          </div>
          <div className="relative order-1 lg:order-2">
            {/* soft accent glow blooming behind the floating card */}
            <div
              aria-hidden
              className="absolute -inset-8 -z-10 rounded-[2.5rem] bg-ch-green/15 blur-3xl"
            />
            <ParallaxTiltImage
              src="/images/intro-interior.png"
              alt="A warm Crisp Heart living interior with a garden view"
              className="aspect-[4/3]"
              sizes="(min-width: 1024px) 50vw, 100vw"
            >
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ch-deep/45 to-transparent" />
            </ParallaxTiltImage>
          </div>
        </div>
      </FlowSection>

      {/* 03 — What's Included */}
      <FlowSection className="bg-ch-deep" aria-label="What's Included">
        <PanelScene background="radial-gradient(100% 75% at 12% 8%, rgba(61,107,82,0.18), transparent 52%), linear-gradient(205deg, #0D1410 0%, #111816 100%)" />
        <TopEdge />
        <Eyebrow label="What's Included" index="03" />
        <div
          data-flow-content
          className="relative z-10 mx-auto grid w-full max-w-[1400px] items-center gap-12 lg:grid-cols-[1fr_1fr] lg:gap-20"
        >
          <ExpandingCards items={spaces} className="md:h-[480px]" />
          <div>
            <h2
              className="font-display font-light italic text-ch-cream leading-[1.05] mb-9"
              style={{ fontSize: 'clamp(32px, 3.8vw, 54px)' }}
            >
              Everything you need.
              <br />
              Nothing you don&apos;t.
            </h2>
            <div className="space-y-6">
              {features.map((f) => (
                <div
                  key={f.label}
                  className="group flex cursor-default items-start gap-5 border-b border-ch-border pb-6 transition-all duration-300 ease-out last:border-0 last:pb-0 hover:translate-x-1.5 hover:border-ch-green-lt/40"
                >
                  <div className="mt-0.5 flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-ch-green/15 transition-all duration-300 ease-out group-hover:scale-110 group-hover:bg-ch-green/30 group-hover:shadow-lg group-hover:shadow-ch-green/20">
                    <f.icon
                      size={17}
                      className="text-ch-green-lt transition-colors duration-300 group-hover:text-ch-cream"
                    />
                  </div>
                  <div>
                    <p className="font-body text-ch-cream text-[14px] font-medium mb-1 transition-colors duration-300 group-hover:text-ch-green-lt">
                      {f.label}
                    </p>
                    <p className="font-body text-ch-muted text-[13px] leading-relaxed transition-colors duration-300 group-hover:text-ch-cream/80">
                      {f.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </FlowSection>

      {/* 04 — Solar-Powered Living */}
      <FlowSection className="bg-ch-bg" aria-label="Solar-Powered Living">
        <PanelScene background="radial-gradient(95% 75% at 92% 12%, rgba(232,148,58,0.18), transparent 55%), linear-gradient(160deg, #111816 0%, #0D1410 100%)" />
        <TopEdge tone="amber" />
        <Eyebrow label="Solar-Powered Living" index="04" />
        <div
          data-flow-content
          className="relative z-10 mx-auto grid w-full max-w-[1400px] items-center gap-12 lg:grid-cols-2 lg:gap-24"
        >
          <div>
            <h2
              className="font-display text-ch-cream leading-[0.92] mb-9"
              style={{ fontSize: 'clamp(48px, 6.5vw, 96px)' }}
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
            <p className="font-body text-ch-muted text-[15px] leading-[1.8] mb-8 max-w-[400px]">
              When your home generates its own energy, everything changes. No more watching
              the meter. No more peak-hour anxiety. Clean, quiet power — as standard.
            </p>
            <div className="space-y-3">
              {solarBullets.map((b) => (
                <div key={b} className="flex items-center gap-3">
                  <span className="h-1.5 w-1.5 flex-shrink-0 rounded-full bg-ch-amber" />
                  <span className="font-body text-ch-muted text-[13px] lg:text-[14px]">
                    {b}
                  </span>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            {/* warm accent glow blooming behind the floating card */}
            <div
              aria-hidden
              className="absolute -inset-8 -z-10 rounded-[2.5rem] bg-ch-amber/15 blur-3xl"
            />
            <ParallaxTiltImage
              src="/images/solar-living.png"
              alt="A sunlit living space with a sage-green wall and garden view"
              className="aspect-[4/5]"
              sizes="(min-width: 1024px) 50vw, 100vw"
            >
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ch-deep/35 to-transparent" />
            </ParallaxTiltImage>
          </div>
        </div>
      </FlowSection>

      {/* 05 — Featured Listing */}
      <FlowSection className="bg-ch-deep" aria-label="Featured Listing — The Maple">
        <ParallaxBackground
          src="/images/highlight-exterior.png"
          alt="The Maple — solar home exterior at blue hour"
          overlay="linear-gradient(to bottom, rgba(17,24,22,0.25) 0%, rgba(17,24,22,0.2) 35%, rgba(17,24,22,0.78) 70%, rgba(17,24,22,0.97) 100%)"
        />
        <TopEdge tone="amber" />
        <Eyebrow label="Featured Listing" index="05" />
        <div data-flow-content className="relative z-10 mx-auto w-full max-w-[1400px]">
          <span className="group mb-6 inline-flex cursor-default items-center gap-2 rounded-full bg-white px-3.5 py-1.5 font-body text-[10px] font-semibold uppercase tracking-[0.14em] text-ch-bg shadow-lg shadow-black/25 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:shadow-xl hover:shadow-white/20">
            <span className="h-1.5 w-1.5 rounded-full bg-ch-amber transition-transform duration-300 group-hover:scale-125" />
            Featured Listing
          </span>
          <h2
            className="font-display font-light italic text-ch-cream leading-[1.0] mb-4"
            style={{ fontSize: 'clamp(48px, 7vw, 96px)' }}
          >
            The Maple
          </h2>
          <p className="font-body text-ch-muted text-[14px] lg:text-[15px] leading-relaxed mb-8 max-w-[420px]">
            Our most considered home. 800 sq.ft in Kothrud — Pune&apos;s most connected
            neighbourhood. 5.5kW solar installation. Everything included.
          </p>
          <div className="mb-10 flex flex-wrap gap-6">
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
              className="font-display font-light text-ch-cream"
              style={{ fontSize: 'clamp(36px, 4.5vw, 56px)' }}
            >
              ₹62L
            </span>
            <Link
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/5 px-7 py-3 font-body text-[12px] font-medium uppercase tracking-[0.1em] text-ch-cream transition-all duration-300 ease-out hover:border-white/90 hover:text-white hover:shadow-[0_0_22px_rgba(255,255,255,0.28)]"
            >
              View Details
              <ArrowRight
                size={14}
                className="transition-transform duration-300 ease-out group-hover:translate-x-1"
              />
            </Link>
          </div>
        </div>
      </FlowSection>
    </FlowArt>
  );
}
