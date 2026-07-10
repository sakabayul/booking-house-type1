"use client";

import * as React from "react";
import Image from "next/image";
import { MapPin } from "lucide-react";

export const LocationHero = React.memo(() => {
  return (
    <section 
      className="relative w-full h-95 md:h-150 flex items-center justify-start overflow-hidden bg-muted"
      aria-labelledby="hero-heading"
    >
      {/* 1. Gambar Latar Belakang (Optimized) */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=1600&q=80" // Gambar bernuansa destinasi nusantara/eksotis
          alt="Eksplorasi Destinasi Stay Booker"
          fill
          priority // Di-set true karena ini elemen LCP di atas lipatan halaman
          sizes="100vw"
          className="object-cover"
        />
        {/* Overlay Gradasi menggunakan variabel warna gelap :root ter-artikulasi */}
        <div className="absolute inset-0 bg-linear-to-r from-black/85 via-black/50 to-transparent" />
        <div className="absolute inset-0 bg-linear-to-t from-black/40 via-transparent to-transparent" />
      </div>

      {/* 2. Konten Teks Hero */}
      <div className="relative z-10 max-w-3xl px-6 md:px-12 space-y-4 text-white select-none">
        <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-primary-foreground bg-primary px-3 py-1 rounded-full border border-primary/20 shadow-sm w-fit">
          <MapPin className="h-3 w-3 stroke-[2.5]" />
          Destinasi Pilihan
        </div>
        
        <h1 
          id="hero-heading" 
          className="text-3xl md:text-5xl font-black tracking-tight text-white leading-[1.15] drop-shadow-sm"
        >
          Eksplorasi Berdasarkan <br className="hidden md:inline" /> Wilayah Terkurasi
        </h1>
        
        <p className="text-sm md:text-base text-white/80 max-w-xl leading-relaxed font-medium drop-shadow-sm">
          Temukan tempat menginap terbaik dari kota-kota besar hingga area tersembunyi yang eksotis di seluruh nusantara. Nikmati jaminan kenyamanan standar Stay Booker.
        </p>
      </div>
    </section>
  );
});

LocationHero.displayName = "LocationHero";