import { CitySection } from "@/components/pages/locations/CitySection";
import { LocationHero } from "@/components/pages/locations/LocationHero";
import type { Metadata } from "next";
import { PROPERTIES, AREA_IMAGES } from "@/services/mock-data";
import type { CityGroup, Property } from "@/types";


export const metadata: Metadata = {
  title: "Lokasi",
  description: "Cari tahu lokasi terbaik dan terdekat untuk akomodasi Anda.",
};

// Fungsi Utilitas Mengelompokkan Data Properti Berdasarkan City & Area
function getGroupedLocations(properties: Property[]): CityGroup[] {
  const map: Record<string, Record<string, number>> = {};

  properties.forEach((p) => {
    if (!map[p.city]) map[p.city] = {};
    map[p.city][p.area] = (map[p.city][p.area] || 0) + 1;
  });

  return Object.keys(map).map((cityName) => {
    const areas = Object.keys(map[cityName]).map((areaName) => ({
      name: areaName,
      count: map[cityName][areaName],
      image: AREA_IMAGES[areaName] || AREA_IMAGES.Default,
    }));

    const totalListings = areas.reduce((sum, item) => sum + item.count, 0);

    return {
      city: cityName,
      totalListings,
      areas,
    };
  });
}

export default async function LocationsPage() {
  // Pengelompokan diproses sekali di server-side sebelum dikirim ke pengguna
  const groupedCities = getGroupedLocations(PROPERTIES);

  return (
    <main className="min-h-screen bg-background text-foreground ">
      {/* HERO SECTION COMPONENT BERGAMBAR */}
      <LocationHero />
      
      <div className="mx-auto max-w-7xl space-y-12 py-6 md:py-10 px-4 md:px-8">

        {/* CONTAINER UTAMA GRUP KOTA */}
        <div className="space-y-12 pt-2">
          {groupedCities.length > 0 ? (
            groupedCities.map((group) => (
              <CitySection key={group.city} group={group} />
            ))
          ) : (
            <div className="flex h-40 flex-col items-center justify-center rounded-2xl border-2 border-dashed border-border p-6 text-center">
              <p className="text-sm font-medium text-muted-foreground">
                Tidak ada data area saat ini.
              </p>
            </div>
          )}
        </div>

      </div>
    </main>
  );
}