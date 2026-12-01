import { PRINCIPLES } from "../data/content.js";
import SectionHeading from "./SectionHeading.jsx";
import Reveal from "./Reveal.jsx";

/** "How we work" - six numbered principles */
export default function Principles() {
  return (
    <section id="who-we-are" className="scroll-mt-20 bg-[#0a0a0c] px-5 py-24 md:px-8 md:py-32 lg:px-[4.5vw]">
      <SectionHeading eyebrow="How we work" title="The principles behind every engagement." />
      <div className="mt-14 grid gap-px overflow-hidden border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
        {PRINCIPLES.map(([t, d], i) => (
          <Reveal key={t} delay={(i % 3) * 0.08} className="group bg-[#0a0a0c] p-8 transition-colors duration-500 hover:bg-[#15101f] md:p-10">
            <span className="bg-gradient-to-r from-[#a63cff] to-[#ff7a45] bg-clip-text text-4xl font-light text-transparent">0{i + 1}</span>
            <h3 className="mt-8 text-xl font-normal">{t}</h3>
            <p className="mt-3 text-sm leading-relaxed text-white/55">{d}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
