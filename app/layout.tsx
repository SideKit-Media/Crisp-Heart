import type { Metadata } from 'next';
import { Cormorant_Garamond, DM_Sans, Anton } from 'next/font/google';
import './globals.css';
import Footer from '@/components/layout/Footer';
import Providers from '@/components/layout/Providers';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-dm-sans',
  display: 'swap',
});

// Heavy condensed display face for big all-caps 3D headlines.
const anton = Anton({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-anton',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://crispheart.in'),
  title: {
    default: 'Crisp Heart — Solar Homes for Solo Living',
    template: '%s · Crisp Heart',
  },
  description:
    'Solar-powered homes designed for people who live alone. Clean energy, compact design, effortless ownership across India.',
  openGraph: {
    title: 'Crisp Heart — Solar Homes for Solo Living',
    description:
      'Solar-powered homes designed for solo living. Zero electricity bills. Across India.',
    type: 'website',
    images: ['/images/highlight-exterior.png'],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${cormorant.variable} ${dmSans.variable} ${anton.variable}`}>
      <body className="bg-ch-bg text-ch-cream antialiased overflow-x-hidden font-body">
        <Providers>
          {children}
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
