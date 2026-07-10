import { useQuery } from '@tanstack/react-query';
import { fetchPromoSlides } from '../services/carousel.service';


export function usePromoCarousel() {
  return useQuery({
    queryKey: ['promo-carousel'],
    queryFn: () => fetchPromoSlides(),
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes (formerly cacheTime)
  });
}