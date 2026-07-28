export type Brand = {
  name: string;
  slug: string;
  logo?: string;
  vehicleImage: string;
  modelKey?: string;
};

export type BrandCategory = {
  key: "parts" | "engines" | "transmissions";
  basePath: "/used-auto-parts" | "/used-engines" | "/used-transmissions";
  label: string;
  singularLabel: string;
  shortLabel: string;
  heroImage: string;
  heroAlt: string;
  eyebrow: string;
};

export const brands: readonly Brand[] = [
  { name: "Acura", slug: "acura", logo: "1.svg", vehicleImage: "/Brands_pages_images/acura-hero.jpg" },
  { name: "Audi", slug: "audi", logo: "2.svg", vehicleImage: "/Brands_pages_images/audi-hero.jpg" },
  { name: "BMW", slug: "bmw", logo: "3.svg", vehicleImage: "/Brands_pages_images/bmw-hero.jpg" },
  { name: "Buick", slug: "buick", logo: "4.svg", vehicleImage: "/Brands_pages_images/buick-hero.jpg" },
  { name: "Cadillac", slug: "cadillac", logo: "5.svg", vehicleImage: "/Brands_pages_images/cadillac-hero.jpg" },
  { name: "Chevrolet", slug: "chevrolet", logo: "6.svg", vehicleImage: "/Brands_pages_images/chevrolet-hero.jpg", modelKey: "Chevy" },
  { name: "Chrysler", slug: "chrysler", logo: "7.svg", vehicleImage: "/Brands_pages_images/chrysler-hero.jpg" },
  { name: "Dodge", slug: "dodge", logo: "8.svg", vehicleImage: "/Brands_pages_images/dodge-hero.jpg" },
  { name: "Ford", slug: "ford", logo: "9.svg", vehicleImage: "/Brands_pages_images/ford-hero.jpg" },
  { name: "GMC", slug: "gmc", logo: "gmc11.svg", vehicleImage: "/Brands_pages_images/gmc-hero.jpg" },
  { name: "Honda", slug: "honda", logo: "10.svg", vehicleImage: "/Brands_pages_images/honda.png" },
  { name: "Hyundai", slug: "hyundai", logo: "12.svg", vehicleImage: "/Brands_pages_images/hyundai-hero.jpg" },
  { name: "Infiniti", slug: "infiniti", logo: "infinitilogo14.svg", vehicleImage: "/Brands_pages_images/infiniti-hero.jpg" },
  { name: "Isuzu", slug: "isuzu", logo: "isuzu15.svg", vehicleImage: "/Brands_pages_images/isuzu-hero.jpg" },
  { name: "Jaguar", slug: "jaguar", logo: "jaguar.svg", vehicleImage: "/Brands_pages_images/jaguar-hero.jpg" },
  { name: "Jeep", slug: "jeep", logo: "17.svg", vehicleImage: "/Brands_pages_images/jeep-hero.jpg" },
  { name: "Kia", slug: "kia", logo: "18.svg", vehicleImage: "/Brands_pages_images/kia-hero.jpg" },
  { name: "Land Rover", slug: "land-rover", logo: "landrover.svg", vehicleImage: "/Brands_pages_images/landrover-hero.jpg", modelKey: "LandRover" },
  { name: "Lexus", slug: "lexus", logo: "20.svg", vehicleImage: "/Brands_pages_images/lexus-hero.jpg" },
  { name: "Lincoln", slug: "lincoln", logo: "lincoIn.svg", vehicleImage: "/Brands_pages_images/lincoln-hero.jpg" },
  { name: "Mazda", slug: "mazda", logo: "22.svg", vehicleImage: "/Brands_pages_images/mazda-hero.jpg" },
  { name: "Mercedes", slug: "mercedes", logo: "23.svg", vehicleImage: "/Brands_pages_images/mercedes-hero.jpg" },
  { name: "Mitsubishi", slug: "mitsubishi", logo: "mitsubishi.svg", vehicleImage: "/Brands_pages_images/mitsubishi-hero.jpg" },
  { name: "Nissan", slug: "nissan", logo: "24.svg", vehicleImage: "/Brands_pages_images/nissan-hero.jpg" },
  { name: "Pontiac", slug: "pontiac", logo: "pontiac.svg", vehicleImage: "/Brands_pages_images/pontiac-hero.jpg" },
  { name: "Porsche", slug: "porsche", logo: "porsche.svg", vehicleImage: "/Brands_pages_images/porsche-hero.jpg" },
  { name: "Saab", slug: "saab", logo: "saab.svg", vehicleImage: "/Brands_pages_images/saab-hero.jpg" },
  { name: "Saturn", slug: "saturn", logo: "saturn.svg", vehicleImage: "/Brands_pages_images/saturn-hero.jpg" },
  { name: "Subaru", slug: "subaru", logo: "32.svg", vehicleImage: "/Brands_pages_images/subaru-hero.jpg" },
  { name: "Suzuki", slug: "suzuki", logo: "suzuki.svg", vehicleImage: "/Brands_pages_images/suzuki-hero.jpg" },
  { name: "Toyota", slug: "toyota", logo: "34.svg", vehicleImage: "/Brands_pages_images/toyota-hero.jpg" },
  { name: "Volkswagen", slug: "volkswagen", logo: "35.svg", vehicleImage: "/Brands_pages_images/volkswagen-hero.jpg" },
  { name: "Volvo", slug: "volvo", logo: "volvo.svg", vehicleImage: "/Brands_pages_images/volvo-hero.jpg" },
];

export const brandCategories = {
  parts: {
    key: "parts",
    basePath: "/used-auto-parts",
    label: "used OEM auto parts",
    singularLabel: "used OEM auto part",
    shortLabel: "used auto parts",
    heroImage: "/optimized/hero-auto-parts.webp",
    heroAlt: "Vehicle service bay with replacement auto parts",
    eyebrow: "Used OEM Auto Parts",
  },
  engines: {
    key: "engines",
    basePath: "/used-engines",
    label: "used OEM engines",
    singularLabel: "used OEM engine",
    shortLabel: "used engines",
    heroImage: "/optimized/hero-engines.webp",
    heroAlt: "Mechanic inspecting an engine bay",
    eyebrow: "Used OEM Engines",
  },
  transmissions: {
    key: "transmissions",
    basePath: "/used-transmissions",
    label: "used OEM transmissions",
    singularLabel: "used OEM transmission",
    shortLabel: "used transmissions",
    heroImage: "/optimized/hero-transmissions.webp",
    heroAlt: "Automotive drivetrain parts in a repair shop",
    eyebrow: "Used OEM Transmissions",
  },
} as const satisfies Record<string, BrandCategory>;

export function getBrandBySlug(slug: string) {
  return brands.find((brand) => brand.slug === slug);
}

export function getBrandPageParams() {
  return brands.map((brand) => ({ brand: brand.slug }));
}
