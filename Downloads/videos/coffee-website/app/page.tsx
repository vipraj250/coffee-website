'use client';
import HeroVideo from '@/components/HeroVideo';
import ProductShowcase from '@/components/ProductShowcase';
import FeatureSection from '@/components/FeatureSection';
import FinalCTA from '@/components/FinalCTA';

export default function Home() {
  return (
    <main className="bg-coffee-bg-primary min-h-screen">
      {/* Hero: Cinematic Looping Video */}
      <HeroVideo />

      {/* Product Showcase */}
      <ProductShowcase />

      {/* Feature Highlights */}
      <FeatureSection />

      {/* Final Call-to-Action */}
      <FinalCTA />
    </main>
  );
}
