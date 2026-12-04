export const navigation = [
  { label: "Home", href: "/" },
  {
    label: "About Us",
    children: [
      { label: "Company History", href: "/about" },
      { label: "Our Director", href: "/about/directors" },
      { label: "Our Journey", href: "/about/journey" },
      { label: "Awards And Certifications", href: "/about/awards" },
    ],
  },
  {
    label: "Services",
    children: [
      { label: "Advocacy & Capability Development", href: "/services/advocacy-assessment" },
      { label: "Global Expertise & Industry Automation", href: "/services/industry-automation" },
      { label: "Maintenance Software, IT, IoT & AI", href: "/services/maintenance-it-iot-ai" },
      { label: "TPM Software (Subscription)", href: "/services/tpm-software" },
    ],
  },
  { label: "Activity", href: "/activity" },
  { label: "News", href: "/news" },
  { label: "Gallery", href: "/gallery" },
  { label: "Training Program", href: "/training" },
  { label: "Contact Us", href: "/contact", cta: true },
];