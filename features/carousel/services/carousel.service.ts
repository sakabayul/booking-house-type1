import { delay } from "@/utils";
import { PROMO_SLIDES } from "@/services/mock-data";
import type { PromoSlide } from "../types/carousel.type";

export async function fetchPromoSlides(): Promise<PromoSlide[]> {
  await delay(400);
  return PROMO_SLIDES;
}