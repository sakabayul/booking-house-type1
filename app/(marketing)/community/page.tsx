import { CommunityHero } from "@/components/pages/community/CommunityHero";
import { ExperienceSection } from "@/components/pages/community/ExperienceSection";
import { EventsSection } from "@/components/pages/community/EventsSection";
import { PerksSection } from "@/components/pages/community/PerksSection";
import { BrandPartners } from "@/components/pages/community/BrandPartners";
import { SocialConnect } from "@/components/pages/community/SocialConnect";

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