'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Phone, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';

const links = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/shop', label: 'Shop' },
  { href: '/blog', label: 'Blog' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.classList.add('overflow-hidden');
    } else {
      document.body.classList.remove('overflow-hidden');
    }
    return () => {
      document.body.classList.remove('overflow-hidden');
    };
  }, [menuOpen]);

  const isHome = pathname === '/';
  const transparent = isHome && !scrolled;

  return (
    <>
      <nav
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-500',
          transparent
            ? 'bg-transparent'
            : 'bg-ch-deep/90 backdrop-blur-md border-b border-ch-border',
        )}
      >
        <div className="max-w-[1400px] mx-auto px-6 lg:px-14 flex items-center justify-between h-16 lg:h-20">
          <Link
            href="/"
            className="font-display italic text-[18px] lg:text-[20px] tracking-[0.06em] text-ch-cream hover:text-ch-green-lt transition-colors duration-300"
          >
            Crisp Heart
          </Link>

          <div className="hidden md:flex items-center gap-10">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={cn(
                  'font-body text-[11px] uppercase tracking-[0.14em] transition-colors duration-200 relative group',
                  pathname === l.href ? 'text-ch-cream' : 'text-ch-muted hover:text-ch-cream',
                )}
              >
                {l.label}
                <span
                  className={cn(
                    'absolute -bottom-0.5 left-0 h-px bg-ch-green transition-all duration-200',
                    pathname === l.href ? 'w-full' : 'w-0 group-hover:w-full',
                  )}
                />
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <a
              href="tel:+919876543210"
              className="hidden sm:flex items-center gap-2 bg-ch-green/20 border border-ch-green/40 hover:bg-ch-green text-ch-cream text-[11px] font-body uppercase tracking-[0.12em] px-4 py-2 rounded-full transition-all duration-300"
            >
              <Phone size={12} /> Call Now
            </a>
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden text-ch-cream p-1"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X size={20} aria-hidden /> : <Menu size={20} aria-hidden />}
            </button>
          </div>
        </div>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-ch-deep flex flex-col items-center justify-center"
          >
            {links.map((l, i) => (
              <motion.div
                key={l.href}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.07, duration: 0.4 }}
              >
                <Link
                  href={l.href}
                  onClick={() => setMenuOpen(false)}
                  className="block font-display text-[52px] italic font-light text-ch-cream hover:text-ch-green-lt transition-colors py-2 text-center"
                >
                  {l.label}
                </Link>
              </motion.div>
            ))}
            <motion.a
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 }}
              href="tel:+919876543210"
              className="flex items-center gap-2 bg-ch-green text-ch-cream font-body text-[13px] uppercase tracking-[0.12em] px-8 py-3 rounded-full mt-8"
            >
              <Phone size={14} /> +91 98765 43210
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
