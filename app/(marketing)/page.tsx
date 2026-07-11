import FeaturedSection from "@/components/pages/home/FeaturedSection";

import { Section } from "@/components/common";
import { Suspense } from "react";
import { HeroSection } from "@/components/pages/home/HeroSection";
import { CategoryTabs } from "@/features/property-filter";
import { PromoCarousel } from "@/features/carousel/components/promo-carousel";


export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <HeroSection />

      <Section contentClassName="space-y-6">
        {/* Category Tabs */}
        <Suspense fallback={<div className="h-10 animate-pulse rounded-full bg-muted" />}>
          <CategoryTabs />
        </Suspense>

        {/* Promo Carousel */}
        <PromoCarousel />
      </Section>

      {/* Featured Properties */}
      <FeaturedSection />
    </>
  );
}
