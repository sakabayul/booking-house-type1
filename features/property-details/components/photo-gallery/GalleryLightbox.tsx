"use client";

import Image from "next/image";

import { 
  Button, Carousel, CarouselContent, CarouselItem, 
  Dialog, DialogContent, DialogTitle, DialogClose,
  type CarouselApi,
} from "@/components/ui";

import { cn } from "@/utils";
import { ChevronLeft, ChevronRight, X } from "lucide-react";


interface GalleryLightboxProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  images: string[];
  name: string;
  activeSlide: number;
  setDialogApi: (api: CarouselApi) => void;
  onPrev: () => void;
  onNext: () => void;
  onThumbnailClick: (index: number) => void;
}

export function GalleryLightbox({
  isOpen,
  onOpenChange,
  images,
  name,
  activeSlide,
  setDialogApi,
  onPrev,
  onNext,
  onThumbnailClick,
}: GalleryLightboxProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-[100vw] h-screen md:max-w-6xl md:h-[95vh] border-0 bg-black/95 md:bg-background md:backdrop-blur-xl p-0 shadow-2xl flex flex-col justify-between overflow-hidden gap-0 rounded-none md:rounded-3xl [&>button]:hidden">
        <DialogTitle className="sr-only">Galeri Foto - {name}</DialogTitle>

        {/* Top Header Bar */}
        <div className="p-4 md:p-6 flex items-center justify-between text-white md:text-foreground border-b border-white/10 md:border-border/60 z-50">
          <div className="space-y-0.5">
            <h3 className="font-bold text-sm md:text-base tracking-tight truncate max-w-xs md:max-w-xl">{name}</h3>
            <p className="text-xs text-white/60 md:text-muted-foreground font-medium">Foto ke {activeSlide + 1} dari {images.length}</p>
          </div>
          <DialogClose className="cursor-pointer h-9 w-9 flex items-center justify-center rounded-full bg-white/10 md:bg-muted text-white md:text-muted-foreground hover:bg-white/20 md:hover:bg-accent hover:text-white md:hover:text-foreground transition-colors focus:outline-none focus:ring-2 focus:ring-primary">
            <X className="h-4 w-4 stroke-[2.5]" />
          </DialogClose>
        </div>

        {/* Main Content Carousel */}
        <div className="relative flex-1 w-full flex items-center justify-center px-4 md:px-16 group/lightbox">
          <Button
            onClick={onPrev}
            disabled={activeSlide === 0}
            className="absolute left-4 z-50 h-11 w-11 hidden md:flex items-center justify-center rounded-full bg-background/80 border border-border text-foreground shadow-xl transition-all hover:bg-background disabled:opacity-0 disabled:pointer-events-none active:scale-90 cursor-pointer"
            aria-label="Foto sebelumnya"
          >
            <ChevronLeft className="h-6 w-6 stroke-[2.5]" />
          </Button>

          <div className="w-full h-full max-h-[50vh] md:max-h-[70vh] relative">
            <Carousel setApi={setDialogApi} className="w-full h-full" opts={{ loop: false }}>
              <CarouselContent className="h-full ml-0">
                {images.map((img, i) => (
                  <CarouselItem key={i} className="h-full pl-0 relative flex items-center justify-center">
                    <div className="relative w-full h-[50vh] md:h-[70vh]">
                      <Image
                        src={img}
                        alt={`${name} - Preview ${i + 1}`}
                        fill
                        sizes="(max-width: 1280px) 90vw, 80vw"
                        className="cursor-pointer object-contain"
                        priority={i === activeSlide}
                      />
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
            </Carousel>
          </div>

          <Button
            onClick={onNext}
            disabled={activeSlide === images.length - 1}
            className="absolute right-4 z-50 h-11 w-11 hidden md:flex items-center justify-center rounded-full bg-background/80 border border-border text-foreground shadow-xl transition-all hover:bg-background disabled:opacity-0 disabled:pointer-events-none active:scale-90 cursor-pointer"
            aria-label="Foto selanjutnya"
          >
            <ChevronRight className="h-6 w-6 stroke-[2.5]" />
          </Button>
        </div>

        {/* Bottom Thumbnail Bar */}
        <div className="hidden md:block p-6 bg-muted/30 border-t border-border/60">
          <div className="flex items-center justify-center gap-2 overflow-x-auto max-w-full py-1 no-scrollbar">
            {images.map((img, i) => (
              <Button
                key={i}
                onClick={() => onThumbnailClick(i)}
                className={cn(
                  "relative h-14 w-20 shrink-0 overflow-hidden rounded-xl border-2 transition-all duration-200 focus:outline-none cursor-pointer",
                  activeSlide === i 
                    ? "border-primary scale-105 shadow-md opacity-100" 
                    : "border-transparent opacity-40 hover:opacity-100 hover:scale-102",
                )}
                aria-label={`Beralih ke foto ke ${i + 1}`}
              >
                <Image src={img} alt="" fill className="object-cover" sizes="80px" />
              </Button>
            ))}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}