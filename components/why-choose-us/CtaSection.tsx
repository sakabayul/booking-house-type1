"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export const CtaSection = React.memo(() => {
  return (
    <section className="py-20 bg-background text-center">
      <div className="mx-auto max-w-4xl px-4 md:px-8 space-y-6">
        <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl text-foreground">
          Siap Menikmati Liburan Impian Tanpa Khawatir?
        </h2>
        <p className="mx-auto max-w-xl text-sm md:text-base text-muted-foreground leading-relaxed">
          Dapatkan potongan harga eksklusif hingga 15% untuk pemesanan pertama Anda melalui platform Stay Booker hari ini.
        </p>
        <div className="pt-2">
          <Button size="lg" className="rounded-full font-bold px-10 h-12 shadow-lg hover:shadow-xl transition-all">
            <Link href="/listings">Cari Kamar Sekarang</Link>
          </Button>
        </div>
      </div>
    </section>
  );
});

CtaSection.displayName = "CtaSection";