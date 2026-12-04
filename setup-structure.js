// setup-structure.js
// Run from the ROOT of your Next.js project (the folder with package.json):
//   node setup-structure.js
// Safe to re-run: existing files are never overwritten.

const fs = require("fs");
const path = require("path");

const root = process.cwd();

if (!fs.existsSync(path.join(root, "package.json"))) {
  console.error("package.json not found. Run this from your project root.");
  process.exit(1);
}

// ---------- 1. Folders ----------
const folders = [
  // images
  "public/images/logo",
  "public/images/backgrounds",
  "public/images/clients",
  "public/images/hero",
  "public/images/general",
  "public/images/gallery",
  "public/images/news",
  "public/images/team",
  // app routes
  "src/app/about/directors",
  "src/app/about/journey",
  "src/app/about/awards",
  "src/app/services/[slug]",
  // components
  "src/components/layout",
  "src/components/home",
  "src/components/about",
  "src/components/services",
  // data + lib
  "src/data",
  "src/lib",
];

// ---------- 2. File templates ----------
const page = (name, title) =>
  `export default function ${name}() {
  return (
    <main>
      <h1>${title}</h1>
    </main>
  );
}
`;

const component = (name) =>
  `export default function ${name}() {
  return <div>${name}</div>;
}
`;

const dataFile = (exportName) => `export const ${exportName} = [];\n`;

const files = {
  // pages
  "src/app/about/page.js": page("AboutPage", "About Us"),
  "src/app/about/directors/page.js": page("DirectorsPage", "Our Director"),
  "src/app/about/journey/page.js": page("JourneyPage", "Our Journey"),
  "src/app/about/awards/page.js": page(
    "AwardsPage",
    "Awards and Certifications"
  ),
  "src/app/services/page.js": page("ServicesPage", "Services"),
  "src/app/services/[slug]/page.js": `export default async function ServicePage({ params }) {
  const { slug } = await params;
  return (
    <main>
      <h1>Service: {slug}</h1>
    </main>
  );
}
`,

  // layout components
  "src/components/layout/Navbar.js": component("Navbar"),
  "src/components/layout/MobileMenu.js": component("MobileMenu"),
  "src/components/layout/Footer.js": component("Footer"),

  // home components
  "src/components/home/Hero.js": component("Hero"),
  "src/components/home/WhyChooseUs.js": component("WhyChooseUs"),
  "src/components/home/ServicesPreview.js": component("ServicesPreview"),
  "src/components/home/StatsCounter.js": component("StatsCounter"),
  "src/components/home/PartnersGrid.js": component("PartnersGrid"),
  "src/components/home/NewsPreview.js": component("NewsPreview"),

  // services components
  "src/components/services/ServiceCard.js": component("ServiceCard"),

  // data
  "src/data/navigation.js": dataFile("navigation"),
  "src/data/services.js": dataFile("services"),
  "src/data/values.js": dataFile("values"),
  "src/data/partners.js": dataFile("partners"),

  // lib
  "src/lib/utils.js": `export function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}
`,

  // keep empty image folders in git
  "public/images/clients/.gitkeep": "",
  "public/images/logo/.gitkeep": "",
  "public/images/backgrounds/.gitkeep": "",
  "public/images/hero/.gitkeep": "",
  "public/images/general/.gitkeep": "",
  "public/images/gallery/.gitkeep": "",
  "public/images/news/.gitkeep": "",
  "public/images/team/.gitkeep": "",
};

// ---------- 3. Create ----------
let foldersMade = 0;
let filesMade = 0;
let filesSkipped = 0;

for (const dir of folders) {
  const full = path.join(root, dir);
  if (!fs.existsSync(full)) {
    fs.mkdirSync(full, { recursive: true });
    foldersMade++;
  }
}

for (const [file, content] of Object.entries(files)) {
  const full = path.join(root, file);
  if (fs.existsSync(full)) {
    filesSkipped++;
    continue;
  }
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, content);
  filesMade++;
}

console.log(`Folders created : ${foldersMade}`);
console.log(`Files created   : ${filesMade}`);
console.log(`Files skipped   : ${filesSkipped} (already existed)`);
console.log("Done. Now run: npm run dev");