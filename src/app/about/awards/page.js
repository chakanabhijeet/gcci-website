import AwardsBanner from "@/components/about/AwardsBanner";
import AwardsGallery from "@/components/about/AwardsGallery";
import AboutCta from "@/components/about/AboutCta";

export const metadata = {
  title: "Awards And Certifications",
  description: "Recognized for excellence, celebrated for innovation: GCCI’s awards and certifications.",
};

export default function AwardsPage() {
  return (
    <>
      <AwardsBanner />
      <AwardsGallery />
      <AboutCta />
    </>
  );
}