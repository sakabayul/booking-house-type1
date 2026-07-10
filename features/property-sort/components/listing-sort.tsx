"use client";

import {
  Select, SelectContent, SelectItem, SelectTrigger,
  SelectValue, Label
} from "@/components/ui";

import { ArrowUpDown } from "lucide-react";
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

  // Mencari objek opsi yang sedang aktif untuk mendapatkan string label aslinya
  const activeOption = SORT_OPTIONS.find((opt) => opt.value === currentSort);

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

  return (
    <div className="flex items-center gap-2.5 sm:gap-3">
      <Label 
        htmlFor="property-sort" 
        className="text-xs sm:text-sm font-semibold tracking-wide text-muted-foreground whitespace-nowrap"
      >
        Urutkan:
      </Label>

      <Select
        value={currentSort}
        onValueChange={handleSort}
      >
        <SelectTrigger 
          id="property-sort"
          className="h-10 w-40 sm:w-45 rounded-xl border border-border bg-card px-3 text-xs sm:text-sm font-medium text-foreground transition-all shadow-sm focus:outline-none focus:ring-1 focus:ring-primary hover:bg-accent/50 gap-2 text-left"
          aria-label="Urutkan daftar properti"
        >
          <ArrowUpDown className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
          <span className="truncate">
            {/* ✅ SOLUSI UTAMA: Render label aktif secara langsung jika ditemukan,
                jika tidak, gunakan SelectValue bawaan sebagai sistem cadangan (fallback). */}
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
              // ✅ Atribut kustom 'label=' dihapus untuk menghindari konflik DOM internal di Base UI
              className="rounded-lg text-xs sm:text-sm font-medium focus:bg-accent focus:text-accent-foreground data-[state=checked]:font-bold data-[state=checked]:text-primary"
            >
              {opt.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}