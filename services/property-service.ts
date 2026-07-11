import { delay } from "@/utils";
import { PROPERTIES, REVIEWS_BY_PROPERTY } from "@/services/mock-data";
import type {
  Booking,
  CheckoutFormData,
  Property,
  PropertyFilters,
  Review,
  SearchParams,
} from "@/types";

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

export async function fetchFeaturedProperties(): Promise<Property[]> {
  await delay(MOCK_DELAY);
  return PROPERTIES.filter((p) => p.featured);
}

export async function fetchPropertyById(id: string): Promise<Property | null> {
  await delay(MOCK_DELAY);
  return PROPERTIES.find((p) => p.id === id) ?? null;
}

export async function fetchPropertyBySlug(slug: string): Promise<Property | null> {
  await delay(MOCK_DELAY);
  const property = PROPERTIES.find((p) => p.slug === slug);

  if (!property) {
    return null;
  }

  return {
      id: property.id,
      slug: property.slug,
      name: property.name,
      category: property.category,
      location: property.location,
      city: property.city,
      area: property.area,
      description: property.description,
      pricePerNight: property.pricePerNight,
      rating: property.rating,
      reviewCount: property.reviewCount,
      images: property.images,
      amenities: property.amenities,
      maxGuests: property.maxGuests,
      bedrooms: property.bedrooms,
      bathrooms: property.bathrooms,
      cancellationPolicy: property.cancellationPolicy,
      promoLabel: property.promoLabel,
      featured: property.featured,
  }
}

export async function fetchPropertyReviews(propertyId: string): Promise<Review[]> {
  await delay(MOCK_DELAY);
  return REVIEWS_BY_PROPERTY[propertyId] ?? [];
}

export async function searchProperties(params: SearchParams): Promise<Property[]> {
  await delay(MOCK_DELAY);
  return filterProperties({
    location: params.location,
    category: params.category,
  });
}

const bookingsStore: Booking[] = [
  {
    id: "book-001",
    propertyId: "prop-001",
    propertyName: "K Club Ubud & Villa Luxury",
    propertyImage: PROPERTIES[0].images[0],
    location: "Ubud, Bali",
    checkIn: "2026-01-15",
    checkOut: "2026-01-18",
    guests: 2,
    nights: 3,
    pricePerNight: 3150000,
    serviceFee: 945000,
    totalPrice: 10395000,
    status: "completed",
    guestName: "Maya Sari",
    guestEmail: "maya@email.com",
    guestPhone: "081234567890",
    paymentMethod: "credit_card",
    bookingCode: "SB-20260115-001",
    createdAt: "2025-12-01T10:00:00Z",
  }
];


export async function createBooking(
  property: Property,
  checkIn: string,
  checkOut: string,
  guests: number,
  nights: number,
  formData: CheckoutFormData,
): Promise<Booking> {
  await delay(1000);

  const serviceFee = Math.round(property.pricePerNight * nights * 0.1);
  const totalPrice = property.pricePerNight * nights + serviceFee;
  const bookingCode = `SB-${Date.now().toString(36).toUpperCase()}`;

  const booking: Booking = {
    id: `book-${Date.now()}`,
    propertyId: property.id,
    propertyName: property.name,
    propertyImage: property.images[0],
    location: property.location,
    checkIn,
    checkOut,
    guests,
    nights,
    pricePerNight: property.pricePerNight,
    serviceFee,
    totalPrice,
    status: "upcoming",
    guestName: formData.guestName,
    guestEmail: formData.guestEmail,
    guestPhone: formData.guestPhone,
    paymentMethod: formData.paymentMethod,
    bookingCode,
    createdAt: new Date().toISOString(),
  };

  bookingsStore.unshift(booking);
  return booking;
}
