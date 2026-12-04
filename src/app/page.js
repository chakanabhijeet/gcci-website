import Hero from "@/components/home/Hero";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import ServicesPreview from "@/components/home/ServicesPreview";
import StatsCounter from "@/components/home/StatsCounter";
import PartnersGrid from "@/components/home/PartnersGrid";
import Alliances from "@/components/home/Alliances";
import NewsPreview from "@/components/home/NewsPreview";
import CtaBanner from "@/components/home/CtaBanner";

export default function HomePage() {
  return (
    <>
      <Hero />
      <WhyChooseUs />
      <ServicesPreview />
      <StatsCounter />
      <PartnersGrid />
      <Alliances />
      <NewsPreview />
      <CtaBanner />
    </>
  );
}