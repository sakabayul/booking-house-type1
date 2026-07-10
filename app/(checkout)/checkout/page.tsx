"use client";

import { Suspense } from "react";
import { useQuery } from "@tanstack/react-query";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { fetchPropertyById } from "@/services/property-service";
import { useBookingStore } from "@/stores/search-store";
import { CheckoutForm } from "@/features/checkout/components/checkout-form";
import { OrderSummary } from "@/features/checkout/components/order-summary";
import { Skeleton } from "@/components/ui/skeleton";

function CheckoutContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const propertyId = searchParams.get("propertyId");
  const { checkIn, checkOut, guests, nights, propertyId: draftPropertyId } = useBookingStore();

  const id = propertyId ?? draftPropertyId;

  const { data: property, isPending } = useQuery({
    queryKey: ["property", id],
    queryFn: () => fetchPropertyById(id!),
    enabled: !!id,
  });

  if (!id || !checkIn || !checkOut) {
    return (
      <div className="py-24 text-center">
        <h1 className="text-2xl font-bold text-foreground">Data booking tidak lengkap</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Silakan pilih tanggal check-in dan check-out terlebih dahulu.
        </p>
        <Link href="/listings" className="mt-4 inline-block text-primary hover:underline">
          Jelajahi properti
        </Link>
      </div>
    );
  }

  if (isPending) {
    return (
      <div className="grid gap-8 lg:grid-cols-3">
        <Skeleton className="h-96 lg:col-span-2 rounded-2xl" />
        <Skeleton className="h-80 rounded-2xl" />
      </div>
    );
  }

  if (!property) {
    router.push("/listings");
    return null;
  }

  return (
    <div className="grid gap-8 lg:grid-cols-3">
      <div className="lg:col-span-2">
        <CheckoutForm property={property} />
      </div>
      <div>
        <OrderSummary
          property={property}
          checkIn={checkIn}
          checkOut={checkOut}
          guests={guests}
          nights={nights}
        />
      </div>
    </div>
  );
}

export default function CheckoutPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <Link
        href="/listings"
        className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors duration-200 hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" />
        Kembali
      </Link>

      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground">Checkout</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Lengkapi data tamu dan pilih metode pembayaran
        </p>
      </div>

      <Suspense
        fallback={
          <div className="grid gap-8 lg:grid-cols-3">
            <Skeleton className="h-96 lg:col-span-2 rounded-2xl" />
            <Skeleton className="h-80 rounded-2xl" />
          </div>
        }
      >
        <CheckoutContent />
      </Suspense>
    </div>
  );
}
