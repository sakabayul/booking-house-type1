export type AccommodationCategory = "all" | "hotel" | "villa" | "house" | "resort";

export type CancellationPolicy = "flexible" | "moderate" | "strict";

export type BookingStatus = "upcoming" | "completed" | "cancelled";

export type PaymentMethod = "va" | "credit_card" | "e_wallet";

export interface Amenity {
  id: string;
  label: string;
  icon: string;
  facilities: string
}

export interface Review {
  id: string;
  author: string;
  avatar: string;
  rating: number;
  date: string;
  comment: string;
}



export interface AreaGroup {
  name: string;
  count: number;
  image: string;
}

export interface CityGroup {
  city: string;
  totalListings: number;
  areas: AreaGroup[];
}

export interface Property {
  id: string;
  slug: string;
  name: string;
  category: Exclude<AccommodationCategory, "all">;
  location: string;
  city: string;
  area: string;
  description: string;
  pricePerNight: number;
  rating: number;
  reviewCount: number;
  images: string[];
  amenities: Amenity[];
  maxGuests: number;
  bedrooms: number;
  bathrooms: number;
  cancellationPolicy: CancellationPolicy;
  promoLabel?: string;
  featured: boolean;
}



export interface PropertyFilters {
  category?: AccommodationCategory;
  location?: string;
  minPrice?: number;
  maxPrice?: number;
  minRating?: number;
  amenities?: string[];
  cancellationPolicy?: CancellationPolicy;
  sort?: "price_asc" | "price_desc" | "rating";
}

export interface SearchParams {
  location?: string;
  checkIn?: string;
  checkOut?: string;
  guests?: number;
  category?: AccommodationCategory;
}

export interface Booking {
  id: string;
  propertyId: string;
  propertyName: string;
  propertyImage: string;
  location: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  nights: number;
  pricePerNight: number;
  serviceFee: number;
  totalPrice: number;
  status: BookingStatus;
  guestName: string;
  guestEmail: string;
  guestPhone: string;
  paymentMethod: PaymentMethod;
  bookingCode: string;
  createdAt: string;
}

export interface CheckoutFormData {
  guestName: string;
  guestEmail: string;
  guestPhone: string;
  specialRequests?: string;
  paymentMethod: PaymentMethod;
}
