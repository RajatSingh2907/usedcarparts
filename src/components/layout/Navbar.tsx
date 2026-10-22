import Image from "next/image";
import Link from "next/link";

import Container from "@/components/ui/Container";
import ThemeToggle from "@/components/ui/ThemeToggle";

const navItems = [
  { label: "Home", href: "/" },
  { label: "Used Auto Parts", href: "/used-auto-parts" },
  { label: "Used Transmissions", href: "/used-transmissions" },
  { label: "Used Engines", href: "/used-engines" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-[80] border-b border-slate-200 bg-white/95 shadow-sm backdrop-blur-md dark:border-white/8 dark:bg-slate-950/95">
      <Container className="flex h-[72px] items-center justify-between gap-8">
        <Link href="/" prefetch={false} className="group flex h-14 shrink-0 items-center overflow-hidden">
          <Image src="/logo-light.png" alt="Parts Central logo" width={260} height={40} className="h-10 w-[200px] object-contain dark:hidden" />
          <Image src="/logo-dark.png" alt="Parts Central logo" width={200} height={44} className="hidden h-10 w-[200px] object-contain dark:block" />
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} prefetch={false} className="rounded-lg px-3.5 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 hover:text-slate-950 dark:text-white dark:hover:bg-white/10">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          <a href="tel:8885283657" className="hidden h-10 items-center gap-2 rounded-xl border border-primary/20 bg-primary/10 px-5 text-sm font-semibold text-primary dark:border-cyan-300/25 dark:bg-cyan-300/10 dark:text-cyan-100 lg:inline-flex">
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
            (888) 528-3657
          </a>

          <details className="group relative lg:hidden">
            <summary className="flex h-11 w-11 cursor-pointer list-none items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-900 marker:content-none dark:border-white/10 dark:bg-white/5 dark:text-white" aria-label="Toggle navigation menu">
              <svg className="h-5 w-5 group-open:hidden" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
              <svg className="hidden h-5 w-5 group-open:block" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
            </summary>
            <nav className="fixed inset-x-0 top-[72px] border-b border-slate-200 bg-white p-4 shadow-2xl dark:border-white/10 dark:bg-slate-950" aria-label="Mobile navigation">
              <div className="container-shell flex flex-col gap-1">
                {navItems.map((item) => (
                  <Link key={item.href} href={item.href} prefetch={false} className="flex min-h-12 items-center rounded-xl px-4 text-base font-medium text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-white/10">
                    {item.label}
                  </Link>
                ))}
                <a href="tel:8885283657" className="mt-3 flex min-h-12 items-center justify-center rounded-xl border border-primary/20 bg-primary/10 font-semibold text-primary dark:border-cyan-300/25 dark:bg-cyan-300/10 dark:text-cyan-100">Call (888) 528-3657</a>
              </div>
            </nav>
          </details>
        </div>
      </Container>
    </header>
  );
}
