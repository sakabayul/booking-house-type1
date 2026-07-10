"use client";

import * as React from "react";
import { Compass } from "lucide-react";

const PARTNERS = ["Grab", "Traveloka", "Tiket.com", "Klook", "Pegipegi"];

export const BrandPartners = React.memo(() => {
  return (
    <section className="py-16 bg-accent/40 border-b border-border overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 md:px-8 space-y-8">
        <p className="text-center text-xs font-bold uppercase tracking-widest text-primary">
          Didukung Oleh Aliansi Brand Terbaik
        </p>
        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16 select-none">
          {PARTNERS.map((brand, idx) => (
            <div key={idx} className="flex items-center gap-1.5 font-bold tracking-wider text-primary text-lg md:text-xl">
              <Compass className="h-5 w-5 text-primary" />
              {brand}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
});

BrandPartners.displayName = "BrandPartners";