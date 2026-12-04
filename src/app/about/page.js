import PageHeader from "@/components/common/PageHeader";
import CompanyStory from "@/components/about/CompanyStory";
import MissionVision from "@/components/about/MissionVision";
import WhatWeDo from "@/components/about/WhatWeDo";
import WhyUs from "@/components/about/WhyUs";
import AboutCta from "@/components/about/AboutCta";

export const metadata = {
  title: "Company History",
  description: "Founded in 2017, GCCI International LLP delivers business consulting, process automation and vision-based inspection through global expertise.",
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        title="Company History"
        crumbs={["About Us", "Company History"]}
        description="From a 2017 start to GCCI International LLP, built on global expertise and trusted partnerships."
      />
      <CompanyStory />
      <MissionVision />
      <WhatWeDo />
      <WhyUs />
      <AboutCta />
    </>
  );
}