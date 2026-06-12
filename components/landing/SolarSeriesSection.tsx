'use client';

import { CircularGallery, type GalleryItem } from '@/components/ui/CircularGallery';

const properties: GalleryItem[] = [
  { name: 'The Aura', spec: '1 BHK · 720 sq.ft', price: '₹55L', image: '/images/properties/prop-aura.png' },
  { name: 'The Crest', spec: '2 BHK · 980 sq.ft', price: '₹72L', image: '/images/properties/prop-crest.png' },
  { name: 'The Dawn', spec: 'Studio · 580 sq.ft', price: '₹42L', image: '/images/properties/prop-dawn.png' },
  { name: 'The Ember', spec: 'Studio · 650 sq.ft', price: '₹48L', image: '/images/properties/prop-ember.png' },
  { name: 'The Grove', spec: '2 BHK · 1,040 sq.ft', price: '₹78L', image: '/images/properties/prop-grove.png' },
  { name: 'The Heaven', spec: '3 BHK · 1,280 sq.ft', price: '₹96L', image: '/images/properties/prop-heaven.png' },
  { name: 'The Lumen', spec: '1 BHK · 760 sq.ft', price: '₹58L', image: '/images/properties/prop-lumen.png' },
  { name: 'The Mist', spec: 'Studio · 620 sq.ft', price: '₹45L', image: '/images/properties/prop-mist.png' },
  { name: 'The Shore', spec: '2 BHK · 1,010 sq.ft', price: '₹75L', image: '/images/properties/prop-shore.png' },
  { name: 'The Vale', spec: '1 BHK · 700 sq.ft', price: '₹52L', image: '/images/properties/prop-vale.png' },
];

export default function SolarSeriesSection() {
  return (
    <section id="properties" className="relative bg-ch-bg py-20 lg:py-32 overflow-hidden scroll-mt-20">
      <div className="relative h-[540px] sm:h-[640px] lg:h-[760px]">
        <CircularGallery
          items={properties}
          centerEyebrow="Properties"
          centerTitle={['The', 'Solar', 'Series']}
        />
      </div>
    </section>
  );
}
