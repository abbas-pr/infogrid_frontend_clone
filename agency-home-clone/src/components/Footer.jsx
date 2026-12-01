import { ArrowUp } from "lucide-react";
import { FOOTER, SITE } from "../data/content.js";
import Logo from "./Logo.jsx";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black px-5 pb-10 pt-16 md:px-8 lg:px-[4.5vw]">
      <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr_1.1fr]">
        <div>
          <Logo className="h-14 w-auto" />
          <p className="mt-6 max-w-xs text-sm leading-relaxed text-white/55">
            {SITE.brand} is a Riyadh-based digital transformation studio — websites, platforms, mobile apps and private AI for listed companies, government entities and global brands.
          </p>
          <a href="#contact" className="mt-6 inline-block border border-white/50 px-6 py-3 text-xs uppercase tracking-[0.18em] hover:bg-white hover:text-black">Start a project</a>
        </div>

        {Object.entries(FOOTER).map(([title, links]) => (
          <div key={title}>
            <h4 className="mb-5 text-sm uppercase tracking-[0.2em] text-white/80">{title}</h4>
            <ul className="space-y-3 text-sm text-white/55">
              {links.map((l) => (
                <li key={l}><a href="#top" className="transition-colors hover:text-white">{l}</a></li>
              ))}
            </ul>
          </div>
        ))}

        <div>
          <h4 className="mb-5 text-sm uppercase tracking-[0.2em] text-white/80">Get in touch</h4>
          <ul className="space-y-3 text-sm text-white/55">
            <li>{SITE.phone}</li>
            <li>{SITE.email}</li>
            <li>{SITE.address}</li>
          </ul>
        </div>
      </div>

      <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-white/40">
        <p>© {new Date().getFullYear()} {SITE.brand}. All rights reserved.</p>
        <a href="#top" className="inline-flex items-center gap-2 hover:text-white">Back to top <ArrowUp size={14} /></a>
      </div>
    </footer>
  );
}
