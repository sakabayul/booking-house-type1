import { delay } from "@/utils";
import { AMENITIES } from "@/services/mock-data";


export async function fetchAmenities() {
  await delay(200);
  return AMENITIES;
}