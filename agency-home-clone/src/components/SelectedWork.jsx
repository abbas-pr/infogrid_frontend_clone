import { ArrowUpRight } from "lucide-react";
import { CLIENTS_A, CLIENTS_B, WORK } from "../data/content.js";
import SectionHeading from "./SectionHeading.jsx";
import Marquee from "./Marquee.jsx";
import Reveal from "./Reveal.jsx";

/** "Selected work" list + "Trusted by" logo marquees */
export default function SelectedWork() {
  return (
    <section id="our-work" className="scroll-mt-20 bg-[#0d0b12] py-24 md:py-32">
      <div className="px-5 md:px-8 lg:px-[4.5vw]">
        <SectionHeading
          eyebrow="Selected work"
          title="Platforms leading brands run their business on."
          text="A selection of enterprise websites, platforms and apps we've designed, engineered and operated across the region."
        />

        <ul className="mt-14 border-t border-white/10">
          {WORK.map((w, i) => (
            <Reveal as="li" key={w.name}>
              <a href="#contact" className="group grid grid-cols-[2.5rem_1fr_auto] items-center gap-4 border-b border-white/10 py-7 transition-all duration-500 hover:bg-white/[0.04] hover:pl-4 md:grid-cols-[4rem_1.2fr_1fr_1.4fr_auto] md:py-9">
                <span className="text-sm text-white/35">0{i + 1}</span>
                <span className="text-2xl font-light tracking-tight md:text-4xl">{w.name}</span>
                <span className="hidden text-sm uppercase tracking-wide text-purple-300 md:block">{w.kind}</span>
                <span className="hidden text-white/55 md:block">{w.tag}</span>
                <ArrowUpRight className="text-white/50 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-white" />
              </a>
            </Reveal>
          ))}
        </ul>
      </div>

      <div className="mt-24">
        <p className="mb-8 px-5 text-center text-xs uppercase tracking-[0.25em] text-white/45">
          Trusted by leading brands — 900+ projects since 2010
        </p>
        {[[CLIENTS_A, false, 50], [CLIENTS_B, true, 60]].map(([list, rev, dur]) => (
          <Marquee key={dur} reverse={rev} duration={dur} className="mb-4">
            {list.map((n) => (
              <span key={n} className="grid h-20 min-w-[11rem] place-items-center rounded-sm border border-white/10 bg-white/[0.03] px-6 text-lg font-medium tracking-wide text-white/55">
                {n}
              </span>
            ))}
          </Marquee>
        ))}
        <p className="mt-6 text-center text-xs text-white/30">Placeholder wordmarks — replace with your client logos.</p>
      </div>
    </section>
  );
}
