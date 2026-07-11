"use client";

import * as React from "react";
import { BadgePercent, Coffee, Sparkles, KeyRound } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

const PERKS = [
  { icon: BadgePercent, title: "Diskon Eksklusif Komunitas", desc: "Potongan harga hingga 20% khusus di properti bertanda partner komunitas." },
  { icon: Coffee, title: "Fasilitas Selamat Datang", desc: "Dapatkan complimentary kopi kopi lokal atau snack khas daerah saat check-in." },
  { icon: Sparkles, title: "Akses Prioritas Event", desc: "Amankan tiket ke berbagai event offline eksklusif sebelum dibuka untuk umum." },
  { icon: KeyRound, title: "Early Check-In / Late Check-Out", desc: "Fleksibilitas waktu tinggal ekstra tanpa biaya tambahan (sesuai ketersediaan)." },
];

export const PerksSection = React.memo(() => {
  return (
    <section className="py-20 bg-background border-b border-border">
      <div className="mx-auto max-w-7xl px-4 md:px-8 space-y-14">
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-foreground">Keuntungan Eksklusif Member</h2>
          <p className="text-sm text-muted-foreground">Bergabung dengan komunitas kami membuka akses ke berbagai fasilitas istimewa.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PERKS.map((perk, idx) => {
            const Icon = perk.icon;
            return (
              <Card key={idx} className="border border-border bg-card rounded-2xl">
                <CardHeader className="p-6 pb-2">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary mb-2">
                    <Icon className="h-5 w-5" />
                  </div>
                  <CardTitle className="text-base font-bold text-foreground tracking-tight">{perk.title}</CardTitle>
                </CardHeader>
                <CardContent className="p-6 pt-2">
                  <p className="text-xs md:text-sm text-muted-foreground leading-relaxed">{perk.desc}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
});

PerksSection.displayName = "PerksSection";