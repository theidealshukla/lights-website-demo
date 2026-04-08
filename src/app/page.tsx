import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { WelcomeSection } from "@/components/WelcomeSection";
import { CollectionsSection } from "@/components/CollectionsSection";
import { PartnersSection } from "@/components/PartnersSection";
import { SuramyaSection } from "@/components/SuramyaSection";
import { ConsultationSection } from "@/components/ConsultationSection";
import { InstagramSection } from "@/components/InstagramSection";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <WelcomeSection />
        <CollectionsSection />
        <PartnersSection />
        <SuramyaSection />
        <ConsultationSection />
        <InstagramSection />
      </main>
      <Footer />
    </>
  );
}
