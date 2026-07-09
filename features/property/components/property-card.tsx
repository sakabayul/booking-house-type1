import Image from "next/image";
import Link from "next/link";
import { Star } from "lucide-react";
import { formatCurrency } from "@/utils/utils";
import type { Property } from "@/types";

interface PropertyCardProps {
  property: Property;
}

export function PropertyCard({ property }: PropertyCardProps) {
  const categoryLabel =
    property.category.charAt(0).toUpperCase() + property.category.slice(1);

  return (
    <Link href={`/listings/${property.id}`} className="group block">
      <article className="overflow-hidden bg-card text-card-foreground transition-all duration-300">
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-muted">
          <Image
            src={property.images[0]}
            alt={property.name}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          {property.promoLabel && (
            <span className="absolute left-3 top-3 rounded-md bg-card/90 px-2.5 py-1 text-xs font-bold text-foreground shadow-sm backdrop-blur-sm">
              {property.promoLabel}
            </span>
          )}
        </div>

        <div className="pt-3">
          <div className="flex items-start justify-between gap-2">
            <h3 className="line-clamp-1 text-base font-bold text-foreground">{property.name}</h3>
            <div className="flex shrink-0 items-center gap-1 text-sm font-semibold text-accent">
              <Star className="h-4 w-4 fill-current" />
              <span>{property.rating}</span>
            </div>
          </div>
          <p className="mt-0.5 text-xs text-muted-foreground">
            {property.location} • {categoryLabel}
          </p>
          <div className="mt-2 flex items-baseline gap-1">
            <span className="text-base font-bold text-foreground">
              {formatCurrency(property.pricePerNight)}
            </span>
            <span className="text-xs text-muted-foreground">/ malam</span>
          </div>
        </div>
      </article>
    </Link>
  );
}
