import Image from "next/image";
import * as React from "react";

import { FloatingSearchBar } from "@/features/search-form/floating-search-bar";

export const HeroSection = React.memo(() => {
  return (
    <section className="relative">
      <div className="relative h-105 w-full md:h-130">
        <Image
          src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1600&q=80"
          alt="Luxury accommodation hero"
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-linear-to-b from-foreground/30 via-foreground/20 to-background" />
        <div className="absolute inset-0 flex flex-col items-center justify-center px-4 text-center">
          <h1 className="max-w-3xl text-3xl font-bold text-primary-foreground md:text-5xl">
            Temukan Penginapan Impian Anda
          </h1>
          <p className="mt-4 max-w-xl text-sm text-primary-foreground/90 md:text-lg">
            Hotel, villa, rumah, dan resort premium — semua dalam satu platform
            booking terpercaya.
          </p>
        </div>
      </div>

      <div className="relative z-10 -mt-16 px-4 pb-8 md:-mt-20">
        <FloatingSearchBar />
      </div>
    </section>
  );
});

HeroSection.displayName = "HeroSectionHomePage";
