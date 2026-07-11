import ListingsPageChild from "@/components/pages/listings/ListingPageChild";

import { Suspense } from "react";
import { Skeleton } from "@/components/ui";
import type { Metadata } from "next";


export const metadata: Metadata = {
  title: "Jelajahi Akomodasi",
  description: "Temukan hotel, villa, rumah, dan resort dengan filter dan sorting lengkap.",
};

export default function ListingsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Jelajahi Akomodasi</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Temukan penginapan terbaik sesuai kebutuhan perjalanan Anda
          </p>
        </div>
        <Suspense fallback={<Skeleton className="h-10 w-48 rounded-xl" />}>
          <ListingsPageChild />
        </Suspense>
      </div>
    </div>
  );
}
