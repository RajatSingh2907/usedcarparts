import type { MetadataRoute } from "next";
import { brandCategories, brands } from "@/lib/brand-pages";

const siteUrl = "https://www.partscentraloftexas.com";

const routes = [
  "",
  "/about",
  "/contact",
  "/faq",
  "/used-auto-parts",
  "/used-engines",
  "/used-transmissions",
  "/privacy-policy",
  "/terms-and-conditions",
  "/shipping-policy",
  "/refund-policy",
  "/cookie-policy",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const brandRoutes = Object.values(brandCategories).flatMap((category) =>
    brands.map((brand) => `${category.basePath}/${brand.slug}`)
  );

  return [...routes, ...brandRoutes].map((route) => ({
    url: `${siteUrl}${route}`,
    lastModified: now,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route.startsWith("/used-") ? 0.9 : 0.7,
  }));
}
