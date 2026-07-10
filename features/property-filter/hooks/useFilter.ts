import { useQuery } from '@tanstack/react-query';
import { fetchAmenities } from '../services/filter.service';


export function useAmenitiesPopular() {
  return useQuery({
    queryKey: ['amenities-popular'],
    queryFn: () => fetchAmenities(),
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes (formerly cacheTime)
  });
}