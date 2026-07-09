"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { cn } from "@/utils/utils";
import type { AccommodationCategory } from "@/types";
import { Button } from "@/components/ui";

const CATEGORIES: { value: AccommodationCategory; label: string }[] = [
  { value: "all", label: "Semua" },
  { value: "hotel", label: "Hotel" },
  { value: "villa", label: "Villa" },
  { value: "house", label: "Rumah" },
  { value: "resort", label: "Resort" },
];

export function CategoryTabs() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const activeCategory = (searchParams.get("category") as AccommodationCategory) || "all";

  const handleCategoryChange = (category: AccommodationCategory) => {
    const params = new URLSearchParams(searchParams.toString());
    if (category === "all") {
      params.delete("category");
    } else {
      params.set("category", category);
    }
    router.push(`/listings?${params.toString()}`);
  };

  return (
    <div className="flex flex-wrap gap-2">
      {CATEGORIES.map((cat) => (
        <Button
          key={cat.value}
          onClick={() => handleCategoryChange(cat.value)}
          className={cn(
            "px-5 py-2.5 text-sm font-medium transition-all duration-200 active:scale-95",
            activeCategory === cat.value
              ? "bg-primary text-primary-foreground shadow-sm"
              : "bg-muted text-muted-foreground hover:bg-secondary hover:shadow-sm",
          )}
        >
          {cat.label}
        </Button>
      ))}
    </div>
  );
}
