"use client";

import { Suspense } from "react";
import Image from "next/image";
import { FloatingSearchBar } from "@/features/search-form/floating-search-bar";
import { CategoryTabs } from "@/features/property-filter";
import { PromoCarousel } from "@/features/booking/components/promo-carousel";
import { useFeaturedProperties } from "@/hooks/usePropertiesQuery";
import { PropertyGrid } from "@/features/property";
import { Section } from "@/components/common";


export default function HomePage() {
  const { data=[], isPending } = useFeaturedProperties();
  
  return (
    <>
      {/* Hero Section */}
      <section className="relative">
        <div className="relative h-[420px] w-full md:h-[520px]">
          <Image
            src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1600&q=80"
            alt="Luxury accommodation hero"
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-foreground/30 via-foreground/20 to-background" />
          <div className="absolute inset-0 flex flex-col items-center justify-center px-4 text-center">
            <h1 className="max-w-3xl text-3xl font-bold text-primary-foreground md:text-5xl">
              Temukan Penginapan Impian Anda
            </h1>
            <p className="mt-4 max-w-xl text-sm text-primary-foreground/90 md:text-lg">
              Hotel, villa, rumah, dan resort premium — semua dalam satu platform booking
              terpercaya.
            </p>
          </div>
        </div>

        <div className="relative z-10 -mt-16 px-4 pb-8 md:-mt-20">
          <FloatingSearchBar />
        </div>
      </section>

      <Section contentClassName="space-y-6">
        {/* Category Tabs */}
        <Suspense fallback={<div className="h-10 animate-pulse rounded-full bg-muted" />}>
          <CategoryTabs />
        </Suspense>

        {/* Promo Carousel */}
        <PromoCarousel />
      </Section>

      {/* Featured Properties */}
      <Section
        title="Properti Unggulan"
        description="Pilihan terbaik dengan rating tinggi dan fasilitas lengkap"
      >
        <PropertyGrid data={data} isPending={isPending} />
      </Section>
    </>
  );
}
