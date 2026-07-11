"use client";

import PropertyGrid from "@/features/property-grid";

import { Section } from "@/components/common";
import { useFeaturedProperties } from "@/hooks/usePropertiesQuery";


export default function FeaturedSection() {
  const { data = [], isPending } = useFeaturedProperties();

  return (
    <Section
      title="Properti Unggulan"
      description="Pilihan terbaik dengan rating tinggi dan fasilitas lengkap"
    >
      <PropertyGrid data={data} isPending={isPending} />
    </Section>
  );
}
