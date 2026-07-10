import { CommunityHero } from "@/components/community/CommunityHero";
import { ExperienceSection } from "@/components/community/ExperienceSection";
import { EventsSection } from "@/components/community/EventsSection";
import { PerksSection } from "@/components/community/PerksSection";
import { BrandPartners } from "@/components/community/BrandPartners";
import { SocialConnect } from "@/components/community/SocialConnect";

export const metadata = {
  title: "Komunitas Stay Booker - Hubungi & Temukan Pengalaman Baru",
  description: "Dapatkan akses event, kurasi partner eksklusif, serta ikuti jejaring sosial media ekosistem akomodasi Stay Booker.",
};

export default function CommunityPage() {
  return (
    <main className="min-h-screen bg-background text-foreground antialiased selection:bg-primary/10">
      <CommunityHero />
      <BrandPartners />
      <ExperienceSection />
      <EventsSection />
      <PerksSection />
      <SocialConnect />
    </main>
  );
}