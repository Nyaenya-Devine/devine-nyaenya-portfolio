import Link from "next/link";
import { projects } from "@/data/projects";
import { StatusBadge } from "@/components/StatusBadge";

const selected = ["chokepoint", "android-reset-lab", "android-device-management-tool", "endopima-kenya"];

function ProjectVisual() {
  return (
    <div aria-hidden="true" className="relative flex min-h-[260px] items-center justify-center overflow-hidden rounded-2xl border border-white/[0.08] bg-[#09140f] p-5 sm:min-h-[320px] sm:p-8">
      <div className="absolute inset-0 opacity-30" style={{ backgroundImage: "linear-gradient(rgba(112,211,151,.12) 1px, transparent 1px), linear-gradient(90deg, rgba(112,211,151,.12) 1px, transparent 1px)", backgroundSize: "32px 32px", maskImage: "radial-gradient(ellipse at center, black 15%, transparent 80%)" }} />
      <div className="absolute h-48 w-48 rounded-full bg-emerald-400/10 blur-3xl" />
      <div className="relative w-full max-w-[330px] overflow-hidden rounded-xl border border-emerald-200/15 bg-[#101e17] shadow-2xl">
        <div className="flex items-center justify-between border-b border-white/10 px-4 py-3"><span className="font-mono text-[10px] uppercase tracking-[.16em] text-emerald-200/70">Operations workspace</span><span className="flex gap-1"><i className="h-1.5 w-1.5 rounded-full bg-emerald-300/40" /><i className="h-1.5 w-1.5 rounded-full bg-emerald-300/40" /><i className="h-1.5 w-1.5 rounded-full bg-emerald-300/40" /></span></div>
        <div className="grid grid-cols-[.8fr_1.2fr] gap-3 p-4"><div className="rounded-lg border border-white/5 bg-white/[.03] p-3"><div className="h-1.5 w-12 rounded bg-emerald-300/50" /><div className="mt-4 space-y-2"><div className="h-1 w-full rounded bg-white/15" /><div className="h-1 w-4/5 rounded bg-white/10" /><div className="h-1 w-3/5 rounded bg-white/10" /></div></div><div className="rounded-lg border border-emerald-300/15 bg-emerald-300/[.04] p-3"><div className="font-mono text-[9px] uppercase tracking-widest text-emerald-200/60">Workflow</div><div className="mt-4 space-y-2">{["Triage", "Investigate", "Resolve"].map((x,i)=><div key={x} className="flex items-center gap-2 rounded-md bg-black/20 px-2 py-2"><span className="h-1.5 w-1.5 rounded-full bg-emerald-300" /><span className="font-mono text-[9px] text-emerald-50/70">{x}</span><span className="ml-auto font-mono text-[9px] text-emerald-100/40">0{i+1}</span></div>)}</div></div></div>
      </div>
    </div>
  );
}

export function ProjectWindows() {
  const featured = projects.find((project) => project.slug === "orbitdesk");
  return (
    <div className="space-y-4">
      {featured && <Link href={`/projects/${featured.slug}`} className="group grid overflow-hidden rounded-[24px] border border-emerald-100/10 bg-[#0d1a13] transition-colors hover:border-emerald-300/30 lg:grid-cols-[1fr_1fr]">
        <div className="flex flex-col p-6 sm:p-9 lg:p-10">
          <div className="flex flex-wrap items-center justify-between gap-3"><span className="font-mono text-[10px] uppercase tracking-[.2em] text-emerald-300">01 / Featured project</span><StatusBadge status={featured.status} /></div>
          <h3 className="mt-8 font-display text-4xl tracking-tight text-ink-high sm:text-5xl">{featured.name}<span aria-hidden="true" className="ml-3 inline-block text-emerald-300 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1">↗</span></h3>
          <p className="mt-2 text-sm font-medium text-emerald-200/80">Modern workplace operations lab</p>
          <p className="mt-5 max-w-lg text-sm leading-7 text-ink-med sm:text-[16px]">{featured.summary}</p>
          <div className="mt-7 flex flex-wrap gap-2">{["Training environment", "IT support", "Modern workplace"].map((tag)=><span key={tag} className="rounded-full border border-white/10 px-3 py-1.5 text-xs text-ink-med">{tag}</span>)}</div>
          <span className="mt-8 text-sm font-semibold text-emerald-300">Explore the case study <span aria-hidden="true">→</span></span>
        </div>
        <div className="p-3 sm:p-4"><ProjectVisual /></div>
      </Link>}
      <div className="grid gap-4 sm:grid-cols-2">
        {selected.map((slug, i) => { const project = projects.find((p) => p.slug === slug); if (!project) return null; return (
          <Link href={`/projects/${project.slug}`} key={project.slug} className="group flex min-h-[260px] flex-col rounded-[20px] border border-white/[.08] bg-[#0c1711] p-6 transition-colors hover:border-emerald-300/30 hover:bg-[#102017] sm:p-8">
            <div className="flex items-center justify-between gap-3"><span className="font-mono text-[10px] uppercase tracking-[.18em] text-emerald-300/80">{String(i+2).padStart(2,"0")} / Project</span><StatusBadge status={project.status} /></div>
            <h3 className="mt-7 font-display text-3xl text-ink-high">{project.name}</h3>
            <p className="mt-3 flex-1 text-sm leading-6 text-ink-med">{project.summary}</p>
            <span className="mt-7 flex items-center justify-between border-t border-white/10 pt-4 text-sm font-semibold text-emerald-300">View project <span aria-hidden="true" className="text-xl transition-transform group-hover:translate-x-1">↗</span></span>
          </Link>
        ); })}
      </div>
    </div>
  );
}
