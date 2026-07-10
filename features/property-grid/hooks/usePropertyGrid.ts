import { useQuery } from '@tanstack/react-query';
import { fetchProperties } from '../services/property.service';
import { PropertyFilters } from '@/types';


export function useProperties(filters: PropertyFilters) {
  return useQuery({
    queryKey: ["properties", filters],
    queryFn: () => fetchProperties(filters),
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes (formerly cacheTime)
  });
}