"use client";

import { useQuery } from "@tanstack/react-query";
import Image from "next/image";
import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { fetchPromoSlides } from "@/services/property-service";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";

export function PromoCarousel() {
  const [current, setCurrent] = useState(0);
  const { data: slides, isPending } = useQuery({
    queryKey: ["promo-slides"],
    queryFn: fetchPromoSlides,
  });

  if (isPending) {
    return <Skeleton className="aspect-[21/9] w-full rounded-2xl" />;
  }

  if (!slides || slides.length === 0) return null;

  const slide = slides[current];

  const prev = () => setCurrent((c) => (c === 0 ? slides.length - 1 : c - 1));
  const next = () => setCurrent((c) => (c === slides.length - 1 ? 0 : c + 1));

  return (
    <div className="relative aspect-[21/9] w-full overflow-hidden rounded-2xl">
      <Image
        src={slide.image}
        alt={slide.title}
        fill
        className="object-cover"
        priority
        sizes="(max-width: 768px) 100vw, 1200px"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-foreground/60 to-transparent" />
      <div className="absolute inset-0 flex flex-col justify-center px-8 md:px-16">
        <h2 className="max-w-lg text-2xl font-bold text-primary-foreground md:text-4xl">
          {slide.title}
        </h2>
        <p className="mt-2 max-w-md text-sm text-primary-foreground/90 md:text-base">
          {slide.subtitle}
        </p>
        <Button className="mt-6 w-fit" variant="secondary">
          {slide.cta}
        </Button>
      </div>

      <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`h-2 rounded-full transition-all duration-200 ${
              i === current ? "w-8 bg-primary-foreground" : "w-2 bg-primary-foreground/50"
            }`}
            aria-label={`Slide ${i + 1}`}
          />
        ))}
      </div>

      <button
        onClick={prev}
        className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full bg-card/90 p-2 text-foreground shadow-sm transition-all duration-200 hover:shadow-md active:scale-95"
        aria-label="Previous slide"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>
      <button
        onClick={next}
        className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full bg-card/90 p-2 text-foreground shadow-sm transition-all duration-200 hover:shadow-md active:scale-95"
        aria-label="Next slide"
      >
        <ChevronRight className="h-5 w-5" />
      </button>
    </div>
  );
}
