"use client";

import Image from "next/image";

import { Button } from "@/components/ui";
import { Grid3X3 } from "lucide-react";


interface GalleryGridProps {
  images: string[];
  name: string;
  onOpenImage: (index: number) => void;
}

export function GalleryGrid({ images, name, onOpenImage }: GalleryGridProps) {
  return (
    <div className="relative group/gallery hidden md:block">
      <div className="grid grid-cols-4 grid-rows-2 gap-3 h-105 w-full overflow-hidden rounded-2xl">
        {/* Foto Utama Besar */}
        <div className="col-span-2 row-span-2 relative overflow-hidden bg-muted">
          <Button
            onClick={() => onOpenImage(0)}
            className="w-full h-full relative focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary z-10 cursor-pointer"
            aria-label={`Lihat foto utama ${name}`}
          >
            <Image
              src={images[0]}
              alt={`${name} - Foto Utama`}
              fill
              priority
              sizes="(max-width: 1024px) 50vw, 40vw"
              className="object-cover transition-transform duration-500 hover:scale-105"
            />
          </Button>
        </div>

        {/* 4 Foto Pendukung */}
        {images.slice(1, 5).map((img, i) => (
          <div key={i} className="relative overflow-hidden bg-muted">
            <Button
              onClick={() => onOpenImage(i + 1)}
              className="w-full h-full relative focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary z-10 cursor-pointer"
              aria-label={`Lihat foto ${i + 2} dari ${name}`}
            >
              <Image
                src={img}
                alt={`${name} - Foto ${i + 2}`}
                fill
                sizes="20vw"
                className="object-cover transition-transform duration-500 hover:scale-105"
              />
            </Button>
          </div>
        ))}
      </div>

      <Button
        onClick={() => onOpenImage(0)}
        className="absolute bottom-4 right-4 z-20 items-center gap-2 bg-background/90 backdrop-blur-sm border border-border px-4 py-2 rounded-xl text-xs font-bold text-foreground shadow-lg hover:bg-background transition-all active:scale-95 cursor-pointer"
      >
        <Grid3X3 className="h-4 w-4 text-muted-foreground" />
        Lihat Semua {images.length} Foto
      </Button>
    </div>
  );
}