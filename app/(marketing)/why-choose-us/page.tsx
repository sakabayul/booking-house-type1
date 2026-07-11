import { HeroSection } from "@/components/pages/why-choose-us/HeroSection";
import { StatsSection } from "@/components/pages/why-choose-us/StatsSection";
import { FeaturesSection } from "@/components/pages/why-choose-us/FeaturesSection";
import { TestimonialsSection } from "@/components/pages/why-choose-us/TestimonialsSection";
import { CtaSection } from "@/components/pages/why-choose-us/CtaSection";

export const metadata = {
  title: "Mengapa Memilih Kami - Stay Booker",
  description: "Cari tahu keunggulan, jaminan kualitas, dan standar operasional profesional akomodasi terbaik di Stay Booker.",
};

export default function WhyChooseUsPage() {
  return (
    <main className="min-h-screen bg-background text-foreground antialiased selection:bg-primary/10">
      {/* 1. Hero Section */}
      <HeroSection />

      {/* 2. Statistik Kepercayaan */}
      <StatsSection />

      {/* 3. Fitur Utama & Value Proposition */}
      <FeaturesSection />

      {/* 4. Validasi Sosial (Testimonial) */}
      <TestimonialsSection />

      {/* 5. Ajakan Aksi (CTA) */}
      <CtaSection />
    </main>
  );
}