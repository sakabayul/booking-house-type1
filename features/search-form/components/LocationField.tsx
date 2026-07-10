"use client";

import * as React from "react";
import { MapPin } from "lucide-react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";

interface LocationFieldProps {
  value: string;
  onChange: (val: string) => void;
}

export const LocationField = React.memo(({ value, onChange }: LocationFieldProps) => {
  return (
    <div className="relative flex flex-1 flex-col px-4 py-2 hover:bg-accent/40 rounded-2xl md:rounded-l-full transition-colors group">
      <Label
        htmlFor="search-location"
        className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground"
      >
        <MapPin className="h-3.5 w-3.5 text-primary" />
        Lokasi
      </Label>
      <Input
        id="search-location"
        type="text"
        placeholder="Mau menginap di mana?"
        value={value || ""}
        onChange={(e) => onChange(e.target.value)}
        className="rounded-none mt-0.5 h-7 w-full border-0 bg-transparent p-0 text-sm font-medium placeholder:text-muted-foreground/70 shadow-none focus-visible:ring-0 focus-visible:outline-none"
      />
      <div className="hidden md:block absolute right-0 top-1/4 h-1/2 w-px bg-border group-hover:bg-transparent transition-colors" />
    </div>
  );
});

LocationField.displayName = "LocationField";