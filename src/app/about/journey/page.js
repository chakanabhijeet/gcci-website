import PageHeader from "@/components/common/PageHeader";
import JourneyTimeline from "@/components/about/JourneyTimeline";
import AboutCta from "@/components/about/AboutCta";
import { journeyIntro } from "@/data/journey";

export const metadata = {
  title: "Our Journey",
  description: "From a 2017 start in Pune to GCCI International LLP: the milestones that shaped GCCI’s global TPM, automation and excellence journey.",
};

export default function JourneyPage() {
  return (
    <>
      <PageHeader
        eyebrow={journeyIntro.eyebrow}
        title={journeyIntro.title}
        crumbs={["About Us", "Our Journey"]}
        description={journeyIntro.description}
      />
      <JourneyTimeline />
      <AboutCta />
    </>
  );
}