import { PropertyCard, PropertyGridSkeleton } from "./components";
import type { Property } from "@/types";


interface PropertyGridProps {
  data: Property[];
  isPending?: boolean;
}

export default function PropertyGrid({ data = [], isPending = false }: PropertyGridProps) {
  if (isPending) return <PropertyGridSkeleton count={3} />;

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {data?.map((property) => (
        <PropertyCard key={property.id} property={property} />
      ))}
    </div>
  );
}