"use client";

import * as React from "react";
import { Shield, BadgePercent, ThumbsUp, Headset } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const FEATURES = [
  {
    icon: Shield,
    title: "Perlindungan & Jaminan 100%",
    description: "Proses verifikasi properti yang ketat. Apa yang Anda lihat di foto adalah apa yang Anda dapatkan saat check-in.",
  },
  {
    icon: BadgePercent,
    title: "Harga Jujur & Transparan",
    description: "Tanpa biaya tersembunyi. Harga yang tertera di awal adalah harga final yang Anda bayarkan di akhir.",
  },
  {
    icon: ThumbsUp,
    title: "Kurasi Kualitas Terbaik",
    description: "Hanya bekerja sama dengan pengelola penginapan profesional yang memenuhi standar kebersihan bintang lima.",
  },
  {
    icon: Headset,
    title: "Layanan Pelanggan Responsif",
    description: "Tim bantuan lokal kami siap melayani kebutuhan mendesak Anda kapan saja melalui live chat maupun panggilan.",
  },
];

export const FeaturesSection = React.memo(() => {
  return (
    <section className="py-20 lg:py-28 bg-background">
      <div className="mx-auto max-w-7xl px-4 md:px-8 space-y-14">
        
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl text-foreground">
            Keunggulan yang Kami Berikan Untuk Anda
          </h2>
          <p className="text-sm md:text-base text-muted-foreground">
            Kami merancang ekosistem Stay Booker untuk memberikan pengalaman menginap yang bebas stres dan berkesan.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {FEATURES.map((item, idx) => {
            const Icon = item.icon;
            return (
              <Card key={idx} className="border border-border bg-card hover:shadow-md transition-shadow duration-300 rounded-2xl">
                <CardHeader className="pt-6 px-6 pb-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary mb-2">
                    <Icon className="h-6 w-6" />
                  </div>
                  <CardTitle className="text-lg font-bold text-foreground tracking-tight">
                    {item.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="px-6 pb-6">
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {item.description}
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

FeaturesSection.displayName = "FeaturesSection";