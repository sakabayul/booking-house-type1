import Link from "next/link";

import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import { PropertyHeader } from "@/components/pages/listings/listings-detail/PropertyHeader";
import { fetchPropertyBySlug } from "@/services/property-service";
import { PropertyDescription } from "@/components/pages/listings/listings-detail/PropertyDescription";
import { AmenitiesList, ReviewsSection, PhotoGallery, BookingCard } from "@/features/property-details";


interface PropertyDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: PropertyDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const property = await fetchPropertyBySlug(slug);

  if (!property) return { title: "Properti Tidak Ditemukan" };

  return {
    title: `${property.name} - Sewa Properti di ${property.location}`,
    description: property.description.slice(0, 160),
    openGraph: {
      title: property.name,
      description: property.description.slice(0, 160),
      images: [{ url: property.images[0] }],
    },
  };
}

export default async function PropertyDetailPage({
  params,
}: PropertyDetailPageProps) {
  const { slug } = await params;
  const property = await fetchPropertyBySlug(slug);

  if (!property) {
    notFound();
  }

  const categoryLabel = property.category.charAt(0).toUpperCase() + property.category.slice(1);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Accommodation",
    // "@id": `https://domainanda.com/listings/${property.slug}`,
    // url: `https://domainanda.com/listings/${property.slug}`,
    name: property.name,
    description: property.description,
    image: property.images,
    address: {
      "@type": "PostalAddress",
      addressLocality: property.location,
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: property.rating,
      reviewCount: property.reviewCount,
    },
    offers: {
      "@type": "Offer",
      price: property.pricePerNight,
      priceCurrency: "IDR",
      availability: "https://schema.org/InStock",
    },
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Navigasi Breadcrumb */}
      <nav aria-label="Breadcrumb" className="mb-6">
        <Link
          href="/listings"
          className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-muted-foreground transition-colors duration-200 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-md p-1"
        >
          <ArrowLeft className="h-4 w-4" />
          Kembali ke katalog
        </Link>
      </nav>

      {/* Media Gallery Header */}
      <PhotoGallery images={property.images} name={property.name} />

      {/* Layout Grid Layout Utama */}
      <div className="mt-8 grid gap-8 lg:grid-cols-3">
        {/* KOLOM KIRI: Detail Utama Properti */}
        <main className="space-y-10 lg:col-span-2">
          <section className="border-b border-border/60 pb-8">
            {/* 1. Sub Komponen Header */}
            <PropertyHeader
              name={property.name}
              location={property.location}
              categoryLabel={categoryLabel}
              rating={property.rating}
              reviewCount={property.reviewCount}
            />
            {/* 2. Sub Komponen Deskripsi */}
            <PropertyDescription description={property.description} />
          </section>

          {/* Fasilitas */}
          <AmenitiesList amenities={property.amenities} />

          {/* Tampilan Mobile Booking Card */}
          <section
            className="block sm:hidden"
            aria-label="Formulir Pemesanan Mobile"
          >
            <BookingCard property={property} />
          </section>

          {/* Ulasan */}
          <ReviewsSection
            id={property.id}
            rating={property.rating}
            reviewCount={property.reviewCount}
          />
        </main>

        {/* KOLOM KANAN: Tampilan Desktop Sidebar (Sticky) */}
        <div className="hidden sm:block">
          <BookingCard property={property} />
        </div>
      </div>
    </div>
  );
}
