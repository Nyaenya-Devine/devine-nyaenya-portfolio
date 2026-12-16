import Link from "next/link";
import { site, socialLinks } from "@/data/site";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#08100c]">
      <div className="container-page py-14 sm:py-20">
        <div className="grid gap-12 md:grid-cols-[1.5fr_1fr_1fr]">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[.2em] text-emerald-300">Devine Nyaenya / Nairobi</p>
            <p className="mt-5 max-w-md font-display text-3xl leading-tight text-ink-high sm:text-4xl">Thoughtful security, built in the open.</p>
            <p className="mt-5 max-w-sm text-sm leading-7 text-ink-med">Exploring application security through research, practical projects and continual learning.</p>
            <Link href="/contact" className="mt-6 inline-flex text-sm font-semibold text-emerald-300 hover:text-white">Start a conversation <span aria-hidden="true" className="ml-2">↗</span></Link>
          </div>
          <nav aria-label="Footer" className="flex flex-col items-start gap-3 text-sm text-ink-med"><p className="mb-2 font-mono text-[10px] uppercase tracking-[.18em] text-ink-low">Explore</p><Link href="/projects" className="hover:text-white">Projects</Link><Link href="/vulnerability-research" className="hover:text-white">Research</Link><Link href="/security-lab" className="hover:text-white">Security lab</Link><Link href="/about" className="hover:text-white">About</Link><Link href="/contact" className="hover:text-white">Contact</Link><a href="/resume.pdf" download className="hover:text-white">Resume (PDF) ↓</a></nav>
          <div className="flex flex-col items-start gap-3 text-sm text-ink-med"><p className="mb-2 font-mono text-[10px] uppercase tracking-[.18em] text-ink-low">Connect</p>{socialLinks.filter((link) => link.configured).map((link)=><a key={link.label} href={link.href} {...(link.external ? {target:"_blank",rel:"noopener noreferrer"} : {})} className="hover:text-white">{link.label}{link.external && <span aria-hidden="true"> ↗</span>}</a>)}</div>
        </div>
        <div className="mt-14 flex flex-wrap justify-between gap-3 border-t border-white/10 pt-6 font-mono text-[10px] tracking-wide text-ink-low"><p>© {new Date().getFullYear()} {site.name}</p><p>Research in authorized environments.</p></div>
      </div>
    </footer>
  );
}
