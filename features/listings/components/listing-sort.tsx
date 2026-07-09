"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Label } from "@/components/ui/label";

const SORT_OPTIONS = [
  { value: "", label: "Rekomendasi" },
  { value: "price_asc", label: "Harga: Termurah" },
  { value: "price_desc", label: "Harga: Termahal" },
  { value: "rating", label: "Rating Terbaik" },
];

export function ListingSort() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const currentSort = searchParams.get("sort") ?? "";

  const handleSort = (value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value) {
      params.set("sort", value);
    } else {
      params.delete("sort");
    }
    router.push(`/listings?${params.toString()}`);
  };

  return (
    <div className="flex items-center gap-3">
      <Label htmlFor="sort" className="normal-case tracking-normal">
        Urutkan:
      </Label>
      <select
        id="sort"
        value={currentSort}
        onChange={(e) => handleSort(e.target.value)}
        className="h-10 rounded-xl border border-input bg-background px-4 text-sm font-medium text-foreground transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-ring"
      >
        {SORT_OPTIONS.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
}
