"use client";

import * as React from "react";

import {
  Checkbox, Select, SelectContent, SelectItem, SelectTrigger,
  Button, SelectValue, Sheet, SheetContent, SheetHeader, SheetTitle,
  SheetTrigger, Skeleton, Input, Label
} from "@/components/ui";

import { SlidersHorizontal } from "lucide-react";
import { useAmenitiesPopular } from "../hooks/useFilter";
import type { CancellationPolicy } from "../types/filter.type";
import { useRouter, useSearchParams } from "next/navigation";
import { RATING_OPTIONS, CANCELLATION_OPTIONS } from "../constants/filter.constant";


// Kamus Record untuk pencarian label instan pada SelectTrigger
const RATING_LABELS = Object.fromEntries(
  RATING_OPTIONS.map((o) => [o.value, o.label]),
);
const CANCELLATION_LABELS = Object.fromEntries(
  CANCELLATION_OPTIONS.map((o) => [o.value, o.label]),
);

// =========================================================================
// KOMPONEN UTAMA (LAYOUT SEPARATOR)
// =========================================================================
export function ListingFilters() {
  return (
    <>
      {/* VERSI DESKTOP: Sidebar Aside */}
      <aside className="hidden lg:block w-full max-w-75 space-y-6 rounded-2xl border border-border bg-card p-6 shadow-sm sticky top-24">
        <FilterContent />
      </aside>

      {/* VERSI MOBILE & TABLET: Floating Sheet Panel */}
      <div className="lg:hidden fixed bottom-6 left-1/2 -translate-x-1/2 z-40">
        <Sheet>
          <SheetTrigger className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-primary px-6 font-semibold text-primary-foreground shadow-lg backdrop-blur-sm transition-transform active:scale-95 focus-visible:outline-none">
            <SlidersHorizontal className="h-4 w-4" />
            <span>Filter Properti</span>
          </SheetTrigger>
          <SheetContent
            side="bottom"
            className="h-[85vh] rounded-t-3xl p-0 overflow-hidden border-t border-border"
          >
            <SheetHeader className="p-6 border-b border-border">
              <SheetTitle className="text-left text-lg font-bold">
                Filter Pencarian
              </SheetTitle>
            </SheetHeader>
            <div className="h-[calc(85vh-85px)] overflow-y-auto p-6 pb-24">
              <FilterContent />
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </>
  );
}

// =========================================================================
// INTINYA: SUB-KOMPONEN KONTEN FILTER
// =========================================================================
function FilterContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  // Fetching Data Fasilitas (Amenities) via React Query
  const { data: amenities, isPending } = useAmenitiesPopular();

  // State nilai aktif yang bersumber murni dari URL Query Params
  const currentRating = searchParams.get("minRating") || "all";
  const currentPolicy = searchParams.get("cancellationPolicy") || "all";
  const currentMaxPrice = searchParams.get("maxPrice") || "";
  const currentMinPrice = searchParams.get("minPrice") || "";
  const selectedAmenities = React.useMemo(
    () => searchParams.get("amenities")?.split(",").filter(Boolean) ?? [],
    [searchParams],
  );

  // Handler Sinkronisasi URL Params Umum
  const updateParam = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }
    router.push(`/listings?${params.toString()}`);
  };

  // Handler Khusus Toggle Array Multi-Checkbox (Fasilitas)
  const toggleAmenity = (id: string) => {
    const params = new URLSearchParams(searchParams.toString());
    const current = params.get("amenities")?.split(",").filter(Boolean) ?? [];
    const next = current.includes(id)
      ? current.filter((a) => a !== id)
      : [...current, id];

    if (next.length) {
      params.set("amenities", next.join(","));
    } else {
      params.delete("amenities");
    }
    router.push(`/listings?${params.toString()}`);
  };

  // Reset semua filter kecuali parameter struktural navigasi (Lokasi & Kategori)
  const clearFilters = React.useCallback(() => {
    const params = new URLSearchParams();
    ["location", "category"].forEach((key) => {
      const val = searchParams.get(key);
      if (val) params.set(key, val);
    });
    router.push(`/listings?${params.toString()}`);
  }, [searchParams, router]);

  return (
    <div className="space-y-6">
      {/* HEADER SECTION */}
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-bold uppercase tracking-wider text-muted-foreground">
          Kriteria Filter
        </h3>
        <Button
          variant="ghost"
          size="sm"
          onClick={clearFilters}
          className="text-destructive hover:text-destructive hover:bg-destructive/10 rounded-xl px-3 ml-auto text-xs font-semibold"
        >
          Reset Semua
        </Button>
      </div>

      <div className="h-px w-full bg-border" />

      {/* SECTION 1: PRICE INPUTS */}
      <div className="space-y-3">
        <Label className="text-sm font-semibold text-foreground">
          Rentang Harga (Per Malam)
        </Label>
        <div className="grid gap-3">
          <div className="space-y-1.5">
            <span className="text-[10px] uppercase font-bold text-muted-foreground tracking-wider">
              Min
            </span>
            <Input
              key={currentMinPrice}
              id="min-price"
              placeholder="Rp 0"
              defaultValue={currentMinPrice} 
              onBlur={(e) => updateParam("minPrice", e.target.value)}
              className="rounded-xl h-10 border-border focus-visible:ring-primary"
            />
          </div>
          <div className="space-y-1.5">
            <span className="text-[10px] uppercase font-bold text-muted-foreground tracking-wider">
              Max
            </span>
            <Input
              key={currentMaxPrice}
              id="max-price"
              placeholder="Rp 10.000.000"
              defaultValue={currentMaxPrice}
              onBlur={(e) => updateParam("maxPrice", e.target.value)}
              className="rounded-xl h-10 border-border focus-visible:ring-primary"
            />
          </div>
        </div>
      </div>

      {/* SECTION 2: RATING SELECT */}
      <div className="space-y-2">
        <Label
          htmlFor="min-rating"
          className="text-sm font-semibold text-foreground"
        >
          Rating Minimum
        </Label>
        <Select
          value={currentRating}
          onValueChange={(val) => {
            const finalVal = val || "all";
            updateParam("minRating", finalVal === "all" ? "" : finalVal);
          }}
        >
          <SelectTrigger
            id="min-rating"
            className="w-full h-10 rounded-xl bg-background border-border text-left px-3 gap-2 focus:outline-none focus:ring-1 focus:ring-primary"
          >
            <span className="truncate">
              {/* ✅ SOLUSI UTAMA: Merender label utuh termasuk emoji bintang */}
              {RATING_LABELS[currentRating] ? (
                <span className="text-foreground">
                  {RATING_LABELS[currentRating]}
                </span>
              ) : (
                <SelectValue placeholder="Semua Rating" />
              )}
            </span>
          </SelectTrigger>
          <SelectContent className="rounded-xl">
            {RATING_OPTIONS.map((opt) => (
              <SelectItem
                key={opt.value}
                value={opt.value}
                className="rounded-lg"
              >
                {opt.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* SECTION 3: CANCELLATION POLICY SELECT */}
      <div className="space-y-2">
        <Label
          htmlFor="cancellation"
          className="text-sm font-semibold text-foreground"
        >
          Kebijakan Pembatalan
        </Label>
        <Select
          value={currentPolicy}
          onValueChange={(val) =>
            updateParam(
              "cancellationPolicy",
              val === "all" ? "" : ((val ?? "") as CancellationPolicy),
            )
          }
        >
          <SelectTrigger
            id="cancellation"
            className="w-full h-10 rounded-xl bg-background border-border text-left px-3 gap-2 focus:ring-1 focus:ring-primary"
          >
            <span className="truncate">
              {CANCELLATION_LABELS[currentPolicy] ? (
                <span className="text-foreground">
                  {CANCELLATION_LABELS[currentPolicy]}
                </span>
              ) : (
                <SelectValue placeholder="Semua Kebijakan" />
              )}
            </span>
          </SelectTrigger>
          <SelectContent className="rounded-xl">
            {CANCELLATION_OPTIONS.map((opt) => (
              <SelectItem
                key={opt.value}
                value={opt.value}
                className="rounded-lg"
              >
                {opt.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* SECTION 4: AMENITIES CHECKBOX */}
      <div className="space-y-3">
        <Label className="text-sm font-semibold text-foreground">
          Fasilitas Populer
        </Label>
        {isPending ? (
          <div className="space-y-2.5">
            {Array.from({ length: 4 }).map((_, i) => (
              <Skeleton key={i} className="h-5 w-full rounded-md" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-3.5">
            {amenities?.map((amenity) => {
              const isChecked = selectedAmenities.includes(amenity.id);
              return (
                <div
                  key={amenity.id}
                  className="flex items-center space-x-3 space-y-0"
                >
                  <Checkbox
                    id={`amenity-${amenity.id}`}
                    checked={isChecked}
                    onCheckedChange={() => toggleAmenity(amenity.id)}
                    className="h-4 w-4 rounded-md border-muted-foreground/40 data-[state=checked]:bg-primary"
                  />
                  <Label
                    htmlFor={`amenity-${amenity.id}`}
                    className="text-sm font-medium text-muted-foreground hover:text-foreground cursor-pointer select-none transition-colors"
                  >
                    {amenity.label}
                  </Label>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}