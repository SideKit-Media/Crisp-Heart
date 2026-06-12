'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Clock, ArrowRight, CircleCheck } from 'lucide-react';
import AnimatedSection from '@/components/ui/AnimatedSection';
import ParallaxBackground from '@/components/ui/ParallaxBackground';

const contactDetails = [
  {
    icon: Phone,
    label: 'Call us',
    value: '+91 98765 43210',
    href: 'tel:+919876543210',
  },
  {
    icon: Mail,
    label: 'Email',
    value: 'hello@crispheart.in',
    href: 'mailto:hello@crispheart.in',
  },
  {
    icon: MapPin,
    label: 'Visit',
    value: 'Baner Road, Pune\nMaharashtra 411045',
  },
  {
    icon: Clock,
    label: 'Hours',
    value: 'Mon–Sat · 9am to 6pm\nA real person picks up.',
  },
];

const fields = [
  { key: 'name', label: 'Full name', ph: 'Jordan Mehta', type: 'text', span: 1 },
  { key: 'phone', label: 'Phone', ph: '+91 ', type: 'tel', span: 1 },
  { key: 'email', label: 'Email address', ph: 'you@email.com', type: 'email', span: 2 },
] as const;

export default function CTAFormSection() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleChange =
    (key: string) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((prev) => ({ ...prev, [key]: e.target.value }));

  const inputClass =
    'w-full bg-white/[0.04] border border-ch-border rounded-xl px-4 py-3 text-ch-cream placeholder:text-ch-faint/70 font-body text-[14px] outline-none transition-all duration-200 hover:border-ch-faint focus:border-ch-green-lt/70 focus:bg-white/[0.06] focus:ring-2 focus:ring-ch-green/20';

  return (
    <section id="contact" className="relative flex items-center py-24 lg:py-32 overflow-hidden scroll-mt-20">
      <ParallaxBackground
        src="/images/cta-bg.png"
        alt="A Crisp Heart living room looking out to the garden at night"
        sizes="100vw"
        overlay="linear-gradient(105deg, rgba(13,20,16,0.92) 0%, rgba(13,20,16,0.78) 42%, rgba(17,24,22,0.62) 100%)"
      />

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-14 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_minmax(420px,460px)] gap-12 lg:gap-16 items-center">
          {/* Left — contact details */}
          <AnimatedSection className="max-w-[520px]">
            <p className="font-body text-[11px] uppercase tracking-[0.24em] text-ch-green-lt mb-6">
              Get in touch
            </p>
            <h2
              className="font-display font-light italic text-ch-cream leading-[1.04]"
              style={{ fontSize: 'clamp(38px, 5.2vw, 68px)' }}
            >
              Envision your life
              <br />
              at Crisp Heart.
            </h2>
            <p className="font-body text-[15px] text-ch-muted leading-[1.75] mt-6 max-w-[440px]">
              Tell us what you&apos;re looking for and we&apos;ll match you to a home that fits.
              No pressure, no jargon — just a clear conversation.
            </p>

            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-7">
              {contactDetails.map(({ icon: Icon, label, value, href }) => {
                const body = (
                  <>
                    <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl border border-ch-green/30 bg-ch-green/10 text-ch-green-lt transition-colors duration-200 group-hover:border-ch-green-lt/60 group-hover:bg-ch-green/20">
                      <Icon size={16} aria-hidden />
                    </span>
                    <span className="min-w-0">
                      <span className="block font-body text-[10px] uppercase tracking-[0.18em] text-ch-faint mb-1">
                        {label}
                      </span>
                      <span className="block font-body text-[14px] leading-relaxed text-ch-cream/90 whitespace-pre-line">
                        {value}
                      </span>
                    </span>
                  </>
                );
                return href ? (
                  <a key={label} href={href} className="group flex items-start gap-3.5">
                    {body}
                  </a>
                ) : (
                  <div key={label} className="group flex items-start gap-3.5">
                    {body}
                  </div>
                );
              })}
            </div>
          </AnimatedSection>

          {/* Right — enquiry form */}
          <AnimatedSection delay={0.12} className="w-full">
            <div className="relative rounded-[20px] border border-ch-border bg-ch-surface/90 backdrop-blur-xl p-7 lg:p-9 shadow-[0_24px_70px_-30px_rgba(0,0,0,0.85)]">
              {/* hairline top accent */}
              <div className="pointer-events-none absolute inset-x-7 top-0 h-px bg-gradient-to-r from-transparent via-ch-green-lt/50 to-transparent" />

              {!submitted ? (
                <>
                  <h3 className="font-display text-ch-cream text-[26px] lg:text-[28px] italic font-light leading-tight">
                    Send an enquiry
                  </h3>
                  <p className="font-body text-[13px] text-ch-muted mt-2 mb-7">
                    We typically reply within 24 hours.
                  </p>

                  <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-4">
                    {fields.map(({ key, label, ph, type, span }) => (
                      <label
                        key={key}
                        className={span === 2 ? 'col-span-2 block' : 'col-span-2 sm:col-span-1 block'}
                      >
                        <span className="block font-body text-[11px] uppercase tracking-[0.14em] text-ch-faint mb-2">
                          {label}
                        </span>
                        <input
                          type={type}
                          required
                          placeholder={ph}
                          value={form[key as keyof typeof form]}
                          onChange={handleChange(key)}
                          className={inputClass}
                        />
                      </label>
                    ))}

                    <label className="col-span-2 block">
                      <span className="block font-body text-[11px] uppercase tracking-[0.14em] text-ch-faint mb-2">
                        Message
                      </span>
                      <textarea
                        placeholder="Tell us about your dream home…"
                        value={form.message}
                        onChange={handleChange('message')}
                        rows={3}
                        className={`${inputClass} resize-none`}
                      />
                    </label>

                    <button
                      type="submit"
                      className="group col-span-2 mt-1 flex items-center justify-center gap-2 rounded-xl bg-ch-green py-4 font-body text-[13px] font-medium uppercase tracking-[0.1em] text-ch-cream transition-all duration-200 hover:bg-ch-green-lt hover:shadow-[0_12px_30px_-12px_rgba(74,128,96,0.8)]"
                    >
                      Send enquiry
                      <ArrowRight
                        size={15}
                        className="transition-transform duration-200 group-hover:translate-x-1"
                      />
                    </button>
                  </form>

                  <p className="font-body text-ch-faint text-[11px] text-center mt-6">
                    Prefer to talk?{' '}
                    <a
                      href="tel:+919876543210"
                      className="text-ch-green-lt hover:text-ch-cream transition-colors"
                    >
                      +91 98765 43210
                    </a>
                  </p>
                </>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12"
                >
                  <CircleCheck size={40} className="text-ch-green-lt mx-auto mb-5" />
                  <h3 className="font-display text-ch-cream text-[30px] italic font-light mb-3">
                    We&apos;ll be in touch.
                  </h3>
                  <p className="font-body text-ch-muted text-[14px]">
                    Expect a call within 24 hours.
                  </p>
                </motion.div>
              )}
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
