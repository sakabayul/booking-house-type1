"use client";

import * as React from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Card, CardContent } from "@/components/ui/card";

interface AreaCardProps extends React.HTMLAttributes<HTMLDivElement> {
  areaName: string;
  count: number;
  image: string;
}

export const AreaCard = React.memo(({ 
  areaName, 
  count, 
  image, 
  className, 
  ...props 
}: AreaCardProps) => {
  const router = useRouter();

  // Handler navigasi yang di-memoize untuk mencegah re-creation fungsi saat render ulang
  const handleNavigate = React.useCallback(() => {
    router.push(`/listings?location=${encodeURIComponent(areaName)}`);
  }, [router, areaName]);

  // Handler untuk aksesibilitas navigasi keyboard (Enter / Space)
  const handleKeyDown = React.useCallback((e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      handleNavigate();
    }
  }, [handleNavigate]);

  return (
    <Card
      onClick={handleNavigate}
      onKeyDown={handleKeyDown}
      role="button"
      tabIndex={0}
      aria-label={`Jelajahi properti di area ${areaName}, tersedia ${count} properti`}
      className={cn(
        "group relative h-52 w-full overflow-hidden rounded-2xl border-0 bg-muted cursor-pointer shadow-sm transition-all duration-300",
        "hover:-translate-y-1 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2",
        className
      )}
      {...props}
    >
      {/* 1. KONTEN GAMBAR LATAR (OPTIMIZED BY NEXT/IMAGE) */}
      <div className="absolute inset-0 z-0">
        <Image
          src={image}
          alt={`Pemandangan wilayah ${areaName}`}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-110"
          loading="lazy"
        />
        {/* Gradasi Overlay Gelap Terkontrol dari Variabel Global :root via Tailwind (black/80) */}
        <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/40 to-transparent opacity-90 transition-opacity group-hover:opacity-95" />
      </div>

      {/* 2. KONTEN INFORMASI TEKS & AKSI */}
      <CardContent className="absolute inset-0 z-10 flex h-full w-full items-end justify-between p-5 text-white">
        <div className="space-y-1 select-none">
          <h4 className="text-xl font-bold tracking-tight text-white drop-shadow-sm">
            {areaName}
          </h4>
          <p className="text-xs font-medium text-white/80 tracking-wide">
            {count} Properti Terbuka
          </p>
        </div>

        {/* Indikator Tombol Aksi Interaktif */}
        <div 
          aria-hidden="true"
          className={cn(
            "flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-md transition-all duration-300",
            "group-hover:bg-primary group-hover:text-primary-foreground group-hover:scale-110"
          )}
        >
          <ArrowUpRight className="h-4 w-4 stroke-[2.5]" />
        </div>
      </CardContent>
    </Card>
  );
});

AreaCard.displayName = "AreaCard";