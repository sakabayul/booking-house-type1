"use client";

import {
  Button, Carousel, CarouselContent, CarouselItem,
  type CarouselApi, Dialog, DialogContent, DialogTitle,
  DialogClose
} from "@/components/ui";

import * as React from "react";
import Image from "next/image";

import { cn } from "@/lib/utils";
import { ChevronLeft, ChevronRight, Grid3X3, X } from "lucide-react";


interface PhotoGalleryProps {
  images: string[];
  name: string;
}

export function PhotoGallery({ images, name }: PhotoGalleryProps) {
  const [isOpen, setIsOpen] = React.useState(false);
  const [mainApi, setMainApi] = React.useState<CarouselApi>();
  const [activeSlide, setActiveSlide] = React.useState(0);

  // Memicu sinkronisasi indeks aktif dari embla carousel ke state thumbnail
  React.useEffect(() => {
    if (!mainApi) return;
    mainApi.scrollTo(activeSlide, true);
    
    mainApi.on("select", () => {
      setActiveSlide(mainApi.selectedScrollSnap());
    });
  }, [mainApi, activeSlide]);

  // Fungsi untuk membuka dialog langsung pada foto tertentu
  const handleOpenToImage = React.useCallback((index: number) => {
    setIsOpen(true);
    setActiveSlide(index);
    // Berikan micro-task delay agar API Embla siap menerima perintah jump
    setTimeout(() => {
      mainApi?.scrollTo(index, true);
    }, 50);
  }, [mainApi]);

  // Fungsi navigasi manual
  const handlePrev = React.useCallback(() => mainApi?.scrollPrev(), [mainApi]);
  const handleNext = React.useCallback(() => mainApi?.scrollNext(), [mainApi]);
  const handleThumbnailClick = React.useCallback((idx: number) => mainApi?.scrollTo(idx), [mainApi]);

  return (
    <>
      {/* =========================================================================
          1. DISPLAY LAYOUT UTAMA (GRID DESKTOP / HIDDEN ON MOBILE)
          ========================================================================= */}
      <div className="relative group/gallery">
        {/* Tampilan Grid Desktop (3 Kolom Asimetris) */}
        <div className="hidden md:grid grid-cols-4 grid-rows-2 gap-3 h-105 w-full overflow-hidden rounded-2xl">
          {/* Foto Utama (Kiri Besar) */}
          <div className="col-span-2 row-span-2 relative overflow-hidden bg-muted">
            <Button
              onClick={() => handleOpenToImage(0)}
              className="w-full h-full relative focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary z-10"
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

          {/* 4 Foto Pendukung (Kanan) */}
          {images.slice(1, 5).map((img, i) => (
            <div key={i} className="relative overflow-hidden bg-muted">
              <Button
                onClick={() => handleOpenToImage(i + 1)}
                className="w-full h-full relative focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary z-10"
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

        {/* Tampilan Mobile Slider Ringan (Block on Mobile / Hidden on Desktop) */}
        <div className="block md:hidden relative aspect-4/3 w-full overflow-hidden rounded-xl bg-muted">
          <Carousel
            setApi={setMainApi}
            className="w-full h-full"
          >
            <CarouselContent className="h-90 ml-0">
              {images.map((img, i) => (
                <CarouselItem key={i} className="h-full pl-0 relative" onClick={() => handleOpenToImage(i)}>
                  <Image
                    src={img}
                    alt={`${name} - Mobile Foto ${i + 1}`}
                    fill
                    sizes="100vw"
                    className="object-cover"
                  />
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
          {/* Badge Indikator Angka di Layar Mobile */}
          <div className="absolute bottom-3 right-3 z-10 bg-black/70 backdrop-blur-md px-3 py-1 rounded-full text-white text-xs font-semibold select-none">
            {activeSlide + 1} / {images.length}
          </div>
        </div>

        {/* BUTTON FLOAT: LIHAT SEMUA FOTO (Hanya muncul di Desktop) */}
        <Button
          onClick={() => handleOpenToImage(0)}
          className="hidden md:flex absolute bottom-4 right-4 z-20 items-center gap-2 bg-background/90 backdrop-blur-sm border border-border px-4 py-2 rounded-xl text-xs font-bold text-foreground shadow-lg hover:bg-background transition-all active:scale-95"
        >
          <Grid3X3 className="h-4 w-4 text-muted-foreground" />
          Lihat Semua {images.length} Foto
        </Button>
      </div>

      {/* =========================================================================
          2. LIGHTBOX DIALOG MODAL DENGAN INTEGRASI CAROUSEL PREMIUM
          ========================================================================= */}
      <Dialog open={isOpen} onOpenChange={setIsOpen} >
        <DialogContent className="max-w-[100vw] h-screen md:max-w-6xl md:h-[95vh] border-0 bg-black/95 md:bg-background md:backdrop-blur-xl p-0 shadow-2xl flex flex-col justify-between overflow-hidden gap-0 rounded-none md:rounded-3xl [&>button]:hidden">
          <DialogTitle className="sr-only">Galeri Foto - {name}</DialogTitle>

          {/* Bar Atas / Header Dialog */}
          <div className="p-4 md:p-6 flex items-center justify-between text-white md:text-foreground border-b border-white/10 md:border-border/60 z-50">
            <div className="space-y-0.5">
              <h3 className="font-bold text-sm md:text-base tracking-tight truncate max-w-xs md:max-w-xl">{name}</h3>
              <p className="text-xs text-white/60 md:text-muted-foreground font-medium">Foto ke {activeSlide + 1} dari {images.length}</p>
            </div>
            <DialogClose className="cursor-pointer h-9 w-9 flex items-center justify-center rounded-full bg-white/10 md:bg-muted text-white md:text-muted-foreground hover:bg-white/20 md:hover:bg-accent hover:text-white md:hover:text-foreground transition-colors focus:outline-none focus:ring-2 focus:ring-primary">
              <X className="h-4 w-4 stroke-[2.5]" />
            </DialogClose>
          </div>

          {/* Area Utama: Viewer Photo Mengambang */}
          <div className="relative flex-1 w-full flex items-center justify-center px-4 md:px-16 group/lightbox">
            
            {/* Tombol Navigasi Kiri Absolut */}
            <Button
              onClick={handlePrev}
              disabled={activeSlide === 0}
              className="absolute left-4 z-50 h-11 w-11 hidden md:flex items-center justify-center rounded-full bg-background/80 border border-border text-foreground shadow-xl transition-all hover:bg-background disabled:opacity-0 disabled:pointer-events-none active:scale-90"
              aria-label="Foto sebelumnya"
            >
              <ChevronLeft className="h-6 w-6 stroke-[2.5]" />
            </Button>

            {/* Slider Content */}
            <div className="w-full h-full max-h-[50vh] md:max-h-[70vh] relative">
              <Carousel
                setApi={setMainApi}
                className="w-full h-full"
                opts={{ loop: false }}
              >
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

            {/* Tombol Navigasi Kanan Absolut */}
            <Button
              onClick={handleNext}
              disabled={activeSlide === images.length - 1}
              className="absolute right-4 z-50 h-11 w-11 hidden md:flex items-center justify-center rounded-full bg-background/80 border border-border text-foreground shadow-xl transition-all hover:bg-background disabled:opacity-0 disabled:pointer-events-none active:scale-90"
              aria-label="Foto selanjutnya"
            >
              <ChevronRight className="h-6 w-6 stroke-[2.5]" />
            </Button>
          </div>

          {/* Bar Bawah: Galeri Thumbnail Sinkron (Hanya Tampil di Desktop) */}
          <div className="hidden md:block p-6 bg-muted/30 border-t border-border/60">
            <div className="flex items-center justify-center gap-2 overflow-x-auto max-w-full py-1 no-scrollbar">
              {images.map((img, i) => (
                <Button
                  key={i}
                  onClick={() => handleThumbnailClick(i)}
                  className={cn(
                    "relative h-14 w-20 shrink-0 overflow-hidden rounded-xl border-2 transition-all duration-200 focus:outline-none",
                    activeSlide === i 
                      ? "border-primary scale-105 shadow-md opacity-100" 
                      : "border-transparent opacity-40 hover:opacity-100 hover:scale-102",
                  )}
                  aria-label={`Beralih ke foto ke ${i + 1}`}
                >
                  <Image 
                    src={img} 
                    alt="" 
                    fill 
                    className="object-cover" 
                    sizes="80px" 
                  />
                </Button>
              ))}
            </div>
          </div>

        </DialogContent>
      </Dialog>
    </>
  );
}