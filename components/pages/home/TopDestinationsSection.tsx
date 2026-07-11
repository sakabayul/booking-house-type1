"use client";

import Link from "next/link";
import Image from "next/image";
import * as React from "react";

import { Compass, ArrowUpRight } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";


// Data destinasi dipisahkan agar mudah di-maintenance atau ditarik dari API (Scalable)
const DESTINATIONS = [
  {
    slug: "bali",
    name: "Bali",
    propertiesCount: 1420,
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800&q=80",
    gridClass: "md:col-span-2 md:row-span-2 h-[340px] md:h-full",
  },
  {
    slug: "jakarta",
    name: "Jakarta",
    propertiesCount: 850,
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80",
    gridClass: "md:col-span-1 md:row-span-1 h-[240px] md:h-auto",
  },
  {
    slug: "bandung",
    name: "Bandung",
    propertiesCount: 620,
    image: "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=800&q=80",
    gridClass: "md:col-span-1 md:row-span-1 h-[240px] md:h-auto",
  },
  {
    slug: "yogyakarta",
    name: "Yogyakarta",
    propertiesCount: 540,
    image: "https://images.unsplash.com/photo-1604999333679-b86d54738315?w=800&q=80",
    gridClass: "md:col-span-2 md:row-span-1 h-[240px] md:h-auto",
  },
];

export const TopDestinationsSection = React.memo(() => {
  return (
    <section 
      className="py-16 sm:py-24 bg-background"
      aria-labelledby="top-destinations-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-12">
        
        {/* =========================================================================
            1. HEADER SECTION (Responsive & UX Dynamic)
            ========================================================================= */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div className="space-y-3 max-w-xl">
            <div 
              className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-primary bg-primary/10 px-3.5 py-1.5 rounded-full"
              role="presentation"
            >
              <Compass className="h-3.5 w-3.5 animate-spin-slow" />
              Eksplorasi Indonesia
            </div>
            <h2 
              id="top-destinations-heading"
              className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl"
            >
              Destinasi Terpopuler
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              Temukan akomodasi terbaik di lokasi-lokasi favorit yang paling sering dikunjungi oleh wisatawan.
            </p>
          </div>

          <Button 
            variant="outline" 
            className="rounded-xl font-semibold border-border hover:bg-accent text-xs sm:text-sm self-start sm:self-auto px-5 py-5 shadow-xs cursor-pointer transition-all active:scale-98"
          >
            <Link href="/listings">Lihat Semua Kota</Link>
          </Button>
        </div>

        {/* =========================================================================
            2. VISUAL BENTO GRID DISPLAY (Responsive & Performance Optimized)
            ========================================================================= */}
        <div className="grid gap-4 grid-cols-1 md:grid-cols-4 md:grid-rows-2 md:h-125">
          {DESTINATIONS.map((dest) => (
            <Card 
              key={dest.slug}
              className={`${dest.gridClass} group relative overflow-hidden rounded-2xl border-0 bg-muted shadow-xs transform-gpu`}
            >
              {/* Gambar Latar dengan optimasi Next.js Image Component */}
              <Image
                src={dest.image}
                alt={`Jelajahi properti di ${dest.name}`}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105 pointer-events-none"
              />

              {/* Lapisan Overlay Gradien Gelap Ganda untuk Keterbacaan Teks Maksimal */}
              <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/30 to-transparent z-10 transition-opacity duration-300 group-hover:opacity-90" />

              {/* Konten Teks & Tombol Navigasi */}
              <div className="absolute inset-0 z-20 flex flex-col justify-end p-6 text-white">
                <div className="flex items-end justify-between gap-4">
                  <div className="space-y-1">
                    <h3 className="text-xl font-extrabold tracking-tight text-white md:text-2xl">
                      {dest.name}
                    </h3>
                    <p className="text-xs font-medium text-white/80 tracking-wide">
                      {dest.propertiesCount.toLocaleString("id-ID")} Properti Tersedia
                    </p>
                  </div>

                  {/* Tombol Mikro Interaktif Pojok Kanan Bawah */}
                  <div 
                    className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 backdrop-blur-md text-white border border-white/20 opacity-0 md:opacity-100 translate-y-2 md:translate-y-4 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-transparent shadow-md"
                    aria-hidden="true"
                  >
                    <ArrowUpRight className="h-4 w-4 stroke-[2.5]" />
                  </div>
                </div>
              </div>

              {/* Tautan Anchor Semantik Menutupi Seluruh Kartu */}
              <Link 
                href={`/listings?location=${encodeURIComponent(dest.name)}`}
                className="absolute inset-0 z-30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-2xl"
                aria-label={`Lihat daftar akomodasi premium di kota ${dest.name}`}
              />
            </Card>
          ))}
        </div>

      </div>
    </section>
  );
});

TopDestinationsSection.displayName = "TopDestinationsSection";