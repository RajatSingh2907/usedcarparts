import Image from "next/image";
import Link from "next/link";

import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import { brands } from "@/lib/brand-pages";

// One compact, CSS-driven marquee keeps motion inexpensive. The second set is
// decorative only and exists solely to make the loop seamless.
const featuredBrands = brands.slice(0, 16);

function BrandLogo({ brand, duplicate = false }: { brand: (typeof featuredBrands)[number]; duplicate?: boolean }) {
  const content = (
    <>
      <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-white p-0.5 text-[10px] font-black text-cyan-700 shadow-sm ring-1 ring-slate-300">
        {brand.logo ? <Image src={`/brands/${brand.logo}`} alt="" width={40} height={40} sizes="40px" className="h-10 w-10 object-contain" /> : brand.name.slice(0, 3).toUpperCase()}
      </span>
      <span className="text-xs font-semibold text-slate-900 dark:text-white">{brand.name}</span>
    </>
  );

  const classes = "flex min-h-24 w-40 shrink-0 flex-col items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-3 py-4 text-center shadow-sm dark:border-white/10 dark:bg-slate-900";

  return duplicate ? (
    <div className={classes}>{content}</div>
  ) : (
    <Link href={`/used-auto-parts/${brand.slug}`} prefetch={false} className={`${classes} hover:border-cyan-300 hover:bg-white dark:hover:border-cyan-300/60 dark:hover:bg-slate-800`}>
      {content}
    </Link>
  );
}

export default function Brands() {
  return (
    <section className="border-t border-slate-200 bg-white py-20 dark:border-white/5 dark:bg-slate-950">
      <div className="mb-16 h-px w-full bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent" />
      <Container>
        <Reveal>
          <div className="mb-12 text-center">
            <span className="mb-4 inline-flex rounded-full border border-cyan-500/20 bg-cyan-500/8 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-widest text-cyan-700 dark:text-cyan-400">Search by Brand</span>
            <h2 className="bg-gradient-to-r from-cyan-500 via-blue-500 to-sky-700 bg-clip-text text-3xl font-extrabold tracking-tight text-transparent sm:text-4xl dark:from-cyan-300 dark:via-blue-400 dark:to-sky-500">OEM Parts for Every Major Make</h2>
            <p className="mx-auto mt-3 max-w-xl text-base text-slate-600 dark:text-slate-400">Domestic and foreign vehicles covered. Choose a popular make or browse the full directory.</p>
          </div>
        </Reveal>

        <div className="brand-marquee overflow-hidden py-2 [mask-image:linear-gradient(to_right,transparent,black_5%,black_95%,transparent)]">
          <div className="marquee-track">
            <div className="brand-marquee-set flex shrink-0 gap-3 pr-3">
              {featuredBrands.map((brand) => <BrandLogo key={brand.slug} brand={brand} />)}
            </div>
            <div aria-hidden="true" className="brand-marquee-copy brand-marquee-set flex shrink-0 gap-3 pr-3">
              {featuredBrands.map((brand) => <BrandLogo key={`copy-${brand.slug}`} brand={brand} duplicate />)}
            </div>
          </div>
        </div>

        <div className="mt-10 flex justify-center">
          <Link href="/used-auto-parts" prefetch={false} className="inline-flex min-h-12 items-center rounded-full border border-cyan-300/30 px-8 py-3 text-sm font-bold uppercase tracking-[0.14em] text-cyan-700 transition-colors hover:bg-cyan-50 dark:border-white/10 dark:text-cyan-200 dark:hover:bg-white/10">
            Browse all makes &amp; models <span aria-hidden="true" className="ml-2">→</span>
          </Link>
        </div>
      </Container>
    </section>
  );
}
