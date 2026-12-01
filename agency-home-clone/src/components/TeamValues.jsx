import { BadgeCheck, Gem, Handshake, Hourglass, ShieldCheck } from "lucide-react";
import { VALUES } from "../data/content.js";
import SectionHeading from "./SectionHeading.jsx";
import Media from "./Media.jsx";
import Reveal from "./Reveal.jsx";

const ICONS = [Gem, Handshake, BadgeCheck, ShieldCheck, Hourglass];

/** "Our team & values" */
export default function TeamValues() {
  return (
    <section className="bg-[#0d0b12] px-5 py-24 md:px-8 md:py-32 lg:px-[4.5vw]">
      <SectionHeading
        eyebrow="Our team & values"
        title="16 years in the industry. One team behind the work."
        text="A full-scale digital transformation agency in Riyadh — strategists, designers, engineers, marketers and AI experts, all in-house under one roof."
      />
      <div className="mt-14 grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
        <ul className="divide-y divide-white/10 border-y border-white/10">
          {VALUES.map(([t, d], i) => {
            const Icon = ICONS[i];
            return (
              <Reveal as="li" key={t} className="flex gap-5 py-6">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-white/15 text-purple-300">
                  <Icon size={22} strokeWidth={1.5} />
                </span>
                <div>
                  <h3 className="text-lg">{t}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-white/55">{d}</p>
                </div>
              </Reveal>
            );
          })}
        </ul>
        <Reveal>
          <Media src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQx2sCHIngMMi2oiBYdRgsbbhvmdgZa0Co4lmEfM7g5fQ&s=10" alt="Our team" tint="from-slate-700/60 via-purple-900/40 to-slate-900" className="aspect-[4/5] rounded-sm lg:sticky lg:top-28" />
        </Reveal>
      </div>
    </section>
  );
}
