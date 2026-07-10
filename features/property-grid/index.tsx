import { PropertyCard, PropertyGridSkeleton } from "./components";
import { SearchX } from "lucide-react";
import type { Property } from "@/types";


interface PropertyGridProps {
  data: Property[];
  isPending?: boolean;
  isError?: boolean;
  skeletonCount?: number;
}

export default function PropertyGrid({ data = [], isPending = false, isError = false, skeletonCount = 3 }: PropertyGridProps) {
  if (isPending) return <PropertyGridSkeleton count={ skeletonCount } />;

  if (isError) {
    return (
      <div className="rounded-2xl border border-destructive/20 bg-destructive/5 p-12 text-center">
        <p className="text-sm font-medium text-destructive">
          Terjadi kesalahan saat memuat data. Silakan coba lagi.
        </p>
      </div>
    );
  }

  if (!data || data.length === 0) {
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
      {data.map((property) => (
        <PropertyCard key={property.id} property={property} />
      ))}
    </div>
  );
}