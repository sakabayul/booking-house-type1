import { delay } from "@/utils";
import { PROPERTIES } from "@/services/mock-data";
import type { Property, PropertyFilters } from "@/types";


const MOCK_DELAY = 600;

function filterProperties(filters: PropertyFilters): Property[] {
  let results = [...PROPERTIES];

  if (filters.category && filters.category !== "all") {
    results = results.filter((p) => p.category === filters.category);
  }

  if (filters.location) {
    const query = filters.location.toLowerCase();
    results = results.filter(
      (p) =>
        p.location.toLowerCase().includes(query) ||
        p.city.toLowerCase().includes(query) ||
        p.name.toLowerCase().includes(query),
    );
  }

  if (filters.minPrice !== undefined) {
    results = results.filter((p) => p.pricePerNight >= filters.minPrice!);
  }

  if (filters.maxPrice !== undefined) {
    results = results.filter((p) => p.pricePerNight <= filters.maxPrice!);
  }

  if (filters.minRating !== undefined) {
    results = results.filter((p) => p.rating >= filters.minRating!);
  }

  if (filters.amenities && filters.amenities.length > 0) {
    results = results.filter((p) =>
      filters.amenities!.every((id) => p.amenities.some((a) => a.id === id)),
    );
  }

  if (filters.cancellationPolicy) {
    results = results.filter((p) => p.cancellationPolicy === filters.cancellationPolicy);
  }

  switch (filters.sort) {
    case "price_asc":
      results.sort((a, b) => a.pricePerNight - b.pricePerNight);
      break;
    case "price_desc":
      results.sort((a, b) => b.pricePerNight - a.pricePerNight);
      break;
    case "rating":
      results.sort((a, b) => b.rating - a.rating);
      break;
    default:
      results.sort((a, b) => Number(b.featured) - Number(a.featured));
  }

  return results;
}

export async function fetchProperties(filters: PropertyFilters = {}): Promise<Property[]> {
  await delay(MOCK_DELAY);
  return filterProperties(filters);
}