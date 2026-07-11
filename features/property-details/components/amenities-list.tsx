"use client";

import * as React from "react";

import { 
  Wifi, Waves, Car, Coffee, Snowflake, Dumbbell, 
  Sparkles, Utensils, Monitor, FolderHeart, Flame,
  ShieldCheck, User, Users
} from "lucide-react";

import type { Amenity } from "@/types";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";


// 1. MAPPING IKON YANG KUAT & DINAMIS (Mendukung fallback aman)
const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  wifi: Wifi,
  waves: Waves,
  car: Car,
  coffee: Coffee,
  snowflake: Snowflake,
  dumbbell: Dumbbell,
  sparkles: Sparkles,
  utensils: Utensils,
  workbench: Monitor,
  wardrobe: FolderHeart,
  water_heater: Flame,
};

interface AmenitiesListProps {
  amenities: Amenity[];
}

export function AmenitiesList({ amenities }: AmenitiesListProps) {
  // 2. OPTIMASI PERFORMA: Filter data menggunakan useMemo agar tidak dihitung ulang saat re-render biasa
  const { ownAmenities, sharedAmenities } = React.useMemo(() => {
    return {
      ownAmenities: amenities.filter((item) => item.facilities === "own"),
      sharedAmenities: amenities.filter((item) => item.facilities === "shared"),
    };
  }, [amenities]);

  // Fungsi helper untuk merender grid card fasilitas tunggal
  const renderGrid = (items: Amenity[], typeLabel: string) => {
    if (items.length === 0) {
      return (
        <div className="flex justify-center items-center h-36 border border-dashed border-border rounded-2xl bg-muted/10">
          <p className="text-xs md:text-sm text-muted-foreground font-medium">
            Tidak ada fasilitas {typeLabel} yang terdaftar.
          </p>
        </div>
      );
    }

    return (
      <div className="h-70 sm:h-36 overflow-y-auto grid gap-3 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 animate-fade-in">
        {items.map((amenity) => {
          const Icon = ICON_MAP[amenity.icon] ?? Sparkles;
          return (
            <div
              key={amenity.id}
              className="flex h-15 items-center gap-3.5 rounded-xl border border-border bg-card px-4 py-3.5 transition-all duration-300 hover:border-primary/40 hover:shadow-sm focus-within:ring-2 focus-within:ring-primary/40"
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Icon className="h-4 w-4 stroke-[2.2]" />
              </div>
              <div className="space-y-0.5">
                <span className="text-xs md:text-sm font-semibold text-foreground tracking-tight block">
                  {amenity.label}
                </span>
                <span className="text-[10px] font-medium text-muted-foreground block capitalize">
                  Fasilitas {amenity.facilities === "own" ? "Pribadi" : "Bersama"}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <section className="space-y-4">
      <h2 className="text-xl font-bold text-foreground">Fasilitas</h2>
      <div className="w-full space-y-6">
        
        {/* 3. TABS CONTAINER DENGAN KEPATUHAN AKSESIBILITAS INTEGRAL */}
        <Tabs defaultValue="own" className="w-full">
          
          {/* Desain Tabs List Premium ala Dashboard OTA Modern */}
          <div className="flex items-center justify-between border-b border-border pb-3 mb-6 flex-wrap gap-4">
            <TabsList className="p-1 rounded-xl border border-border/40 h-11! w-full sm:w-auto grid grid-cols-2 sm:flex">
              <TabsTrigger 
                value="own" 
                className="rounded-lg text-xs md:text-sm font-bold gap-2 transition-all data-active:shadow-sm px-5 h-full"
              >
                <User className="h-3.5 w-3.5" />
                Pribadi ({ownAmenities.length})
              </TabsTrigger>
              <TabsTrigger 
                value="shared" 
                className="rounded-lg text-xs md:text-sm font-bold gap-2 transition-all data-active:shadow-sm px-5 h-full"
              >
                <Users className="h-3.5 w-3.5" />
                Bersama ({sharedAmenities.length})
              </TabsTrigger>
            </TabsList>
            
            {/* Badge Note Tambahan UI/UX */}
            <div className="hidden lg:flex items-center gap-1.5 text-xs text-muted-foreground bg-muted/30 px-3 py-1.5 rounded-lg border border-border/50">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-500" />
              <span>Terverifikasi oleh Manajemen Stay Booker</span>
            </div>
          </div>

          {/* 4. CONTENT PANEL */}
          <TabsContent value="own" className="outline-none focus-visible:ring-0 mt-0">
            {renderGrid(ownAmenities, "pribadi")}
          </TabsContent>
          
          <TabsContent value="shared" className="outline-none focus-visible:ring-0 mt-0">
            {renderGrid(sharedAmenities, "bersama")}
          </TabsContent>

        </Tabs>
      </div>
    </section>
  );
}