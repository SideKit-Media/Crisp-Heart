'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';
import { Phone, Mail, MapPin } from 'lucide-react';
import { Instagram, Twitter, Linkedin } from '@/components/ui/SocialIcons';

const data = {
  company: {
    name: 'Crisp Heart',
    description:
      'Solar-powered homes designed for people who live alone. Clean energy, compact design, and effortless ownership — across India.',
  },
  social: [
    { icon: Instagram, label: 'Instagram', href: '#' },
    { icon: Twitter, label: 'Twitter', href: '#' },
    { icon: Linkedin, label: 'LinkedIn', href: '#' },
  ],
  explore: [
    { text: 'Home', href: '/' },
    { text: 'The Solar Series', href: '#properties' },
    { text: 'Buying Guide', href: '#' },
    { text: 'Solar Finance', href: '#' },
  ],
  company_links: [
    { text: 'About', href: '#about' },
    { text: 'Sustainability', href: '#' },
    { text: 'Careers', href: '#' },
    { text: 'Live Chat', href: '#', hasIndicator: true },
  ],
  contact: [
    { icon: Phone, text: '+91 98765 43210', href: 'tel:+919876543210' },
    { icon: Mail, text: 'hello@crispheart.in', href: 'mailto:hello@crispheart.in' },
    { icon: MapPin, text: 'Baner Road, Pune\nMaharashtra 411045', isAddress: true },
  ],
  gallery: [
    { src: '/images/series-01.png', label: 'The Aura', span: true },
    { src: '/images/series-02.png', label: 'The Crest' },
    { src: '/images/series-03.png', label: 'The Dawn' },
  ],
};

export default function Footer() {
  const reduce = useReducedMotion();

  const rise = {
    initial: reduce ? { opacity: 1 } : { opacity: 0, y: 28 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-60px' },
  };

  return (
    <footer className="relative bg-ch-deep border-t border-ch-border overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-14 pt-20 pb-10 lg:pt-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10">
          {/* Brand */}
          <motion.div {...rise} transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }} className="lg:col-span-4">
            <p
              className="font-display italic font-light text-ch-cream leading-none"
              style={{ fontSize: 'clamp(34px, 4vw, 48px)' }}
            >
              {data.company.name}
            </p>
            <p className="font-body text-[14px] text-ch-muted leading-[1.75] mt-5 max-w-sm">
              {data.company.description}
            </p>

            <div className="flex gap-3 mt-7">
              {data.social.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 rounded-full border border-ch-border flex items-center justify-center text-ch-faint hover:text-ch-cream hover:border-ch-green-lt/60 transition-all duration-200"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </motion.div>

          {/* Link columns */}
          <motion.div
            {...rise}
            transition={{ duration: 0.7, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-4 grid grid-cols-2 gap-8"
          >
            <FooterColumn title="Explore" links={data.explore} />
            <div>
              <FooterColumn title="Company" links={data.company_links} />

              <p className="font-body text-[10px] uppercase tracking-[0.18em] text-ch-faint mt-8 mb-4">
                Contact
              </p>
              <div className="flex flex-col gap-3.5">
                {data.contact.map(({ icon: Icon, text, href, isAddress }) => {
                  const inner = (
                    <>
                      <Icon size={13} className="text-ch-green-lt mt-0.5 flex-shrink-0" />
                      <span className="font-body text-[13px] leading-relaxed whitespace-pre-line">
                        {text}
                      </span>
                    </>
                  );
                  return isAddress ? (
                    <div key={text} className="flex items-start gap-2.5 text-ch-faint">
                      {inner}
                    </div>
                  ) : (
                    <a
                      key={text}
                      href={href}
                      className="flex items-start gap-2.5 text-ch-muted hover:text-ch-cream transition-colors duration-200"
                    >
                      {inner}
                    </a>
                  );
                })}
              </div>
            </div>
          </motion.div>

          {/* Image gallery — unused series renders */}
          <motion.div
            {...rise}
            transition={{ duration: 0.7, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-4"
          >
            <p className="font-body text-[10px] uppercase tracking-[0.18em] text-ch-faint mb-4">
              From the series
            </p>
            <div className="grid grid-cols-2 gap-3">
              {data.gallery.map(({ src, label, span }) => (
                <Link
                  key={src}
                  href="#properties"
                  className={`group relative overflow-hidden rounded-xl border border-ch-border ${
                    span ? 'col-span-2 aspect-[16/10]' : 'aspect-square'
                  }`}
                >
                  <Image
                    src={src}
                    alt={`Crisp Heart — ${label}`}
                    fill
                    sizes="(max-width: 1024px) 50vw, 220px"
                    className="object-cover transition-transform duration-[600ms] ease-out group-hover:scale-[1.06]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ch-deep/85 via-ch-deep/10 to-transparent" />
                  <span className="absolute bottom-2.5 left-3 font-display italic text-[14px] text-ch-cream/90 translate-y-1 opacity-80 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                    {label}
                  </span>
                </Link>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-ch-border mt-16 pt-7 flex flex-col sm:flex-row justify-between gap-3">
          <p className="font-body text-[11px] text-ch-faint">
            © {new Date().getFullYear()} Crisp Heart. All rights reserved.
          </p>
          <p className="font-body text-[11px] text-ch-faint">Solar homes for solo lives.</p>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: { text: string; href: string; hasIndicator?: boolean }[];
}) {
  return (
    <div>
      <p className="font-body text-[10px] uppercase tracking-[0.18em] text-ch-faint mb-5">{title}</p>
      <div className="flex flex-col gap-3">
        {links.map(({ text, href, hasIndicator }) => (
          <Link
            key={text}
            href={href}
            className="group inline-flex items-center gap-2 font-body text-[14px] text-ch-muted hover:text-ch-cream transition-colors duration-200 w-fit"
          >
            {text}
            {hasIndicator && (
              <span className="relative flex size-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-ch-green-lt opacity-75" />
                <span className="relative inline-flex size-2 rounded-full bg-ch-green-lt" />
              </span>
            )}
          </Link>
        ))}
      </div>
    </div>
  );
}
