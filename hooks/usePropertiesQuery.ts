import { useQuery } from '@tanstack/react-query';
import { fetchFeaturedProperties, fetchPropertyReviews } from "@/services/property-service";


export function useFeaturedProperties() {
  return useQuery({
    queryKey: ['featured-properties'],
    queryFn: () => fetchFeaturedProperties(),
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes (formerly cacheTime)
  });
}


export function usePropertiesReviews(id: string) {
  return useQuery({
    queryKey: ["properties-reviews", id],
    queryFn: () => fetchPropertyReviews(id),
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes (formerly cacheTime)
  });
}