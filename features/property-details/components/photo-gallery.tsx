"use client";

import * as React from "react";

import { GalleryGrid } from "./photo-gallery/GalleryGrid";
import { MobileGallery } from "./photo-gallery/MobileGallery";
import { GalleryLightbox } from "./photo-gallery/GalleryLightbox";
import type { CarouselApi } from "@/components/ui";


interface PhotoGalleryProps {
  images: string[];
  name: string;
}

export function PhotoGallery({ images, name }: PhotoGalleryProps) {
  const [isOpen, setIsOpen] = React.useState(false);

  const [mobileActiveSlide, setMobileActiveSlide] = React.useState(0);
  const [dialogActiveSlide, setDialogActiveSlide] = React.useState(0);

  const [mobileApi, setMobileApi] = React.useState<CarouselApi>();
  const [dialogApi, setDialogApi] = React.useState<CarouselApi>();

  const initialSlideRef = React.useRef(0);

  // Memicu lompatan slide awal saat modal baru terbuka
  React.useEffect(() => {
    if (!dialogApi || !isOpen) return;
    dialogApi.scrollTo(initialSlideRef.current, true);
  }, [dialogApi, isOpen]);

  // Sinkronisasi Indeks Mobile Carousel
  React.useEffect(() => {
    if (!mobileApi) return;
    const onSelect = () => setMobileActiveSlide(mobileApi.selectedScrollSnap());
    mobileApi.on("select", onSelect);
    return () => { mobileApi.off("select", onSelect); };
  }, [mobileApi]);

  // Sinkronisasi Indeks Dialog Carousel
  React.useEffect(() => {
    if (!dialogApi) return;
    const onSelect = () => setDialogActiveSlide(dialogApi.selectedScrollSnap());
    dialogApi.on("select", onSelect);
    return () => { dialogApi.off("select", onSelect); };
  }, [dialogApi]);

  const handleOpenToImage = React.useCallback((index: number) => {
    initialSlideRef.current = index;
    setDialogActiveSlide(index);
    setIsOpen(true);
  }, []);

  const handlePrev = React.useCallback(() => dialogApi?.scrollPrev(), [dialogApi]);
  const handleNext = React.useCallback(() => dialogApi?.scrollNext(), [dialogApi]);
  const handleThumbnailClick = React.useCallback((i: number) => dialogApi?.scrollTo(i), [dialogApi]);

  return (
    <>
      {/* Tampilan Grid (Desktop) */}
      <GalleryGrid 
        images={images} 
        name={name} 
        onOpenImage={handleOpenToImage} 
      />

      {/* Tampilan Slider (Mobile) */}
      <MobileGallery 
        images={images} 
        name={name} 
        activeSlide={mobileActiveSlide} 
        setMobileApi={setMobileApi} 
        onOpenImage={handleOpenToImage} 
      />

      {/* Modal Lightbox Popup (Global) */}
      <GalleryLightbox 
        isOpen={isOpen}
        onOpenChange={setIsOpen}
        images={images}
        name={name}
        activeSlide={dialogActiveSlide}
        setDialogApi={setDialogApi}
        onPrev={handlePrev}
        onNext={handleNext}
        onThumbnailClick={handleThumbnailClick}
      />
    </>
  );
}