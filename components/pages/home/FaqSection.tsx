"use client";

import * as React from "react";
import { HelpCircle } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

// Data pertanyaan yang sering diajukan (Scalable & mudah dimaintain)
const FAQ_DATA = [
  {
    id: "faq-1",
    question: "Bagaimana cara melakukan pembatalan pesanan akomodasi?",
    answer: "Kebijakan pembatalan bergantung pada masing-masing properti. Anda dapat melihat detail aturan pembatalan pada kartu properti sebelum melakukan booking, atau melalui menu 'Pesanan Saya' setelah transaksi berhasil.",
  },
  {
    id: "faq-2",
    question: "Apakah ada biaya tambahan saat melakukan check-in?",
    answer: "Harga yang tertera di platform kami adalah harga final. Namun, beberapa properti/resort tertentu menerapkan kebijakan deposit jaminan fisik yang akan dikembalikan 100% secara tunai saat Anda melakukan check-out.",
  },
  {
    id: "faq-3",
    question: "Metode pembayaran apa saja yang didukung oleh platform?",
    answer: "Kami mendukung berbagai metode pembayaran aman instan terverifikasi meliputi Transfer Bank (Virtual Account), Kartu Kredit (Visa/Mastercard), Dompet Digital (Gopay, ShopeePay, Dana), serta pembayaran gerai ritel rekanan.",
  },
  {
    id: "faq-4",
    question: "Bagaimana cara memastikan akomodasi yang saya pilih sesuai foto?",
    answer: "Setiap properti yang terdaftar wajib melalui tahap inspeksi fisik dan verifikasi dokumen oleh tim kurator internal kami. Selain itu, Anda dapat memvalidasi kondisi terkini melalui ulasan pengguna berlogo 'Tamu Terverifikasi'.",
  },
  {
    id: "faq-5",
    question: "Apakah saya bisa melakukan check-in lebih awal (Early Check-In)?",
    answer: "Permintaan check-in lebih awal dapat diajukan melalui kolom catatan saat pemesanan atau menghubungi pemilik properti secara langsung. Kebijakan ini bergantung pada ketersediaan kamar kosong pada hari H dan kemungkinan dikenakan biaya operasional tambahan.",
  }
];

export const FaqSection = React.memo(() => {
  // BEST SEO: Injeksi Struktur Data FAQPage agar Google menampilkan Rich Snippets di hasil pencarian
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": FAQ_DATA.map((faq) => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer,
      },
    })),
  };

  return (
    <section 
      className="py-16 sm:py-24 bg-background"
      aria-labelledby="faq-heading"
    >
      {/* Script SEO Google Crawler */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* =========================================================================
            1. HEADER SECTION (A11y & Content Strategy)
            ========================================================================= */}
        <div className="flex flex-col items-center text-center space-y-3">
          <div 
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-primary bg-primary/10 px-3.5 py-1.5 rounded-full"
            role="presentation"
          >
            <HelpCircle className="h-3.5 w-3.5 text-primary" />
            Pusat Bantuan
          </div>
          <h2 
            id="faq-heading"
            className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl"
          >
            Pertanyaan yang Sering Diajukan
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground max-w-xl leading-relaxed">
            Punya pertanyaan seputar reservasi, sistem pembayaran, atau kebijakan akomodasi? Temukan jawaban instan Anda di bawah ini.
          </p>
        </div>

        {/* =========================================================================
            2. ACCORDION DISPLAY (Shadcn/ui Radix UI Wrapper)
            ========================================================================= */}
        <Accordion className="w-full space-y-3.5">
          {FAQ_DATA.map((faq) => (
            <AccordionItem 
              key={faq.id} 
              value={faq.id}
              className="border border-border/60 bg-card rounded-2xl px-5 sm:px-6 transition-all duration-200 data-[state=open]:border-primary/40 data-[state=open]:shadow-xs overflow-hidden"
            >
              <AccordionTrigger 
                className="text-left py-4 sm:py-5 text-sm sm:text-base font-bold text-foreground hover:no-underline hover:text-primary transition-colors focus-visible:outline-none focus-visible:text-primary gap-4"
              >
                {faq.question}
              </AccordionTrigger>
              
              <AccordionContent 
                className="text-xs sm:text-sm text-muted-foreground leading-relaxed pb-5 pt-1 border-t border-border/40 mt-1 animate-in fade-in-50 duration-200"
              >
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

      </div>
    </section>
  );
});

FaqSection.displayName = "FaqSection";