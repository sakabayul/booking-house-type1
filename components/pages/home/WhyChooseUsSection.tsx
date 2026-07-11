"use client";

import * as React from "react";
import { ShieldCheck, Headphones, BadgePercent, Sparkles, Home } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

// Struktur data dipisahkan agar mudah ditambah/dikurangi di masa depan (Scalable)
const CORE_VALUES = [
  {
    icon: ShieldCheck,
    title: "Transaksi 100% Aman",
    desc: "Sistem enkripsi end-to-end terverifikasi menjamin keamanan mutlak seluruh data finansial dan dana reservasi properti Anda.",
  },
  {
    icon: Headphones,
    title: "Layanan Pelanggan 24/7",
    desc: "Tim suport profesional kami siap mendampingi dan memberikan solusi instan untuk kendala check-in atau pembatalan Anda kapan saja.",
  },
  {
    icon: BadgePercent,
    title: "Garansi Harga Terbaik",
    desc: "Kami bermitra langsung dengan pemilik properti. Menemukan penawaran dengan fasilitas serupa yang lebih murah? Kami ganti selisihnya.",
  },
  {
    icon: Home,
    title: "Properti Terverifikasi",
    desc: "Setiap hotel, villa, dan resort telah melalui inspeksi fisik ketat oleh tim kami untuk memastikan kesesuaian foto dengan kondisi asli.",
  },
];

export const WhyChooseUsSection = React.memo(() => {
  return (
    <section 
      className="bg-muted/40 py-16 sm:py-24 border-y border-border/60"
      aria-labelledby="why-choose-us-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12 sm:space-y-16">
        
        {/* =========================================================================
            1. HEADER SECTION (A11y & SEO Friendly)
            ========================================================================= */}
        <div className="flex flex-col items-center text-center space-y-4 max-w-3xl mx-auto">
          <div 
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-primary bg-primary/10 px-3.5 py-1.5 rounded-full"
            role="presentation"
          >
            <Sparkles className="h-3.5 w-3.5 fill-primary/20" />
            Kenapa Memilih Kami
          </div>
          
          <h2 
            id="why-choose-us-heading"
            className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl lg:text-5xl"
          >
            Komitmen Kami untuk Kenyamanan Anda
          </h2>
          
          <p className="text-sm sm:text-base text-muted-foreground max-w-2xl leading-relaxed">
            Kami menggabungkan teknologi mutakhir dengan kurasi properti premium untuk menghadirkan pengalaman sewa dan booking akomodasi terbaik.
          </p>
        </div>

        {/* =========================================================================
            2. GRID DISPLAY VALUES (Card Shadcn/ui & Responsive Layout)
            ========================================================================= */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 items-stretch">
          {CORE_VALUES.map((item, index) => {
            const IconComponent = item.icon;
            
            return (
              <Card 
                key={index}
                className="group relative flex flex-col bg-card border border-border/60 rounded-2xl shadow-xs transition-all duration-300 hover:border-primary/30 hover:shadow-md hover:-translate-y-1"
              >
                {/* Dekorasi Aksen Hover Halus */}
                <div className="absolute inset-x-0 top-0 h-1 rounded-t-2xl bg-primary scale-x-0 transition-transform duration-300 group-hover:scale-x-100" />
                
                <CardHeader className="space-y-4 pt-6 px-6 pb-2">
                  {/* Container Ikon dengan Warna :root Global via Tailwind */}
                  <div 
                    className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground shrink-0"
                    aria-hidden="true"
                  >
                    <IconComponent className="h-6 w-6 stroke-[2.2]" />
                  </div>
                  
                  <CardTitle className="text-lg font-bold text-foreground tracking-tight">
                    {item.title}
                  </CardTitle>
                </CardHeader>

                <CardContent className="flex-1 px-6 pb-6 pt-0">
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed font-normal">
                    {item.desc}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>

      </div>
    </section>
  );
});

WhyChooseUsSection.displayName = "WhyChooseUsSection";