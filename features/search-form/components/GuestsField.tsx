"use client";

import * as React from "react";
import { Users } from "lucide-react";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger } from "@/components/ui/select";

interface GuestsFieldProps {
  value: number;
  onChange: (val: number) => void;
}

export const GuestsField = React.memo(({ value, onChange }: GuestsFieldProps) => {
  return (
    <div className="relative flex flex-1 flex-col px-4 py-2 hover:bg-accent/40 rounded-2xl md:rounded-r-full transition-colors group md:mr-2">
      <Label className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
        <Users className="h-3.5 w-3.5 text-primary" />
        Tamu
      </Label>
      <Select
        value={value > 0 ? String(value) : "all"}
        onValueChange={(val) => onChange(val === "all" ? 0 : Number(val))}
      >
        <SelectTrigger 
          className="mt-0.5 h-7! w-full border-0 bg-transparent p-0 text-sm font-medium text-left shadow-none focus:outline-none focus:ring-0 text-foreground"
          aria-label="Jumlah tamu"
        >
          <span className="text-foreground">{value} Tamu</span>
        </SelectTrigger>
        
        <SelectContent className="rounded-xl">
          {Array.from({ length: 10 }, (_, i) => i + 1).map((num) => (
            <SelectItem key={num} value={String(num)} className="rounded-lg">
              {num} Tamu
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
});

GuestsField.displayName = "GuestsField";