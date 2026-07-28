import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, ClipboardCheck, PackageCheck, PhoneCall, SearchCheck, ShieldCheck, Truck } from "lucide-react";

import VehicleSelectorForm from "@/components/forms/vehicle-selector-form/components/VehicleSelectorForm";
import { MODELS_BY_MAKE, PARTS } from "@/components/forms/vehicle-selector-form/lib/vehicle-data";
import BrandVehicleImage from "@/components/sections/brands/BrandVehicleImage";
import Container from "@/components/ui/Container";
import MagneticButton from "@/components/ui/MagneticButton";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { brandCategories, brands, type Brand, type BrandCategory } from "@/lib/brand-pages";

type BrandLandingPageProps = {
  brand: Brand;
  category: BrandCategory;
};

const confidenceItems = [
  "Quality-tested replacement options shipped nationwide",
  "Thoroughly reviewed parts priced for practical savings",
  "OEM-fit components selected for performance and compatibility",
  "Built to keep your vehicle smooth, safe, and road-ready",
];

const popularParts = [
  "Engines and transmissions",
  "AC compressors and condensers",
  "ABS modules and brake components",
  "Bumpers, doors, mirrors, and body parts",
  "Starters, alternators, and wiring",
  "Radiators, fans, hoses, and cooling parts",
  "Window regulators and motors",
  "Suspension and steering components",
  "Headlights, taillights, and switches",
  "Control arms, knuckles, axles, and hubs",
];

const supportSteps = [
  {
    title: "Share Vehicle Details",
    body: "Send the year, make, model, trim, VIN when available, and the part you need so our team can narrow the search.",
    icon: SearchCheck,
  },
  {
    title: "Review Fitment",
    body: "Compatibility details, options, mileage notes, warranty terms, and delivery expectations are checked before you approve a quote.",
    icon: ClipboardCheck,
  },
  {
    title: "Ship With Support",
    body: "Once confirmed, the order is prepared for delivery with support available for freight, tracking, and installation questions.",
    icon: Truck,
  },
];

const categoryPartNames = {
  parts: PARTS.filter((part) => part !== "Choose Part"),
  engines: [
    "Engine Assembly",
    "Engine Block",
    "Cylinder Head",
    "Timing Cover",
    "Oil Pan",
    "Valve Cover",
    "Intake Manifold",
    "Exhaust Manifold",
    "Turbocharger",
    "Supercharger",
    "Fuel Injector",
    "Fuel Pump",
    "Throttle Body",
    "Air Flow Meter",
    "Engine Computer",
    "Radiator",
    "Radiator Cooling Fan",
    "Water Pump",
    "Alternator",
    "Starter Motor",
  ],
  transmissions: [
    "Transmission",
    "Transfer Case",
    "Transmission Control Module",
    "Torque Converter",
    "Transmission Cooler",
    "Transmission Mount",
    "Clutch Assembly",
    "Flywheel",
    "Axle Shaft",
    "Drive Shaft",
    "Carrier Assembly",
    "Differential Assembly",
    "Front Axle Assembly",
    "Rear Axle Assembly",
    "Shifter Assembly",
    "Crossmember",
    "Speedometer Sensor",
    "Wheel Hub",
    "Spindle Knuckle",
    "Control Arm",
  ],
} as const;

function getCategoryIntro(brand: Brand, category: BrandCategory) {
  if (category.key === "engines") {
    return `${brand.name} engines vary by year, displacement, drivetrain, emissions package, and VIN details. Our team helps review those fitment points before you approve a used OEM engine quote.`;
  }

  if (category.key === "transmissions") {
    return `${brand.name} transmission matching depends on year, drivetrain, engine pairing, gear count, and production details. We help compare those details so the replacement quote is practical and clear.`;
  }

  return `${brand.name} replacement parts can vary across trims, production dates, body styles, and option packages. We help identify used OEM auto parts that match the vehicle details you provide.`;
}

function getCategoryNoun(category: BrandCategory) {
  if (category.key === "engines") return "engine";
  if (category.key === "transmissions") return "transmission";
  return "auto part";
}

function getModelsForBrand(brand: Brand) {
  return MODELS_BY_MAKE[brand.modelKey ?? brand.name] ?? [];
}

function getPartsForCategory(brand: Brand, category: BrandCategory) {
  return Array.from(new Set(categoryPartNames[category.key])).map((part) => `${brand.name} ${part}`);
}

export default function BrandLandingPage({ brand, category }: BrandLandingPageProps) {
  const relatedCategories = Object.values(brandCategories).filter((item) => item.key !== category.key);
  const models = getModelsForBrand(brand);
  const categoryNoun = getCategoryNoun(category);
  const pageParts = getPartsForCategory(brand, category);

  return (
    <>
      <section className="relative isolate overflow-hidden bg-slate-950 text-white">
        <div className="absolute inset-0 -z-10">
          <Image src={category.heroImage} alt={category.heroAlt} fill priority sizes="100vw" className="object-cover opacity-42" />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(2,6,23,0.96)_0%,rgba(8,47,73,0.82)_48%,rgba(2,6,23,0.66)_100%)]" />
        </div>

        <Container className="grid min-h-[720px] items-center gap-10 py-24 lg:grid-cols-[1fr_440px]">
          <Reveal>
            <div className="max-w-3xl">
              <div className="mb-6 inline-flex items-center gap-3 rounded-full border border-cyan-300/25 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-cyan-100 backdrop-blur">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white p-0.5 text-[10px] font-black text-cyan-700 shadow-sm ring-1 ring-slate-300">
                  {brand.logo ? (
                    <Image src={`/brands/${brand.logo}`} alt={`${brand.name} logo`} width={38} height={38} className="h-[38px] w-[38px] object-contain drop-shadow-[0_1px_2px_rgba(15,23,42,0.45)]" />
                  ) : (
                    brand.name.slice(0, 3).toUpperCase()
                  )}
                </span>
                {category.eyebrow}
              </div>

              <h1 className="max-w-4xl text-4xl font-black leading-tight text-white sm:text-5xl lg:text-6xl">
                {brand.name} {category.shortLabel} for sale
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-8 text-slate-200 sm:text-lg">
                Smart. Affordable. Reliable. Parts Central of Texas helps you find quality-tested {brand.name} {category.shortLabel} shipped nationwide, inspected carefully, and priced for savings.
              </p>

              <div className="mt-9 flex flex-col gap-4 sm:flex-row">
                <MagneticButton href="#vehicle-selector" label="Request A Quote" />
                <a href="tel:8885283657" className="inline-flex h-14 items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/12 px-7 text-sm font-bold uppercase tracking-[0.08em] text-white backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-cyan-200/50 hover:bg-white/18">
                  <PhoneCall size={18} />
                  Call Now
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal>
            <div id="vehicle-selector" className="mx-auto w-full max-w-lg">
              <VehicleSelectorForm theme="dark" />
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="bg-white py-16 dark:bg-slate-950 sm:py-20">
        <Container>
          <div className="mb-12 grid gap-8 lg:grid-cols-[0.75fr_1fr] lg:items-center">
            <Reveal>
              <div className="relative aspect-[16/9] overflow-hidden rounded-lg border border-slate-200 bg-slate-100 shadow-lg shadow-slate-900/10 dark:border-white/10 dark:bg-slate-900">
                <BrandVehicleImage
                  src={brand.vehicleImage}
                  fallbackSrc={category.heroImage}
                  alt={`${brand.name} ${category.shortLabel} vehicle image`}
                />
              </div>
            </Reveal>

            <Reveal>
              <div>
                <h2 className="text-2xl font-black leading-tight text-slate-950 dark:text-white">
                  Used {brand.name} {category.shortLabel} for sale
                </h2>
                <p className="mt-4 text-sm font-semibold leading-7 text-slate-700 dark:text-slate-300">
                  Smart. Affordable. Reliable. Parts Central of Texas helps you maintain your {brand.name} without breaking the bank. We help source quality-tested {brand.name} {category.shortLabel} shipped nationwide, inspected thoroughly, and priced for savings.
                </p>
              </div>
            </Reveal>
          </div>

          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
            <Reveal>
              <SectionHeading
                eyebrow={`${brand.name} Fitment`}
                title="Smart. Affordable. Reliable. That's Parts Central."
                description={`Maintaining your ${brand.name} should not mean overpaying or guessing. We help source ${category.label} with clear fitment checks, practical pricing, and support before you approve the quote.`}
              />
            </Reveal>

            <div className="grid gap-4 sm:grid-cols-2">
              {confidenceItems.map((item, index) => (
                <Reveal key={item} delay={index * 0.03}>
                  <div className="h-full rounded-2xl border border-slate-200 bg-slate-50 p-5 shadow-sm dark:border-white/10 dark:bg-slate-900">
                    <CheckCircle2 className="h-6 w-6 text-cyan-600 dark:text-cyan-300" />
                    <p className="mt-4 text-sm font-semibold leading-7 text-slate-800 dark:text-slate-200">{item}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-slate-50 py-16 dark:bg-slate-900 sm:py-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1fr_0.9fr] lg:items-start">
            <Reveal>
              <div>
                <SectionHeading
                  eyebrow={`Bringing Your ${brand.name} Back To Life`}
                  title={`Find the exact ${brand.name} ${categoryNoun} support your repair needs`}
                  description={`Whether you are a DIY buyer, a repair shop, or a driver trying to get back on the road, Parts Central of Texas helps you find dependable OEM-style replacements without the hassle. ${getCategoryIntro(brand, category)}`}
                />
                <div className="mt-8">
                  <MagneticButton href="#vehicle-selector" label="Find My Parts" />
                </div>
              </div>
            </Reveal>

            <Reveal>
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-lg shadow-slate-900/5 dark:border-white/10 dark:bg-slate-950">
                <h2 className="text-xl font-bold text-slate-950 dark:text-white">Popular {brand.name} Parts We Carry</h2>
                <ul className="mt-5 grid gap-3">
                  {popularParts.map((part) => (
                    <li key={part} className="flex gap-3 text-sm leading-6 text-slate-700 dark:text-slate-300">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-cyan-600 dark:text-cyan-300" />
                      {part}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="bg-white py-16 dark:bg-slate-950 sm:py-20">
        <Container>
          <SectionHeading
            align="center"
            eyebrow="Trusted Quality"
            title="Trusted quality. Proven performance."
            description={`Every available ${brand.name} ${categoryNoun} request is reviewed around fitment, condition, quote clarity, and delivery expectations. We focus on practical used OEM options that are ready for real repairs.`}
          />

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {supportSteps.map((step, index) => {
              const Icon = step.icon;
              return (
                <Reveal key={step.title} delay={index * 0.04}>
                  <article className="h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-lg shadow-slate-900/5 dark:border-white/10 dark:bg-slate-950">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-700 dark:bg-cyan-300/10 dark:text-cyan-300">
                      <Icon size={24} />
                    </div>
                    <h2 className="mt-5 text-lg font-bold text-slate-950 dark:text-white">{step.title}</h2>
                    <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">{step.body}</p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>

      <section className="bg-slate-50 py-16 dark:bg-slate-900 sm:py-20">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[1fr_0.85fr] lg:items-center">
            <Reveal>
              <div>
                <SectionHeading
                  eyebrow="Best Price Support"
                  title={`Get the best price on ${brand.name} ${category.shortLabel}`}
                  description={`Why overpay for new when a used OEM replacement may fit the repair and the budget? Request a free quote for the ${brand.name} ${categoryNoun} you need, and our team will respond with clear next steps.`}
                />
                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  {[
                    { title: "Fitment Guidance", icon: ShieldCheck },
                    { title: "Quote Clarity", icon: PackageCheck },
                    { title: "Warranty Review", icon: ClipboardCheck },
                    { title: "Shipping Help", icon: Truck },
                  ].map((item) => {
                    const Icon = item.icon;
                    return (
                      <div key={item.title} className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-4 dark:border-white/10 dark:bg-slate-950">
                        <Icon className="h-5 w-5 shrink-0 text-cyan-600 dark:text-cyan-300" />
                        <span className="text-sm font-bold text-slate-800 dark:text-slate-100">{item.title}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </Reveal>

            <Reveal>
              <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-white/10 dark:bg-slate-950">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-cyan-700 dark:text-cyan-300">{brand.name} Models We Cover</p>
                <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">
                  We support common, older, and hard-to-find {brand.name} models through a broad supplier network.
                </p>
                <ul className="mt-5 grid grid-cols-2 gap-2 text-sm text-slate-700 dark:text-slate-300">
                  {models.map((model, index) => (
                    <li key={`${model}-${index}`}>- {brand.name} {model}</li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="bg-white py-16 dark:bg-slate-950 sm:py-20">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1fr] lg:items-start">
            <Reveal>
              <SectionHeading
                eyebrow="Why Choose Parts Central"
                title={`Why choose Parts Central of Texas for ${brand.name} ${category.shortLabel}?`}
                description={`We combine rigorous quality reviews, nationwide shipping support, competitive pricing, clear communication, and prompt customer help so your ${brand.name} repair can move forward with confidence.`}
              />
            </Reveal>

            <Reveal>
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 dark:border-white/10 dark:bg-slate-900">
                <h2 className="text-xl font-bold text-slate-950 dark:text-white">Order {brand.name} {category.shortLabel} online in just a few clicks</h2>
                <p className="mt-4 text-sm leading-7 text-slate-600 dark:text-slate-300">
                  Search by model, request a quote, and let our team help verify the replacement before you buy. Request a quote and get started today.
                </p>
                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <MagneticButton href="#vehicle-selector" label="Request A Quote" />
                  <MagneticButton href="tel:8885283657" label="Call Support" variant="outline" />
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="bg-slate-950 py-16 text-white sm:py-20">
        <Container>
          <SectionHeading
            align="center"
            theme="dark"
            eyebrow={category.eyebrow}
            title={`Used ${brand.name} ${category.shortLabel}`}
            description={`Browse common ${brand.name} ${category.shortLabel} requests, then use the quote form to confirm year, model, trim, and VIN-specific details.`}
          />

          <div className="mt-10 grid gap-x-6 gap-y-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {pageParts.map((part) => (
              <Link key={part} href={`${category.basePath}/${brand.slug}#vehicle-selector`} className="text-sm font-semibold leading-6 text-slate-300 transition hover:text-cyan-200">
                - {part}
              </Link>
            ))}
          </div>

          <div className="mt-12 rounded-2xl border border-white/10 bg-white/5 p-6 text-center">
            <h2 className="text-2xl font-bold text-white">Find quality {brand.name} {category.shortLabel} today</h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-slate-300">
              Get fast quote support, clear compatibility guidance, and practical replacement options selected around your vehicle details.
            </p>
            <div className="mt-6">
              <MagneticButton href="#vehicle-selector" label="Find My Parts" />
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-white py-16 dark:bg-slate-950 sm:py-20">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[0.85fr_1fr] lg:items-start">
            <SectionHeading
              eyebrow="Related Searches"
              title={`More ${brand.name} replacement categories`}
              description="Move between related brand pages without losing the category-specific search path."
            />
            <div className="grid gap-3 sm:grid-cols-2">
              {relatedCategories.map((item) => (
                <Link
                  key={item.key}
                  href={`${item.basePath}/${brand.slug}`}
                  className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-4 py-4 text-sm font-bold text-slate-800 transition hover:-translate-y-0.5 hover:border-cyan-300 hover:text-cyan-700 dark:border-white/10 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-cyan-300/50 dark:hover:text-cyan-300"
                >
                  {brand.name} {item.shortLabel}
                  <span aria-hidden="true">-&gt;</span>
                </Link>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-slate-950 py-16 text-white sm:py-20">
        <Container>
          <SectionHeading
            align="center"
            theme="dark"
            eyebrow="Browse More Makes"
            title={`More ${category.shortLabel} by brand`}
            description="Choose another make to continue the same category-specific search path."
          />

          <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {brands.map((item) => (
              <Link key={item.slug} href={`${category.basePath}/${item.slug}`} className="flex h-16 items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 text-sm font-semibold text-slate-200 transition hover:-translate-y-0.5 hover:border-cyan-300/40 hover:bg-white/10 hover:text-cyan-200">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white p-0.5 text-[10px] font-black text-cyan-700 shadow-sm ring-1 ring-slate-300">
                  {item.logo ? (
                    <Image src={`/brands/${item.logo}`} alt={`${item.name} logo`} width={38} height={38} className="h-[38px] w-[38px] object-contain drop-shadow-[0_1px_2px_rgba(15,23,42,0.45)]" />
                  ) : (
                    item.name.slice(0, 3).toUpperCase()
                  )}
                </span>
                <span className="min-w-0 truncate">{item.name}</span>
              </Link>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
