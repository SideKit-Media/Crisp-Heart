'use client';

import ScrollExpandMedia from '@/components/ui/ScrollExpandMedia';

export default function HeroSection() {
  return (
    <ScrollExpandMedia
      mediaType="video"
      mediaSrc="/videos/hero-bg(1).mp4"
      posterSrc="/images/hero-fallback.png"
      bgImageSrc="/images/hero-fallback.png"
      title="CRISP HEART"
      date="Pune, India"
      scrollToExpand="Scroll to explore"
    />
  );
}
