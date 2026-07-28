import Image from "next/image";
import Link from "next/link";

import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import { brands, type BrandCategory } from "@/lib/brand-pages";

type MakeGridProps = {
  partLabel?: string;
  showBrandImages?: boolean;
  basePath?: BrandCategory["basePath"];
};

export default function MakeGrid({ partLabel = "parts", showBrandImages = false, basePath = "/used-auto-parts" }: MakeGridProps) {
  return (
    <section className="bg-white py-16 dark:bg-slate-950 sm:py-20">
      <Container>
        <Reveal>
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Shop By Brand</p>
            <h2 className="mt-4 bg-gradient-to-r from-cyan-500 via-blue-500 to-sky-700 bg-clip-text text-3xl font-extrabold text-transparent sm:text-4xl dark:from-cyan-300 dark:via-blue-400 dark:to-sky-500">Find {partLabel} For Major Makes</h2>
            <p className="mt-4 text-base leading-7 text-muted dark:text-slate-300">
              Select your brand and jump straight into a prefilled search for faster fitment matching.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {brands.map((brand, index) => (
            <Reveal key={brand.name} delay={index * 0.02}>
              <Link
                href={`${basePath}/${brand.slug}`}
                className={[
                  "group flex rounded-2xl border border-slate-200 bg-slate-50 px-4 text-sm font-semibold text-slate-800 transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/30 hover:bg-white hover:text-primary hover:shadow-lg dark:border-white/10 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-cyan-300/30 dark:hover:bg-slate-800 dark:hover:text-cyan-300",
                  showBrandImages ? "h-20 items-center gap-3" : "h-14 items-center justify-center text-center",
                ].join(" ")}
              >
                {showBrandImages && (
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white p-0.5 text-xs font-black text-cyan-700 shadow-sm ring-1 ring-slate-300 dark:ring-slate-200">
                    {brand.logo ? (
                      <Image
                        src={`/brands/${brand.logo}`}
                        alt={`${brand.name} logo`}
                        width={44}
                        height={44}
                        className="h-[44px] w-[44px] object-contain drop-shadow-[0_1px_2px_rgba(15,23,42,0.45)]"
                      />
                    ) : (
                      brand.name.slice(0, 3).toUpperCase()
                    )}
                  </span>
                )}
                <span className={showBrandImages ? "min-w-0 truncate" : undefined}>{brand.name}</span>
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
