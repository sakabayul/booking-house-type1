import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { fetchPropertyBySlug } from "@/services/property-service";
import { ArrowLeft, Star, MapPin } from "lucide-react";
import { AmenitiesList, BookingCard, ReviewsSection, PhotoGallery } from "@/features/property-details";

interface PropertyDetailPageProps {
  params: Promise<{ slug: string }>;
}

export default async function PropertyDetailPage({ params }: PropertyDetailPageProps) {
  const { slug } = await params;
  const property = await fetchPropertyBySlug(slug);

  
  if (!property) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-24 text-center sm:px-6 lg:px-8">
        <h1 className="text-2xl font-bold text-foreground">Properti tidak ditemukan</h1>
        <Link href="/listings" className="mt-4 inline-block text-sm text-primary hover:underline">
          Kembali ke katalog
        </Link>
      </div>
    );
  }

  const categoryLabel = property.category.charAt(0).toUpperCase() + property.category.slice(1);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <Link
        href="/listings"
        className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors duration-200 hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" />
        Kembali ke katalog
      </Link>
      
      {/* Section Informasi Gambar Header */}
      <PhotoGallery images={property.images} name={property.name} />

      <div className="mt-8 grid gap-8 lg:grid-cols-3">
        <div className="space-y-12 lg:col-span-2">

          {/* Section Informasi Name, Location, Rating, Description */}
          <div>
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <h1 className="text-2xl font-bold text-foreground md:text-3xl">{property.name}</h1>
                <p className="mt-2 flex items-center gap-1 text-sm text-muted-foreground">
                  <MapPin className="h-4 w-4" />
                  {property.location}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Badge variant="outline">{categoryLabel}</Badge>
                <div className="flex items-center gap-1 text-sm font-semibold text-accent">
                  <Star className="h-4 w-4 fill-current" />
                  {property.rating}
                  <span className="font-normal text-muted-foreground">
                    ({property.reviewCount} ulasan)
                  </span>
                </div>
              </div>
            </div>
            <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
              {property.description}
            </p>
          </div>

          {/* Section Informasi Amenities List */}
          <AmenitiesList amenities={property.amenities} />

          {/* Mobile Tampilan. Aside Informasi Harga, Atur Booking, dan Pesan */}
          <aside className="block sm:hidden">
            <BookingCard property={property} />
          </aside>

          {/* Section Informasi Reviews */}
          <ReviewsSection
            id={property.id}
            rating={property.rating}
            reviewCount={property.reviewCount}
          />
        </div>
        
        {/* Aside Informasi Harga, Atur Booking, dan Pesan */}
        <aside className="hidden sm:block">
          <BookingCard property={property} />
        </aside>
      </div>
    </div>
  );
}
