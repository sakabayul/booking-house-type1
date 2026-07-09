import { Suspense } from "react";
import type { Metadata } from "next";
import { CategoryTabs } from "@/features/property-filter/components/category-tabs";
import { ListingFilters } from "@/features/listings/components/listing-filters";
import { ListingGrid } from "@/features/listings/components/listing-grid";
import { ListingSort } from "@/features/listings/components/listing-sort";
import { PropertyGridSkeleton } from "@/features/property/components/property-card-skeleton";
import { Skeleton } from "@/components/ui/skeleton";

export const metadata: Metadata = {
  title: "Jelajahi Akomodasi",
  description: "Temukan hotel, villa, rumah, dan resort dengan filter dan sorting lengkap.",
};

export default function ListingsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Jelajahi Akomodasi</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Temukan penginapan terbaik sesuai kebutuhan perjalanan Anda
          </p>
        </div>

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
              <ListingGrid />
            </Suspense>
          </div>
        </div>
      </div>
    </div>
  );
}
