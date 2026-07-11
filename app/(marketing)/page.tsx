import FeaturedSection from "@/components/pages/home/FeaturedSection";

import { Section } from "@/components/common";
import { Suspense } from "react";
import { HeroSection } from "@/components/pages/home/HeroSection";
import { CategoryTabs } from "@/features/property-filter";
import { PromoCarousel } from "@/features/carousel/components/promo-carousel";
import { WhyChooseUsSection } from "@/components/pages/home/WhyChooseUsSection";
import { FaqSection } from "@/components/pages/home/FaqSection";
import { TopDestinationsSection } from "@/components/pages/home/TopDestinationsSection";

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <HeroSection />

      {/* Filter & Penawaran Cepat */}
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

      {/* Eksplorasi: Destinasi Populer (Menambah internal linking SEO & engagement) */}
      <TopDestinationsSection />

      {/* Edukasi & Value: Mengapa Harus Booking di Sini? */}
      <WhyChooseUsSection />

      {/* Validasi Akhir: Ulasan Pelanggan Terpercaya */}
      <FaqSection />
    </>
  );
}
