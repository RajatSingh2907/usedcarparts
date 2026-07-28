import type { Metadata } from "next";
import { notFound } from "next/navigation";

import BrandLandingPage from "@/components/sections/brands/BrandLandingPage";
import { brandCategories, getBrandBySlug, getBrandPageParams } from "@/lib/brand-pages";

type Props = {
  params: Promise<{ brand: string }>;
};

const category = brandCategories.parts;

export function generateStaticParams() {
  return getBrandPageParams();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const brand = getBrandBySlug((await params).brand);

  if (!brand) {
    return {};
  }

  return {
    title: `${brand.name} Used OEM Auto Parts | Parts Central of Texas`,
    description: `Find ${brand.name} used OEM auto parts with fitment support, warranty details reviewed before purchase, and shipping guidance from Parts Central of Texas.`,
  };
}

export default async function UsedAutoPartsBrandPage({ params }: Props) {
  const brand = getBrandBySlug((await params).brand);

  if (!brand) {
    notFound();
  }

  return <BrandLandingPage brand={brand} category={category} />;
}
