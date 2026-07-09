"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { fetchAmenities } from "@/services/property-service";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import type { CancellationPolicy } from "@/types";

export function ListingFilters() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const { data: amenities, isPending } = useQuery({
    queryKey: ["amenities"],
    queryFn: fetchAmenities,
  });

  const updateParam = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }
    router.push(`/listings?${params.toString()}`);
  };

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

  const selectedAmenities = searchParams.get("amenities")?.split(",").filter(Boolean) ?? [];

  const clearFilters = () => {
    const params = new URLSearchParams();
    const location = searchParams.get("location");
    const category = searchParams.get("category");
    if (location) params.set("location", location);
    if (category) params.set("category", category);
    router.push(`/listings?${params.toString()}`);
  };

  return (
    <aside className="space-y-6 rounded-2xl border border-border bg-card p-6">
      <div className="flex items-center justify-between">
        <h3 className="text-base font-bold text-foreground">Filter</h3>
        <Button variant="ghost" size="sm" onClick={clearFilters}>
          Reset
        </Button>
      </div>

      <div className="space-y-3">
        <Label htmlFor="min-price">Harga Minimum</Label>
        <Input
          id="min-price"
          type="number"
          placeholder="Rp 0"
          defaultValue={searchParams.get("minPrice") ?? ""}
          onBlur={(e) => updateParam("minPrice", e.target.value)}
        />
      </div>

      <div className="space-y-3">
        <Label htmlFor="max-price">Harga Maksimum</Label>
        <Input
          id="max-price"
          type="number"
          placeholder="Rp 10.000.000"
          defaultValue={searchParams.get("maxPrice") ?? ""}
          onBlur={(e) => updateParam("maxPrice", e.target.value)}
        />
      </div>

      <div className="space-y-3">
        <Label htmlFor="min-rating">Rating Minimum</Label>
        <select
          id="min-rating"
          className="flex h-11 w-full rounded-xl border border-input bg-background px-4 text-sm text-foreground"
          value={searchParams.get("minRating") ?? ""}
          onChange={(e) => updateParam("minRating", e.target.value)}
        >
          <option value="">Semua Rating</option>
          <option value="4.5">4.5+</option>
          <option value="4">4.0+</option>
          <option value="3.5">3.5+</option>
        </select>
      </div>

      <div className="space-y-3">
        <Label htmlFor="cancellation">Kebijakan Pembatalan</Label>
        <select
          id="cancellation"
          className="flex h-11 w-full rounded-xl border border-input bg-background px-4 text-sm text-foreground"
          value={searchParams.get("cancellationPolicy") ?? ""}
          onChange={(e) => updateParam("cancellationPolicy", e.target.value as CancellationPolicy)}
        >
          <option value="">Semua</option>
          <option value="flexible">Fleksibel</option>
          <option value="moderate">Moderat</option>
          <option value="strict">Ketat</option>
        </select>
      </div>

      <div className="space-y-3">
        <Label>Fasilitas</Label>
        {isPending ? (
          <div className="space-y-2">
            {Array.from({ length: 4 }).map((_, i) => (
              <Skeleton key={i} className="h-8 w-full" />
            ))}
          </div>
        ) : (
          <div className="space-y-2">
            {amenities?.map((amenity) => (
              <label
                key={amenity.id}
                className="flex cursor-pointer items-center gap-2 text-sm text-muted-foreground transition-colors duration-200 hover:text-foreground"
              >
                <input
                  type="checkbox"
                  checked={selectedAmenities.includes(amenity.id)}
                  onChange={() => toggleAmenity(amenity.id)}
                  className="h-4 w-4 rounded border-border text-primary focus:ring-ring"
                />
                {amenity.label}
              </label>
            ))}
          </div>
        )}
      </div>
    </aside>
  );
}
