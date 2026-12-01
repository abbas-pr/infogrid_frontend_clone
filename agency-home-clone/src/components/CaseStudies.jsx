import { useRef } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { CASE_STUDIES } from "../data/content.js";
import SectionHeading from "./SectionHeading.jsx";
import Media from "./Media1.jsx";

/** "Experience Meets Innovation" - horizontal snap carousel of case-study cards */
export default function CaseStudies() {
  const track = useRef(null);
  const scroll = (dir) => track.current?.scrollBy({ left: dir * 420, behavior: "smooth" });

  return (
    <section className="bg-[#0a0a0c] py-24 md:py-32" id="case-studies">
      <div className="flex items-end justify-between px-5 md:px-8 lg:px-[4.5vw]">
        <SectionHeading title="Experience Meets Innovation" />
        <div className="hidden gap-3 md:flex">
          {[[ArrowLeft, -1, "Previous"], [ArrowRight, 1, "Next"]].map(([Icon, d, l]) => (
            <button key={l} aria-label={l} onClick={() => scroll(d)}
              className="grid h-12 w-12 place-items-center rounded-full border border-white/25 transition-colors hover:bg-white hover:text-black">
              <Icon size={20} />
            </button>
          ))}
        </div>
      </div>

      <div ref={track}
        className="mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-4 [scrollbar-width:none] md:px-8 lg:px-[4.5vw] [&::-webkit-scrollbar]:hidden">
        {CASE_STUDIES.map((c) => (
          <article key={c.name}
            className="group w-[82vw] shrink-0 snap-start overflow-hidden rounded-sm border border-white/10 bg-white/[0.03] sm:w-[26rem]">
            <Media src={c.img} alt={c.name} tint={c.tint} className="h-20 m-4">
            </Media>
            <div className="p-7">
              <h3 className="text-xl font-normal">{c.name}</h3>
              <p className="mt-3 min-h-[5.5rem] text-sm leading-relaxed text-white/60">{c.text}</p>
              <div className="mt-6 border-t border-white/10 pt-5">
                <p className="bg-gradient-to-r from-[#a63cff] to-[#ff7a45] bg-clip-text text-4xl font-light tracking-tight text-transparent">{c.stat}</p>
                <p className="mt-1 text-xs uppercase tracking-wide text-white/45">{c.label}</p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
