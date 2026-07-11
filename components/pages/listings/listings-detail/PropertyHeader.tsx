"use client";

import { Badge } from "@/components/ui/badge";
import { MapPin, Star } from "lucide-react";

interface PropertyHeaderProps {
  name: string;
  location: string;
  categoryLabel: string;
  rating: number;
  reviewCount: number;
}

export function PropertyHeader({ name, location, categoryLabel, rating, reviewCount }: PropertyHeaderProps) {
  return (
    <article className="border-b border-border/60 pb-8">
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
        <div className="space-y-2.5">
          <h1 className="text-2xl font-extrabold tracking-tight text-foreground md:text-3xl lg:text-4xl">
            {name}
          </h1>
          <p className="flex items-center gap-1.5 text-xs sm:text-sm font-medium text-muted-foreground">
            <MapPin className="h-4 w-4 text-primary shrink-0" />
            {location}
          </p>
        </div>

        {/* Badges & Rating Container */}
        <div className="flex items-center gap-3 self-start sm:self-auto bg-muted/40 p-2 sm:p-0 rounded-xl sm:bg-transparent">
          <Badge variant="outline" className="font-bold border-border bg-background px-3 py-1 text-xs">
            {categoryLabel}
          </Badge>
          <div className="flex items-center gap-1 text-xs sm:text-sm font-bold text-amber-500 dark:text-amber-400">
            <Star className="h-4 w-4 fill-current stroke-[2.5]" />
            <span>{rating.toFixed(1)}</span>
            <span className="font-medium text-muted-foreground">
              ({reviewCount} ulasan)
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}