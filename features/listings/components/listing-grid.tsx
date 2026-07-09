"use client";

import { useQuery } from "@tanstack/react-query";
import { useSearchParams } from "next/navigation";
import { fetchProperties } from "@/services/property-service";
import { PropertyCard } from "@/features/listings/components/property-card";
import { PropertyGridSkeleton } from "@/features/listings/components/property-card-skeleton";
import type { AccommodationCategory, CancellationPolicy, PropertyFilters } from "@/types";
import { SearchX } from "lucide-react";

export function ListingGrid() {
  const searchParams = useSearchParams();

  const filters: PropertyFilters = {
    location: searchParams.get("location") ?? undefined,
    category: (searchParams.get("category") as AccommodationCategory) || "all",
    minPrice: searchParams.get("minPrice") ? Number(searchParams.get("minPrice")) : undefined,
    maxPrice: searchParams.get("maxPrice") ? Number(searchParams.get("maxPrice")) : undefined,
    minRating: searchParams.get("minRating") ? Number(searchParams.get("minRating")) : undefined,
    amenities: searchParams.get("amenities")?.split(",").filter(Boolean),
    cancellationPolicy: (searchParams.get("cancellationPolicy") as CancellationPolicy) || undefined,
    sort: (searchParams.get("sort") as PropertyFilters["sort"]) || undefined,
  };

  const { data: properties, isPending, isError } = useQuery({
    queryKey: ["properties", filters],
    queryFn: () => fetchProperties(filters),
  });

  if (isPending) return <PropertyGridSkeleton count={6} />;

  if (isError) {
    return (
      <div className="rounded-2xl border border-destructive/20 bg-destructive/5 p-12 text-center">
        <p className="text-sm font-medium text-destructive">
          Terjadi kesalahan saat memuat data. Silakan coba lagi.
        </p>
      </div>
    );
  }

  if (!properties || properties.length === 0) {
    return (
      <div className="rounded-2xl border border-border bg-muted/30 p-12 text-center">
        <SearchX className="mx-auto h-12 w-12 text-muted-foreground" />
        <h3 className="mt-4 text-lg font-bold text-foreground">Tidak ada hasil ditemukan</h3>
        <p className="mt-2 text-sm text-muted-foreground">
          Coba ubah filter atau lokasi pencarian Anda.
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
      {properties.map((property) => (
        <PropertyCard key={property.id} property={property} />
      ))}
    </div>
  );
}
