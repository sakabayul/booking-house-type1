import type { AccommodationCategory } from "@/types";

export const RATING_OPTIONS = [
  { value: "all", label: "Semua Rating" },
  { value: "4.5", label: "⭐ 4.5 Ke atas" },
  { value: "4.0", label: "⭐ 4.0 Ke atas" },
  { value: "3.5", label: "⭐ 3.5 Ke atas" },
] as const;

export const CANCELLATION_OPTIONS = [
  { value: "all", label: "Semua Kebijakan" },
  { value: "flexible", label: "Fleksibel (Gratis batal)" },
  { value: "moderate", label: "Moderat" },
  { value: "strict", label: "Ketat / Non-refundable" },
] as const;

export const CATEGORIES: { value: AccommodationCategory; label: string }[] = [
  { value: "all", label: "Semua" },
  { value: "hotel", label: "Hotel" },
  { value: "villa", label: "Villa" },
  { value: "house", label: "Rumah" },
  { value: "resort", label: "Resort" },
] as const;