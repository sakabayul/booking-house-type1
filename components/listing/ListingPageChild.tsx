"use client";

import { Skeleton } from "@/components/ui";
import { Suspense } from "react";
import { ListingGrid } from "@/features/property-grid";
import { ListingSort } from "@/features/property-sort";
import { useProperties } from "@/features/property-grid/hooks/usePropertyGrid";
import type { Metadata } from "next";
import { useSearchParams } from "next/navigation";
import { PropertyGridSkeleton } from "@/features/property-grid/components";
import { CategoryTabs, ListingFilters } from "@/features/property-filter";
import type { AccommodationCategory, CancellationPolicy, PropertyFilters } from "@/types";


export const metadata: Metadata = {
  title: "Jelajahi Akomodasi",
  description:
    "Temukan hotel, villa, rumah, dan resort dengan filter dan sorting lengkap.",
};

export default function ListingsPageChild() {
  const searchParams = useSearchParams();

  const filters: PropertyFilters = {
    location: searchParams.get("location") ?? undefined,
    category: (searchParams.get("category") as AccommodationCategory) || "all",
    minPrice: searchParams.get("minPrice")
      ? Number(searchParams.get("minPrice"))
      : undefined,
    maxPrice: searchParams.get("maxPrice")
      ? Number(searchParams.get("maxPrice"))
      : undefined,
    minRating: searchParams.get("minRating")
      ? Number(searchParams.get("minRating"))
      : undefined,
    amenities: searchParams.get("amenities")?.split(",").filter(Boolean),
    cancellationPolicy:
      (searchParams.get("cancellationPolicy") as CancellationPolicy) ||
      undefined,
    sort: (searchParams.get("sort") as PropertyFilters["sort"]) || undefined,
  };

  // Fetching Data Fasilitas (Amenities) via React Query
  const { data = [], isPending, isError } = useProperties(filters);

  return (
    <>
      <Suspense fallback={<Skeleton className="h-10 w-full max-w-lg rounded-full" />}>
        <CategoryTabs />
      </Suspense>

      <div className="flex flex-col gap-8 lg:flex-row">
        <div className="lg:w-72 shrink-0">
          <Suspense fallback={<Skeleton className="h-96 w-full rounded-2xl" />}>
            <ListingFilters />
          </Suspense>
        </div>

        <div className="flex-1 space-y-6">
          <Suspense fallback={<Skeleton className="h-10 w-48 rounded-xl" />}>
            <ListingSort />
          </Suspense>
          <Suspense fallback={<PropertyGridSkeleton count={6} />}>
            <ListingGrid data={data} isPending={isPending} isError={isError} />
          </Suspense>
        </div>
      </div>
    </>
  );
}
