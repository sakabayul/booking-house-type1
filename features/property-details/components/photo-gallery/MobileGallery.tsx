"use client";

import Image from "next/image";

import { Carousel, CarouselContent, CarouselItem, type CarouselApi } from "@/components/ui";


interface MobileGalleryProps {
  images: string[];
  name: string;
  activeSlide: number;
  setMobileApi: (api: CarouselApi) => void;
  onOpenImage: (index: number) => void;
}

export function MobileGallery({ images, name, activeSlide, setMobileApi, onOpenImage }: MobileGalleryProps) {
  return (
    <div className="block md:hidden relative aspect-4/3 w-full overflow-hidden rounded-xl bg-muted">
      <Carousel setApi={setMobileApi} className="w-full h-full">
        <CarouselContent className="h-90 ml-0">
          {images.map((img, i) => (
            <CarouselItem key={i} className="h-full pl-0 relative" onClick={() => onOpenImage(i)}>
              <Image
                src={img}
                alt={`${name} - Mobile Foto ${i + 1}`}
                fill
                sizes="100vw"
                className="object-cover cursor-pointer"
              />
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
      <div className="absolute bottom-3 right-3 z-10 bg-black/70 backdrop-blur-md px-3 py-1 rounded-full text-white text-xs font-semibold select-none">
        {activeSlide + 1} / {images.length}
      </div>
    </div>
  );
}