import { IUser } from "@/models/user.model";
import type { PromoSlide } from "@/features/carousel/types/carousel.type";
import type { Amenity, Property, Review } from "@/types";


export const USER: IUser[] = [
  {
    "id": "USR-000001",
    "role": "guest",
    "status": "active",
    "profile": {
      "firstName": "Akun",
      "lastName": "Tax",
      "fullName": "Akun Tax",
      "avatar": "https://res.cloudinary.com/dnc02dmkf/image/upload/q_auto/f_auto/c_scale,w_800/Type1_Denim-Jacket-1_rrw0bz",
      "gender": "male",
      "birthday": "2000-08-12",
      "bio": "Traveler and digital entrepreneur."
    },
    "contact": {
      "email": "akuntax@example.com",
      "phone": "81234567890",
      "countryCode": "+62",
      "address": {
        "country": "Indonesia",
        "province": "DKI Jakarta",
        "city": "Jakarta Selatan",
        "district": "Kebayoran Baru",
        "postalCode": "12110",
        "fullAddress": "Jl. Melati No.12"
      }
    },
    "preferences": {
      "language": "id",
      "currency": "IDR",
      "timezone": "Asia/Jakarta",
      "darkMode": false,
      "emailNotification": true,
      "pushNotification": true
    },
    "verification": {
      "emailVerified": true,
      "phoneVerified": true,
      "identityVerified": false
    },
    "loyalty": {
      "point": 3250,
      "level": "silver"
    },
    "createdAt": "2025-03-11T10:20:00Z",
    "updatedAt": "2026-07-01T15:30:00Z",
    "lastLoginAt": "2026-07-09T07:00:00Z"
  }
];

export const AMENITIES: Amenity[] = [
  { id: "wifi", label: "WiFi Gratis", icon: "wifi" },
  { id: "pool", label: "Kolam Renang", icon: "waves" },
  { id: "parking", label: "Parkir", icon: "car" },
  { id: "breakfast", label: "Sarapan", icon: "coffee" },
  { id: "ac", label: "AC", icon: "snowflake" },
  { id: "gym", label: "Gym", icon: "dumbbell" },
  { id: "spa", label: "Spa", icon: "sparkles" },
  { id: "kitchen", label: "Dapur", icon: "utensils" },
];

export const PROMO_SLIDES: PromoSlide[] = [
  {
    id: "promo-1",
    title: "Liburan Hemat di Bali",
    subtitle: "Diskon hingga 30% untuk villa premium di Ubud & Seminyak",
    image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=1200&q=80",
    cta: "Lihat Promo",
  },
  {
    id: "promo-2",
    title: "Weekend Getaway Jakarta",
    subtitle: "Hotel bintang 5 dengan harga spesial akhir pekan",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1200&q=80",
    cta: "Pesan Sekarang",
  },
  {
    id: "promo-3",
    title: "Resort Keluarga Terbaik",
    subtitle: "Nikmati fasilitas lengkap untuk liburan bersama keluarga",
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80",
    cta: "Jelajahi Resort",
  },
];

export const PROPERTIES: Property[] = [
  {
    id: "prop-001",
    slug: "k-club-ubud-villa-lux",
    name: "K Club Ubud & Villa Luxury",
    category: "villa",
    location: "Ubud, Bali",
    city: "Bali",
    area: "Ubud",
    description:
      "Villa mewah dengan pemandangan sawah hijau, kolam infinity, dan layanan butler pribadi. Nikmati ketenangan Ubud dengan kenyamanan kelas dunia.",
    pricePerNight: 3150000,
    rating: 4.8,
    reviewCount: 324,
    images: [
      "https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?w=800&q=80",
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80",
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&q=80"
    ],
    amenities: [AMENITIES[0], AMENITIES[1], AMENITIES[2], AMENITIES[4], AMENITIES[6]],
    maxGuests: 6,
    bedrooms: 3,
    bathrooms: 3,
    cancellationPolicy: "flexible",
    promoLabel: "Promo Terbatas",
    featured: true,
  },
  {
    id: "prop-002",
    slug: "grand-horizon-hotel-jakarta",
    name: "Grand Horizon Hotel Jakarta",
    category: "hotel",
    location: "Sudirman, Jakarta Pusat",
    city: "Jakarta",
    area: "Sudirman",
    description:
      "Hotel bisnis premium di jantung Jakarta dengan akses mudah ke pusat finansial. Dilengkapi ruang meeting modern dan restoran internasional.",
    pricePerNight: 1850000,
    rating: 4.6,
    reviewCount: 512,
    images: [
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80",
      "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=800&q=80",
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&q=80",
    ],
    amenities: [AMENITIES[0], AMENITIES[2], AMENITIES[3], AMENITIES[4], AMENITIES[5]],
    maxGuests: 2,
    bedrooms: 1,
    bathrooms: 1,
    cancellationPolicy: "moderate",
    featured: true,
  },
  {
    id: "prop-003",
    slug: "azure-beach-resort-lombok",
    name: "Azure Beach Resort Lombok",
    category: "resort",
    location: "Senggigi, Lombok",
    city: "Lombok",
    area: "Senggigi",
    description:
      "Resort tepi pantai dengan pantai privat, water sports, dan spa world-class. Surga tropis untuk liburan impian Anda.",
    pricePerNight: 4200000,
    rating: 4.9,
    reviewCount: 287,
    images: [
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&q=80",
      "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=800&q=80",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&q=80",
    ],
    amenities: [AMENITIES[0], AMENITIES[1], AMENITIES[3], AMENITIES[5], AMENITIES[6]],
    maxGuests: 4,
    bedrooms: 2,
    bathrooms: 2,
    cancellationPolicy: "flexible",
    promoLabel: "Best Seller",
    featured: true,
  },
  {
    id: "prop-004",
    slug: "cozy-homestay-yogyakarta",
    name: "Cozy Homestay Yogyakarta",
    category: "house",
    location: "Malioboro, Yogyakarta",
    city: "Yogyakarta",
    area: "Malioboro",
    description:
      "Rumah tradisional Jogja yang hangat dan nyaman, dekat Malioboro. Cocok untuk backpacker dan keluarga kecil.",
    pricePerNight: 450000,
    rating: 4.4,
    reviewCount: 156,
    images: [
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&q=80",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&q=80",
    ],
    amenities: [AMENITIES[0], AMENITIES[2], AMENITIES[7]],
    maxGuests: 4,
    bedrooms: 2,
    bathrooms: 1,
    cancellationPolicy: "flexible",
    featured: false,
  },
  {
    id: "prop-005",
    slug: "seminyak-sunset-villa",
    name: "Seminyak Sunset Villa",
    category: "villa",
    location: "Seminyak, Bali",
    city: "Bali",
    area: "Seminyak",
    description:
      "Villa modern 4 kamar dengan rooftop bar dan pemandangan sunset. Berjarak 5 menit jalan kaki ke pantai Seminyak.",
    pricePerNight: 5500000,
    rating: 4.7,
    reviewCount: 198,
    images: [
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&q=80",
    ],
    amenities: [AMENITIES[0], AMENITIES[1], AMENITIES[2], AMENITIES[4], AMENITIES[7]],
    maxGuests: 8,
    bedrooms: 4,
    bathrooms: 4,
    cancellationPolicy: "moderate",
    featured: true,
  },
  {
    id: "prop-006",
    slug: "bandung-mountain-retreat",
    name: "Bandung Mountain Retreat",
    category: "house",
    location: "Dago, Bandung",
    city: "Bandung",
    area: "Dago",
    description:
      "Rumah pegunungan dengan pemandangan lembah hijau, fireplace, dan taman luas. Tempat sempurna untuk staycation.",
    pricePerNight: 980000,
    rating: 4.5,
    reviewCount: 89,
    images: [
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80",
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&q=80",
    ],
    amenities: [AMENITIES[0], AMENITIES[2], AMENITIES[4], AMENITIES[7]],
    maxGuests: 6,
    bedrooms: 3,
    bathrooms: 2,
    cancellationPolicy: "strict",
    featured: false,
  },
  {
    id: "prop-007",
    slug: "marina-bay-resort-surabaya",
    name: "Marina Bay Resort Surabaya",
    category: "resort",
    location: "Kenjeran, Surabaya",
    city: "Surabaya",
    area: "Kenjeran",
    description:
      "Resort keluarga dengan taman hiburan air, kids club, dan restoran seafood segar di tepi laut.",
    pricePerNight: 2100000,
    rating: 4.3,
    reviewCount: 234,
    images: [
      "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=800&q=80",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&q=80",
    ],
    amenities: [AMENITIES[0], AMENITIES[1], AMENITIES[2], AMENITIES[3], AMENITIES[5]],
    maxGuests: 5,
    bedrooms: 2,
    bathrooms: 2,
    cancellationPolicy: "moderate",
    featured: false,
  },
  {
    id: "prop-008",
    slug: "the-heritage-hotel-solo",
    name: "The Heritage Hotel Solo",
    category: "hotel",
    location: "Laweyan, Solo",
    city: "Solo",
    area: "Laweyan",
    description:
      "Hotel heritage dengan arsitektur Jawa klasik, dekat Keraton Solo. Pengalaman budaya yang autentik.",
    pricePerNight: 750000,
    rating: 4.2,
    reviewCount: 167,
    images: [
      "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800&q=80",
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&q=80",
    ],
    amenities: [AMENITIES[0], AMENITIES[2], AMENITIES[3], AMENITIES[4]],
    maxGuests: 2,
    bedrooms: 1,
    bathrooms: 1,
    cancellationPolicy: "flexible",
    featured: false,
  },
];

// Gambar representasi default per area (Fallback aman)
export const AREA_IMAGES: Record<string, string> = {
  Ubud: "https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?w=800&q=80",
  Seminyak: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80",
  Kuningan: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
  Default: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80"
};

export const REVIEWS_BY_PROPERTY: Record<string, Review[]> = {
  "prop-001": [
    {
      id: "rev-1",
      author: "Sarah Wijaya",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80",
      rating: 5,
      date: "2025-11-15",
      comment: "Villa yang luar biasa! Pemandangan sawahnya menakjubkan dan staf sangat ramah.",
    },
    {
      id: "rev-2",
      author: "Budi Santoso",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80",
      rating: 5,
      date: "2025-10-28",
      comment: "Kolam infinity-nya perfect untuk foto. Sarapan lokalnya juga enak banget.",
    },
    {
      id: "rev-3",
      author: "Maya Chen",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80",
      rating: 4,
      date: "2025-09-12",
      comment: "Lokasi tenang dan privat. Hanya sedikit jauh dari pusat Ubud tapi worth it.",
    },
  ],
  "prop-002": [
    {
      id: "rev-4",
      author: "Andi Pratama",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80",
      rating: 5,
      date: "2025-11-20",
      comment: "Perfect untuk business trip. WiFi kencang dan lokasi strategis.",
    },
    {
      id: "rev-5",
      author: "Lisa Hartono",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&q=80",
      rating: 4,
      date: "2025-10-05",
      comment: "Kamar bersih dan breakfast buffet-nya lengkap. Recommended!",
    },
  ],
};
