"use client";

import { Suspense } from "react";
import Image from "next/image";
import { useQuery } from "@tanstack/react-query";
import { FloatingSearchBar } from "@/features/booking/components/floating-search-bar";
import { CategoryTabs } from "@/features/booking/components/category-tabs";
import { PromoCarousel } from "@/features/booking/components/promo-carousel";
import { PropertyCard } from "@/features/listings/components/property-card";
import { PropertyGridSkeleton } from "@/features/listings/components/property-card-skeleton";
import { fetchFeaturedProperties } from "@/services/property-service";

function FeaturedProperties() {
  const { data: properties, isPending } = useQuery({
    queryKey: ["featured-properties"],
    queryFn: fetchFeaturedProperties,
  });

  if (isPending) return <PropertyGridSkeleton count={3} />;

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {properties?.map((property) => (
        <PropertyCard key={property.id} property={property} />
      ))}
    </div>
  );
}

export default function HomePage() {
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

      {/* Category Tabs */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <Suspense fallback={<div className="h-10 animate-pulse rounded-full bg-muted" />}>
          <CategoryTabs />
        </Suspense>
      </section>

      {/* Promo Carousel */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <PromoCarousel />
      </section>

      {/* Featured Properties */}
      <section className="mx-auto max-w-7xl space-y-8 px-4 py-16 sm:px-6 lg:px-8">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Properti Unggulan</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Pilihan terbaik dengan rating tinggi dan fasilitas lengkap
          </p>
        </div>
        <FeaturedProperties />
      </section>
    </>
  );
}
