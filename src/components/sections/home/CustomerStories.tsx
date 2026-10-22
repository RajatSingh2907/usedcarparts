import Image from "next/image";

import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";

const testimonials = [
  { quote: "Parts Central sourced a rare part for my vintage BMW that I couldn't find anywhere else. It arrived quickly and fit perfectly.", name: "Alex M.", location: "Portland, OR", initials: "AM" },
  { quote: "The team found the exact OEM replacement I needed within hours. Communication was outstanding and the price beat my local options.", name: "Mia R.", location: "Austin, TX", initials: "MR" },
  { quote: "The transmission arrived with clear warranty terms, fit perfectly, and saved me over $400 versus the dealership quote.", name: "Carlos T.", location: "Jacksonville, FL", initials: "CT" },
];

export default function CustomerStories() {
  return (
    <section className="relative overflow-hidden border-t border-slate-200 bg-slate-50 py-24 dark:border-white/5 dark:bg-slate-950">
      <Image src="/optimized/bg-testimonials.webp" alt="" fill sizes="100vw" quality={70} className="pointer-events-none object-cover object-center opacity-58 dark:opacity-48" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-white/74 via-white/48 to-white/64 dark:from-slate-950/78 dark:via-slate-950/56 dark:to-slate-950/70" />
      <Container className="relative z-10">
        <Reveal>
          <div className="mb-12 rounded-3xl border border-white/70 bg-white/82 p-6 text-center shadow-xl shadow-slate-900/10 backdrop-blur-md dark:border-white/10 dark:bg-slate-950/78 dark:shadow-black/25">
            <span className="mb-4 inline-flex rounded-full border border-cyan-500/20 bg-cyan-500/8 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-widest text-cyan-700 dark:text-cyan-400">Customer Stories</span>
            <h2 className="bg-gradient-to-r from-cyan-500 via-blue-500 to-sky-700 bg-clip-text text-3xl font-extrabold tracking-tight text-transparent sm:text-4xl dark:from-cyan-300 dark:via-blue-400 dark:to-sky-500">Trusted by Thousands of Car Owners</h2>
            <p className="mt-3 text-base text-slate-600 dark:text-slate-400">Real feedback from customers who found exactly what they needed.</p>
          </div>
        </Reveal>

        <div className="grid gap-5 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <article key={testimonial.name} className="flex flex-col gap-5 rounded-3xl border border-slate-200 bg-white/90 p-7 shadow-xl shadow-slate-900/8 dark:border-white/10 dark:bg-slate-900/80">
              <p aria-label="5 out of 5 stars" className="text-sm tracking-wider text-amber-400">★★★★★</p>
              <blockquote className="flex-1 text-sm font-medium leading-7 text-slate-700 dark:text-slate-200">&ldquo;{testimonial.quote}&rdquo;</blockquote>
              <div className="flex items-center gap-3 border-t border-slate-200 pt-4 dark:border-white/10">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-cyan-500 via-blue-500 to-sky-700 text-xs font-black text-white">{testimonial.initials}</span>
                <div>
                  <p className="text-sm font-bold text-slate-950 dark:text-white">{testimonial.name}</p>
                  <p className="text-xs text-slate-500">{testimonial.location}</p>
                  <p className="mt-1 text-[10px] font-black uppercase tracking-[0.12em] text-emerald-600 dark:text-emerald-300">Verified Customer</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
