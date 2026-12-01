import { useState } from "react";
import { ArrowLeft, ArrowRight, Quote } from "lucide-react";
import { TESTIMONIALS } from "../data/content.js";
import SectionHeading from "./SectionHeading.jsx";

/** "In their words" - quote slider */
export default function Testimonials() {
  const [i, setI] = useState(0);
  const n = TESTIMONIALS.length;
  const t = TESTIMONIALS[i];

  return (
    <section className="bg-[#0a0a0c] px-5 py-24 md:px-8 md:py-32 lg:px-[4.5vw]">
      <SectionHeading
        eyebrow="In their words"
        title="Partnerships that last."
        text="Some of the enterprises we've supported through years of growth across the region."
      />
      <div className="mt-14 max-w-5xl">
        <Quote size={48} strokeWidth={1} className="text-purple-400" />
        <blockquote key={i} className="mt-6 animate-[fadeIn_0.7s_ease] text-[clamp(1.3rem,2.6vw,2.2rem)] font-light leading-snug tracking-tight">
          “{t.quote}”
        </blockquote>
        <p className="mt-8 text-lg">{t.name}</p>
        <p className="text-sm text-white/50">{t.role}</p>

        <div className="mt-10 flex items-center gap-4">
          <button aria-label="Previous" onClick={() => setI((i - 1 + n) % n)} className="grid h-12 w-12 place-items-center rounded-full border border-white/25 transition-colors hover:bg-white hover:text-black"><ArrowLeft size={20} /></button>
          <button aria-label="Next" onClick={() => setI((i + 1) % n)} className="grid h-12 w-12 place-items-center rounded-full border border-white/25 transition-colors hover:bg-white hover:text-black"><ArrowRight size={20} /></button>
          <span className="ml-3 text-sm text-white/40">{i + 1} / {n}</span>
        </div>
      </div>
    </section>
  );
}
