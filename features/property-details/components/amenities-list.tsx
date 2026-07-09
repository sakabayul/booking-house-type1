import {
  Wifi,
  Waves,
  Car,
  Coffee,
  Snowflake,
  Dumbbell,
  Sparkles,
  Utensils,
  type LucideIcon,
} from "lucide-react";
import type { Amenity } from "@/types";

const ICON_MAP: Record<string, LucideIcon> = {
  wifi: Wifi,
  waves: Waves,
  car: Car,
  coffee: Coffee,
  snowflake: Snowflake,
  dumbbell: Dumbbell,
  sparkles: Sparkles,
  utensils: Utensils,
};

interface AmenitiesListProps {
  amenities: Amenity[];
}

export function AmenitiesList({ amenities }: AmenitiesListProps) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {amenities.map((amenity) => {
        const Icon = ICON_MAP[amenity.icon] ?? Sparkles;
        return (
          <div
            key={amenity.id}
            className="flex items-center gap-3 rounded-xl border border-border bg-muted/30 px-4 py-3 transition-all duration-200 hover:shadow-sm"
          >
            <Icon className="h-5 w-5 text-primary" />
            <span className="text-sm font-medium text-foreground">{amenity.label}</span>
          </div>
        );
      })}
    </div>
  );
}
