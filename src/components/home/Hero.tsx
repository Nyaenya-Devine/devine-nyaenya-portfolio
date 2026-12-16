import Link from "next/link";
import { site } from "@/data/site";

const focus = [
  { n: "01", title: "Application security", detail: "Web, API & authorization testing" },
  { n: "02", title: "Security engineering", detail: "Access controls & audit evidence" },
  { n: "03", title: "Practical research", detail: "Reproducible evidence & remediation" },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden" aria-labelledby="hero-title">
      <div aria-hidden="true" className="pointer-events-none absolute -top-40 right-[-10%] h-[34rem] w-[34rem] rounded-full bg-emerald-400/[0.10] blur-[110px]" />
      <div className="container-page relative grid gap-12 pb-16 pt-16 sm:pb-24 sm:pt-24 lg:grid-cols-[1.15fr_.85fr] lg:items-end lg:gap-16 lg:pt-28">
        <div>
          <p className="inline-flex items-center gap-2.5 rounded-full border border-emerald-300/20 bg-emerald-300/[0.05] px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.18em] text-emerald-200">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
            {site.location} · Security research & engineering
          </p>
          <h1 id="hero-title" className="mt-8 max-w-3xl font-display text-[clamp(2.9rem,6vw,5.25rem)] leading-[.96] tracking-[-.045em] text-ink-high">
            Building trust<br /><span className="text-gradient">into systems.</span>
          </h1>
          <p className="mt-7 text-xl font-semibold text-ink-high sm:text-2xl">I’m {site.name}.</p>
          <p className="mt-3 max-w-xl text-base leading-7 text-ink-med sm:text-lg sm:leading-8">
            I explore how applications fail, then build and document the controls that help make them safer. Focused on authorization, practical testing and security engineering.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="#projects" className="btn-primary">Explore selected work <span aria-hidden="true">↘</span></Link>
            <Link href="/contact" className="btn-ghost">Get in touch <span aria-hidden="true">↗</span></Link>
          </div>
        </div>
        <div className="relative rounded-[1.5rem] border border-emerald-100/10 bg-[#0d1c14]/95 p-5 shadow-[0_24px_80px_-30px_rgba(0,0,0,.8)] sm:p-7">
          <div className="flex items-center justify-between border-b border-white/10 pb-5">
            <span className="font-mono text-[10px] uppercase tracking-[.2em] text-emerald-200/80">Field notes / 001</span>
            <span className="font-mono text-[10px] uppercase tracking-[.15em] text-ink-med">Research → build</span>
          </div>
          <p className="mt-6 max-w-sm font-display text-2xl leading-snug text-ink-high sm:text-3xl">Security work should be clear enough to examine, test and improve.</p>
          <div className="mt-7 divide-y divide-white/10">
            {focus.map((item) => (
              <div key={item.n} className="grid grid-cols-[2rem_1fr] gap-3 py-4">
                <span className="pt-1 font-mono text-[10px] text-emerald-300">{item.n}</span>
                <div><p className="text-sm font-semibold text-ink-high">{item.title}</p><p className="mt-1 text-sm text-ink-med">{item.detail}</p></div>
              </div>
            ))}
          </div>
          <Link href="/about" className="mt-3 inline-flex text-sm font-semibold text-emerald-300 hover:text-white">More about my approach <span aria-hidden="true" className="ml-2">↗</span></Link>
        </div>
      </div>
    </section>
  );
}
