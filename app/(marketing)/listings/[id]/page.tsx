"use client";

import { use } from "react";
import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import { ArrowLeft, Star, MapPin } from "lucide-react";
import { fetchPropertyById, fetchPropertyReviews } from "@/services/property-service";
import { PhotoGallery } from "@/features/property-details/components/photo-gallery";
import { AmenitiesList } from "@/features/property-details/components/amenities-list";
import { BookingCard } from "@/features/property-details/components/booking-card";
import { ReviewsSection } from "@/features/property-details/components/reviews-section";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";

interface PropertyDetailPageProps {
  params: Promise<{ id: string }>;
}

function PropertyDetailSkeleton() {
  return (
    <div className="mx-auto max-w-7xl space-y-8 px-4 py-12 sm:px-6 lg:px-8">
      <Skeleton className="h-8 w-48" />
      <Skeleton className="aspect-[21/9] w-full rounded-2xl" />
      <div className="grid gap-8 lg:grid-cols-3">
        <div className="space-y-4 lg:col-span-2">
          <Skeleton className="h-10 w-3/4" />
          <Skeleton className="h-4 w-1/2" />
          <Skeleton className="h-32 w-full" />
        </div>
        <Skeleton className="h-96 w-full rounded-2xl" />
      </div>
    </div>
  );
}

export default function PropertyDetailPage({ params }: PropertyDetailPageProps) {
  const { id } = use(params);

  const { data: property, isPending, isError } = useQuery({
    queryKey: ["property", id],
    queryFn: () => fetchPropertyById(id),
  });

  const { data: reviews } = useQuery({
    queryKey: ["property-reviews", id],
    queryFn: () => fetchPropertyReviews(id),
    enabled: !!property,
  });

  if (isPending) return <PropertyDetailSkeleton />;

  if (isError || !property) {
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

      <PhotoGallery images={property.images} name={property.name} />

      <div className="mt-8 grid gap-8 lg:grid-cols-3">
        <div className="space-y-12 lg:col-span-2">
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

          <section className="space-y-4">
            <h2 className="text-xl font-bold text-foreground">Fasilitas</h2>
            <AmenitiesList amenities={property.amenities} />
          </section>

          <ReviewsSection
            reviews={reviews ?? []}
            rating={property.rating}
            reviewCount={property.reviewCount}
          />
        </div>

        <div>
          <BookingCard property={property} />
        </div>
      </div>
    </div>
  );
}
