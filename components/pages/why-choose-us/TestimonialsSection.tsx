"use client";

import * as React from "react";
import { Star } from "lucide-react";
// import { Avatar, AvatarFallback } from "@/components/ui/card";

const REVIEWS = [
  {
    name: "Andi Wijaya",
    role: "Family Traveler",
    initials: "AW",
    comment: "Pemesanan villa di Ubud via Stay Booker sangat mulus. Properti aslinya sangat bersih dan pelayanannya di luar ekspektasi kami.",
  },
  {
    name: "Citra Lestari",
    role: "Digital Nomad",
    initials: "CL",
    comment: "Suka sekali dengan transparansi harganya. Kecepatan internet di kamar juga diinfokan dengan detil sebelum saya memesan.",
  },
];

export const TestimonialsSection = React.memo(() => {
  return (
    <section className="py-20 bg-accent/30 border-t border-b border-border">
      <div className="mx-auto max-w-7xl px-4 md:px-8 space-y-12">
        <div className="text-center space-y-2">
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-foreground">
            Apa Kata Mereka yang Sudah Menginap?
          </h2>
          <p className="text-sm text-muted-foreground">Ulasan jujur dari tamu yang telah menyelesaikan masa inap mereka.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {REVIEWS.map((review, idx) => (
            <div key={idx} className="bg-card border border-border p-6 rounded-2xl space-y-4 shadow-sm">
              <div className="flex items-center gap-1 text-amber-500">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed italic">
                &ldquo;{review.comment}&rdquo;
              </p>
              <div className="flex items-center gap-3 pt-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold text-xs">
                  {review.initials}
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-foreground">{review.name}</h4>
                  <p className="text-xs text-muted-foreground">{review.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
});

TestimonialsSection.displayName = "TestimonialsSection";