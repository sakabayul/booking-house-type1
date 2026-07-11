"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, ShieldCheck } from "lucide-react";

export const HeroSection = React.memo(() => {
  return (
    <section 
      className="relative min-h-150 lg:min-h-177 w-full flex items-center justify-center overflow-hidden border-b border-border py-24 px-4 md:px-8 bg-muted"
      aria-labelledby="hero-title"
    >
      {/* 1. GAMBAR LATAR BELAKANG PENUH (FULL BLEED HERO IMAGE) */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1800&q=80" // Gambar hotel/resort mewah profesional
          alt="Luxury accommodation curated by Stay Booker"
          fill
          priority // Diaktifkan karena komponen ini adalah elemen LCP utama di atas lipatan halaman
          sizes="100vw"
          className="object-cover object-center scale-105 animate-fade-in"
        />
        
        {/* MULTI-LAYER OVERLAY UNTUK AKSESIBILITAS KONTRAS TEKS */}
        {/* Layer 1: Gelap menyeluruh untuk meredam kecerahan gambar */}
        <div className="absolute inset-0 bg-black/30 z-1" />
        {/* Layer 2: Gradasi ke bawah untuk mengunci kedalaman bayangan */}
        <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/30 to-black/40 z-2" />
        {/* Layer 3: Gradasi warna aksen :root lembut di sudut atas */}
        <div className="absolute inset-0 bg-linear-to-br from-primary/20 via-transparent to-transparent z-3 mix-blend-screen" />
      </div>

      {/* 2. KONTEN KOTAK TEKS (DITEMPATKAN DI ATAS GAMBAR LATAR) */}
      <div className="relative z-10 mx-auto max-w-5xl text-center space-y-6 sm:space-y-8">
        
        {/* Badge Standar */}
        <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs md:text-sm font-semibold text-white border border-white/20 backdrop-blur-md shadow-inner w-fit mx-auto select-none">
          <ShieldCheck className="h-4 w-4 text-primary" />
          Standar Kenyamanan & Keamanan Tertinggi
        </div>
        
        {/* Judul Utama H1 */}
        <h1 
          id="hero-title"
          className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl text-white max-w-4xl mx-auto leading-[1.15] drop-shadow-md"
        >
          Mengapa Ribuan Traveler Memilih <span className="text-primary text-glow">Stay Booker</span>?
        </h1>
        
        {/* Sub-Deskripsi */}
        <p className="mx-auto max-w-2xl text-base md:text-lg text-white/80 leading-relaxed font-medium drop-shadow-sm">
          Lebih dari sekadar tempat singgah. Kami mengkurasi akomodasi terbaik dengan jaminan harga transparan, kemudahan pemesanan, dan layanan pelanggan 24/7.
        </p>
        
        {/* Kelompok Aksi Tombol */}
        <div className="pt-4 flex flex-col sm:flex-row justify-center items-center gap-4 max-w-md mx-auto sm:max-w-none">
          <Button 
            size="lg" 
            className="w-full sm:w-auto rounded-full font-bold px-8 h-12 shadow-xl bg-primary text-primary-foreground hover:opacity-95 transition-all active:scale-95"
          >
            <Link className="inline-flex items-center justify-center" href="/listings">
              Mulai Eksplorasi <ArrowRight className="ml-2 h-4 w-4 stroke-[2.5]" />
            </Link>
          </Button>
          
          <Button 
            size="lg" 
            variant="outline" 
            className="w-full sm:w-auto rounded-full font-bold px-8 h-12 border-white/30 text-white bg-white/5 backdrop-blur-sm hover:bg-white/20 hover:text-white shadow-md transition-all active:scale-95"
          >
            <Link href="/contact">Hubungi Tim Kami</Link>
          </Button>
        </div>
        
      </div>
    </section>
  );
});

HeroSection.displayName = "HeroSection";