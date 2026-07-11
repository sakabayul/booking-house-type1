"use client";

import {
  Select, SelectContent, SelectItem, SelectTrigger,
  SelectValue, Button
} from "@/components/ui";

import { ArrowUpDown, MapPin, X } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";

const SORT_OPTIONS = [
  { value: "recommended", label: "Rekomendasi" },
  { value: "price_asc", label: "Harga: Termurah" },
  { value: "price_desc", label: "Harga: Termahal" },
  { value: "rating", label: "Rating Terbaik" },
];

export function ListingSort() {
  const router = useRouter();
  const searchParams = useSearchParams();
  
  const currentSort = searchParams.get("sort") || "recommended";
  const currentLocation = searchParams.get("location");

  // Mencari objek opsi yang sedang aktif untuk mendapatkan string label aslinya
  const activeOption = SORT_OPTIONS.find((opt) => opt.value === currentSort);

  // Handler untuk mengubah query sortir
  const handleSort = (value: string | null) => {
    const params = new URLSearchParams(searchParams.toString());
    const finalValue = value ?? "recommended";

    if (finalValue && finalValue !== "recommended") {
      params.set("sort", finalValue);
    } else {
      params.delete("sort");
    }
    
    router.push(`/listings?${params.toString()}`);
  };

  // Handler khusus untuk menghapus searchParam lokasi
  const handleClearLocation = () => {
    const params = new URLSearchParams(searchParams.toString());
    params.delete("location");
    router.push(`/listings?${params.toString()}`);
  };

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 w-full border-b border-border/40 pb-3 mb-4">
      {/* KIRI: Tempat Parameter Lokasi Aktif Berada */}
      <div className="flex items-center gap-2 min-w-0 flex-1 sm:flex-initial">
        {currentLocation && (
          <div 
            className="flex items-center gap-1.5 bg-primary/10 border border-primary/20 rounded-xl pl-3 pr-1.5 py-1.5 max-w-50 sm:max-w-65 animate-in fade-in zoom-in-95 duration-200"
            role="status"
            aria-label={`Lokasi pencarian aktif: ${currentLocation}`}
          >
            <MapPin className="h-3.5 w-3.5 text-primary shrink-0" />
            
            {/* Pembatasan Teks Lokasi agar Tidak Merusak Layout UI */}
            <span className="text-xs font-semibold text-foreground truncate select-none">
              {currentLocation}
            </span>

            {/* Tombol Hapus Lokasi */}
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={handleClearLocation}
              className="h-6 w-6 rounded-lg text-muted-foreground hover:bg-primary/20 hover:text-primary shrink-0 cursor-pointer"
              aria-label="Hapus filter lokasi"
            >
              <X className="h-3.5 w-3.5 stroke-[2.5]" />
            </Button>
          </div>
        )}
      </div>

      {/* KANAN: Fitur Sortir Bawaan */}
      <div className="flex items-center gap-2.5 sm:gap-3 shrink-0 ml-auto">
        <Select value={currentSort} onValueChange={handleSort}>
          <SelectTrigger 
            id="property-sort"
            className="h-10 w-40 sm:w-45 rounded-xl border border-border bg-card px-3 text-xs sm:text-sm font-medium text-foreground transition-all shadow-sm focus:outline-none focus:ring-1 focus:ring-primary hover:bg-accent/50 gap-2 text-left cursor-pointer"
            aria-label="Urutkan daftar properti"
          >
            <ArrowUpDown className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
            <span className="truncate">
              {activeOption ? (
                <span className="text-foreground">{activeOption.label}</span>
              ) : (
                <SelectValue placeholder="Pilih Urutan" />
              )}
            </span>
          </SelectTrigger>

          <SelectContent className="rounded-xl border border-border bg-popover shadow-md min-w-40 sm:min-w-45">
            {SORT_OPTIONS.map((opt) => (
              <SelectItem 
                key={opt.value} 
                value={opt.value}
                className="rounded-lg text-xs sm:text-sm font-medium focus:bg-accent focus:text-accent-foreground data-[state=checked]:font-bold data-[state=checked]:text-primary cursor-pointer"
              >
                {opt.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}