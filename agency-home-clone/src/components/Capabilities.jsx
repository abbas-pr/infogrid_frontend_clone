import { Check, ArrowRight } from "lucide-react";
import { AI, CAPABILITIES } from "../data/content.js";
import SectionHeading from "./SectionHeading.jsx";
import Marquee from "./Marquee.jsx";
import Media from "./Media.jsx";
import team from "./assets/team1.jpg"
import Reveal from "./Reveal.jsx";

/** "What we do" heading + capability marquee + private-AI feature block */
export default function Capabilities() {
  
  return (
    <section id="what-we-do" className="scroll-mt-20 overflow-hidden bg-[#0a0a0c] py-24 md:py-32">
      <div className="px-5 md:px-8 lg:px-[4.5vw]">
        <SectionHeading
          eyebrow="What we do"
          title="End-to-end digital transformation, delivered by specialists under one roof."
          text="Web design and development, AI, marketing and cloud — one accountable in-house team across Saudi Arabia."
        />
      </div>

      <Marquee className="mt-14" duration={10}>
        {CAPABILITIES.map((c) => (
          <span key={c.text} className="whitespace-nowrap  border border-white/15 px-8 py-4 text-lg font-light text-white/85 md:text-2xl ">
           
            <img src={c.img} alt="" className="w-[450px]  h-[550px] flex relative"/>
            <p className="absolute bottom-20 font-bold text-white"> {c.text}</p>
          </span>
        ))}
      </Marquee>

      <div className="mt-24 grid items-center gap-12 px-5 md:px-8 lg:grid-cols-2 lg:gap-20 lg:px-[4.5vw]">
        <Reveal>
          <Media src="https://cdn.mos.cms.futurecdn.net/ztkuQu7SfL9hD2Q4YuXVRo.jpg" alt="" tint="from-purple-800/70 via-fuchsia-900/40 to-slate-900" className="aspect-[4/3] rounded-sm" />
        </Reveal>
        <Reveal>
          <p className="mb-5 text-xs font-medium uppercase tracking-[0.25em] text-purple-400">{AI.eyebrow}</p>
          <h3 className="text-[clamp(1.8rem,3.6vw,3.5rem)] font-light leading-[1.08] tracking-[-0.035em]">{AI.title}</h3>
          <p className="mt-6 text-base leading-relaxed text-white/65 md:text-lg">{AI.text}</p>
          <ul className="mt-8 space-y-3">
            {AI.points.map((p) => (
              <li key={p} className="flex items-center gap-3 text-white/85">
                <Check size={18} className="text-purple-400" /> {p}
              </li>
            ))}
          </ul>
          <a href="#contact" className="group mt-10 inline-flex items-center gap-3 border border-white/60 px-8 py-4 text-sm uppercase tracking-[0.18em] transition-colors hover:bg-white hover:text-black">
            Explore AI <ArrowRight size={16} className="transition-transform group-hover:translate-x-1.5" />
          </a>
        </Reveal>
      </div>

      <div className="mt-20 grid gap-px bg-white/10 px-5 md:grid-cols-3 md:px-8 lg:px-[4.5vw]">
        {AI.stats.map((s) => (
          <div key={s.text} className="bg-[#0a0a0c] py-8 md:px-8 md:first:pl-0">
            <p className="text-5xl font-light tracking-tight md:text-6xl">
              {s.value}<span className="ml-1 text-[0.45em] text-white/45">{s.suffix}</span>
            </p>
            <p className="mt-3 max-w-xs text-sm text-white/55">{s.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
