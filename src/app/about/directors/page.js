import PageHeader from "@/components/common/PageHeader";
import DirectorsSection from "@/components/about/DirectorsSection";
import AboutCta from "@/components/about/AboutCta";

export const metadata = {
  title: "Our Director",
  description: "Meet the Board of Directors of GCCI International LLP, the leaders behind the mission of sustainable performance improvement and global competitiveness.",
};

export default function DirectorsPage() {
  return (
    <>
      <PageHeader
        title="Our Director"
        crumbs={["About Us", "Our Director"]}
        description="The leaders behind GCCI’s mission of enabling sustainable performance improvement and global competitiveness."
      />
      <DirectorsSection />
      <AboutCta />
    </>
  );
}