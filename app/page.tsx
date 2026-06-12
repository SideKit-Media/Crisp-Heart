import HeroSection from '@/components/landing/HeroSection';
import StoryFlow from '@/components/landing/StoryFlow';
import SolarSeriesSection from '@/components/landing/SolarSeriesSection';
import FAQSection from '@/components/landing/FAQSection';
import CTAFormSection from '@/components/landing/CTAFormSection';

export default function HomePage() {
  return (
    <main className="bg-ch-bg">
      <HeroSection />
      <StoryFlow />
      <SolarSeriesSection />
      <FAQSection />
      <CTAFormSection />
    </main>
  );
}
