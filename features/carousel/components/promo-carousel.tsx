"use client";

import Image from "next/image";
import Autoplay from "embla-carousel-autoplay";
import * as React from "react";

import {
  Button, Carousel, CarouselContent, CarouselItem,
  CarouselNext, CarouselPrevious, Skeleton,
  type CarouselApi,
} from "@/components/ui";

import { usePromoCarousel } from "../hooks/useCarousel"


export function PromoCarousel() {
  const [api, setApi] = React.useState<CarouselApi>();
  const [current, setCurrent] = React.useState(0);
  const [count, setCount] = React.useState(0);
  const {data: slides = [], isPending} = usePromoCarousel();


  // Sinkronisasi state internal dengan API Embla Carousel
  React.useEffect(() => {
    if (!api) return;

    // Fungsi untuk memperbarui jumlah item dan index aktif saat ini
    const onInitOrSelect = () => {
      setCount(api.scrollSnapList().length);
      setCurrent(api.selectedScrollSnap());
    };

    // Jalankan pertama kali saat api siap
    onInitOrSelect();

    // Dengarkan event dari embla ketika slide dipilih atau di-inisialisasi ulang
    api.on("select", onInitOrSelect);
    api.on("reInit", onInitOrSelect);

    // Fungsi pembersihan (cleanup) untuk mencegah kebocoran memori (memory leak)
    return () => {
      api.off("select", onInitOrSelect);
      api.off("reInit", onInitOrSelect);
    };
  }, [api]);

  // Loading State dengan Skeleton Responsif
  if (isPending) {
    return (
      <div className="w-full px-4 md:px-0">
        <Skeleton className="aspect-[4/3] w-full rounded-2xl sm:aspect-[16/7] md:aspect-[21/9]" />
      </div>
    );
  }

  if (!slides || slides.length === 0) return null;

  return (
    <div className="w-full" aria-label="Promosi dan Penawaran Properti">
      <Carousel
        setApi={setApi}
        plugins={[
          Autoplay({
            delay: 5000,
            stopOnInteraction: false,
            stopOnMouseEnter: true
          }),
        ]}
        className="relative w-full overflow-hidden rounded-2xl border border-border bg-card shadow-sm"
        opts={{
          loop: true,
          align: "start",
        }}
      >
        <CarouselContent className="-ml-0">
          {slides.map((slide, index) => (
            <CarouselItem key={slide.id || index} className="pl-0 relative w-full">
              {/* 
                Aspek Rasio Dinamis: 
                - Mobile: 4/3 agar teks konten vertikal tidak menutupi gambar/terpotong.
                - Desktop: Gradual naik ke 16/7 lalu 21/9.
              */}
              <div className="relative aspect-[4/3] w-full sm:aspect-[16/7] md:aspect-[21/9]">
                
                {/* Image Optimization */}
                <Image
                  src={slide.image}
                  alt={slide.title}
                  fill
                  className="object-cover object-center"
                  priority={index === 0} // Hanya slide pertama yang di-prioritaskan (LCP Optimization)
                  loading={index === 0 ? "eager" : "lazy"}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 90vw, 1200px"
                />

                {/* Overlay Gradient Terarah menggunakan CSS Variables */}
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/40 to-transparent md:bg-gradient-to-r md:from-background/90 md:via-background/50 md:to-transparent" />

                {/* Konten Text Box */}
                <div className="absolute inset-0 flex flex-col justify-end p-6 sm:p-10 md:justify-center md:px-16 lg:px-20">
                  <div className="max-w-xl space-y-2 md:space-y-4">
                    <h2 className="text-xl font-bold tracking-tight text-foreground sm:text-3xl md:text-4xl lg:text-5xl">
                      {slide.title}
                    </h2>
                    <p className="text-xs text-muted-foreground sm:text-sm md:text-base lg:text-lg max-w-md line-clamp-2 sm:line-clamp-none">
                      {slide.subtitle}
                    </p>
                    <div className="pt-2 sm:pt-4">
                      <Button 
                        size="sm"
                        className="sm:h-10 sm:px-4 sm:py-2 text-xs sm:text-sm shadow-sm transition-transform active:scale-95"
                      >
                        {slide.cta}
                      </Button>
                    </div>
                  </div>
                </div>

              </div>
            </CarouselItem>
          ))}
        </CarouselContent>

        {/* 
          Navigasi Panah (Desktop Only):
          Menggunakan shadcn variant yang secara otomatis mengikuti gaya :root CSS kamu.
        */}
        <div className="hidden md:block">
          <CarouselPrevious className="absolute left-4 top-1/2 -translate-y-1/2 opacity-0 transition-opacity duration-300 group-hover:opacity-100 hover:bg-accent focus-visible:opacity-100" />
          <CarouselNext className="absolute right-4 top-1/2 -translate-y-1/2 opacity-0 transition-opacity duration-300 group-hover:opacity-100 hover:bg-accent focus-visible:opacity-100" />
        </div>

        {/* 
          Indikator Dots / Pagination (Mobile & Desktop):
          Aksesibel dengan ARIA states.
        */}
        <div 
          className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2 z-10 bg-background/40 backdrop-blur-sm px-3 py-1.5 rounded-full border border-border/40"
          role="tablist"
          aria-label="Pilih slide penawaran"
        >
          {Array.from({ length: count }).map((_, i) => (
            <Button
              key={i}
              role="tab"
              aria-selected={i === current}
              aria-label={`Buka slide ke ${i + 1}`}
              onClick={() => api?.scrollTo(i)}
              className={`h-2 rounded-full transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary ${
                i === current 
                  ? "w-6 bg-primary" 
                  : "w-2 bg-muted-foreground/40 hover:bg-muted-foreground/70"
              }`}
            />
          ))}
        </div>
      </Carousel>
    </div>
  );
}