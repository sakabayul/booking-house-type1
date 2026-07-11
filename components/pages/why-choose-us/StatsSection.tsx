"use client";

import * as React from "react";

const STATS = [
  { value: "15,000+", label: "Akomodasi Terkurasi" },
  { value: "500k+", label: "Pengguna Aktif" },
  { value: "4.8/5", label: "Rating Kepuasan Ulasan" },
  { value: "24/7", label: "Dukungan Layanan Siaga" },
];

export const StatsSection = React.memo(() => {
  return (
    <section className="bg-accent/40 py-12 border-b border-border">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {STATS.map((stat, idx) => (
            <div key={idx} className="space-y-1">
              <p className="text-3xl md:text-4xl font-black tracking-tight text-primary">
                {stat.value}
              </p>
              <p className="text-xs md:text-sm font-medium text-muted-foreground uppercase tracking-wider">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
});

StatsSection.displayName = "StatsSection";