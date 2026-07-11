"use client";

import * as React from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Users, ArrowDown } from "lucide-react";

export const CommunityHero = React.memo(() => {
  const scrollToContent = React.useCallback(() => {
    const nextSection = document.getElementById("experiences");
    nextSection?.scrollIntoView({ behavior: "smooth" });
  }, []);

  return (
    <section 
      className="relative overflow-hidden bg-background py-16 lg:py-24 border-b border-border"
      aria-labelledby="community-hero-heading"
    >
      {/* Efek Gradasi Latar Belakang Terikat dengan Variabel Global :root */}
      <div className="absolute inset-0 bg-linear-to-tr from-primary/5 via-transparent to-background -z-10" />
      
      <div className="mx-auto max-w-7xl px-4 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* KOLOM KIRI: TEKS & CALL TO ACTION (6/12) */}
        <div className="lg:col-span-7 space-y-6 text-left flex flex-col items-start">
          <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-sm font-semibold text-primary">
            <Users className="h-4 w-4" />
            Tempat Berbagi Cerita & Inspirasi
          </div>
          
          <h1 
            id="community-hero-heading"
            className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl text-foreground leading-[1.15]"
          >
            Terhubung dengan Komunitas <span className="text-primary">Stay Booker</span>
          </h1>
          
          <p className="text-base md:text-lg text-muted-foreground leading-relaxed max-w-2xl">
            Temukan pengalaman autentik, ikuti acara eksklusif, nikmati keuntungan khusus member, dan perluas jaringan Anda bersama traveler dari seluruh belahan dunia.
          </p>
          
          <div className="pt-2 w-full sm:w-auto">
            <Button 
              onClick={scrollToContent} 
              size="lg" 
              className="w-full sm:w-auto rounded-full font-semibold px-8 h-12 shadow-md gap-2 transition-all active:scale-95"
            >
              Jelajahi Komunitas <ArrowDown className="h-4 w-4 animate-bounce" />
            </Button>
          </div>
        </div>

        {/* KOLOM KANAN: GAMBAR HERO INTERAKTIF (5/12) */}
        <div className="lg:col-span-5 relative w-full aspect-square sm:aspect-video lg:aspect-square">
          <div className="absolute inset-0 rounded-3xl overflow-hidden border border-border shadow-2xl bg-muted group">
            <Image
              src="https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=1000&q=80" // Gambar bernuansa komunitas, kolaborasi, dan traveler ceria
              alt="Anggota komunitas Stay Booker berkumpul dan berbagi cerita"
              fill
              priority // Sangat krusial untuk LCP di atas lipatan halaman utama
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 40vw, 35vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
            {/* Soft Vignette Overlay agar warna menyatu dengan border */}
            <div className="absolute inset-0 bg-linear-to-t from-black/20 via-transparent to-transparent pointer-events-none" />
          </div>

          {/* Aksesoris Ornamen Geometris untuk Sentuhan Operasional Profesional */}
          <div className="absolute -bottom-4 -left-4 w-24 h-24 bg-primary/10 rounded-2xl -z-10 blur-xl" />
          <div className="absolute -top-4 -right-4 w-32 h-32 bg-accent/20 rounded-full -z-10 blur-2xl" />
        </div>

      </div>
    </section>
  );
});

CommunityHero.displayName = "CommunityHero";