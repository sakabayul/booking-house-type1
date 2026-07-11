"use client";

import * as React from "react";
import { Building2 } from "lucide-react";
import { AreaCard } from "./AreaCard";
import type { CityGroup } from "@/types";

interface CitySectionProps {
  group: CityGroup;
}

export const CitySection = React.memo(({ group }: CitySectionProps) => {
  return (
    <section
      className="space-y-4"
      aria-labelledby={`city-heading-${group.city}`}
    >
      {/* Heading Group */}
      <div className="flex items-center gap-2 border-b border-border pb-2">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
          <Building2 className="h-4 w-4" />
        </div>
        <div className="flex items-baseline gap-2">
          <h3
            id={`city-heading-${group.city}`}
            className="text-xl font-bold tracking-tight text-foreground"
          >
            {group.city}
          </h3>
          <span className="text-xs font-semibold text-muted-foreground bg-muted px-2 py-0.5 rounded-full">
            {group.totalListings} Total Properti
          </span>
        </div>
      </div>

      {/* Grid List Sub-Area */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {group.areas.map((area) => (
          <AreaCard
            key={area.name}
            areaName={area.name}
            count={area.count}
            image={area.image}
          />
        ))}
      </div>
    </section>
  );
});

CitySection.displayName = "CitySection";
