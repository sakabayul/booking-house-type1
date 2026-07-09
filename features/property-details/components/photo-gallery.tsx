"use client";

import Image from "next/image";
import { useState } from "react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { cn } from "@/utils/utils";

interface PhotoGalleryProps {
  images: string[];
  name: string;
}

export function PhotoGallery({ images, name }: PhotoGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  return (
    <>
      <div className="grid gap-2 md:grid-cols-4 md:grid-rows-2">
        <button
          onClick={() => setSelectedIndex(0)}
          className="relative aspect-[4/3] overflow-hidden rounded-2xl md:col-span-2 md:row-span-2 md:aspect-auto md:min-h-[400px]"
        >
          <Image
            src={images[0]}
            alt={`${name} - foto utama`}
            fill
            className="object-cover transition-transform duration-300 hover:scale-105"
            priority
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </button>
        {images.slice(1, 5).map((img, i) => (
          <button
            key={i}
            onClick={() => setSelectedIndex(i + 1)}
            className="relative hidden aspect-[4/3] overflow-hidden rounded-2xl md:block"
          >
            <Image
              src={img}
              alt={`${name} - foto ${i + 2}`}
              fill
              className="object-cover transition-transform duration-300 hover:scale-105"
              sizes="25vw"
            />
          </button>
        ))}
      </div>

      <Dialog open={selectedIndex !== null} onOpenChange={() => setSelectedIndex(null)}>
        <DialogContent className="max-w-5xl border-0 bg-transparent p-0 shadow-none">
          <DialogTitle className="sr-only">{name} - Galeri Foto</DialogTitle>
          {selectedIndex !== null && (
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl">
              <Image
                src={images[selectedIndex]}
                alt={`${name} - foto ${selectedIndex + 1}`}
                fill
                className="object-contain"
                sizes="90vw"
              />
            </div>
          )}
          <div className="mt-4 flex justify-center gap-2">
            {images.map((img, i) => (
              <button
                key={i}
                onClick={() => setSelectedIndex(i)}
                className={cn(
                  "relative h-16 w-20 overflow-hidden rounded-lg border-2 transition-all duration-200",
                  selectedIndex === i ? "border-primary" : "border-transparent opacity-70 hover:opacity-100",
                )}
              >
                <Image src={img} alt="" fill className="object-cover" sizes="80px" />
              </button>
            ))}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
