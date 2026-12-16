import Link from "next/link";

const areas = [
  { label: "01 / Research", value: "Find & explain", href: "/vulnerability-research" },
  { label: "02 / Engineering", value: "Design & build", href: "/projects" },
  { label: "03 / Practice", value: "Test & learn", href: "/security-lab" },
];

export function StatsBar() {
  return (
    <section aria-label="Areas of work" className="border-y border-white/10 bg-[#0b1510]/80">
      <div className="container-page grid sm:grid-cols-3">
        {areas.map((area) => (
          <Link key={area.label} href={area.href} className="group flex items-center justify-between gap-4 border-b border-white/10 py-5 last:border-0 sm:border-b-0 sm:border-r sm:px-6 sm:first:pl-0 sm:last:border-r-0">
            <span><span className="block font-mono text-[10px] uppercase tracking-[.18em] text-emerald-300/80">{area.label}</span><span className="mt-1 block text-sm font-medium text-ink-high">{area.value}</span></span>
            <span aria-hidden="true" className="text-ink-med transition-transform group-hover:translate-x-1 group-hover:text-emerald-300">↗</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
