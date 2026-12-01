import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/* Edit the numbers / labels here.
   - value: number that counts up   - text: static text (no count-up)
   - suffix: small grey unit shown after the number */
const STATS = [
  { value: 900, suffix: "+", label: "Projects delivered" },
  { value: 16, suffix: "yrs", label: "In Saudi Arabia" },
  { value: 85, suffix: "+", label: "In-house specialists" },
  { text: "GCC", label: "Enterprise & government" },
];

export default function StatsBar() {
  const root = useRef(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      // fade/slide the columns in
      gsap.from("[data-stat]", {
        y: 24,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: { trigger: root.current, start: "top 85%", once: true },
      });

      // count-up numbers
      gsap.utils.toArray("[data-count]").forEach((el) => {
        const end = Number(el.dataset.count);
        const counter = { n: 0 };
        el.textContent = "0";
        gsap.to(counter, {
          n: end,
          duration: 1.8,
          ease: "power2.out",
          onUpdate: () => (el.textContent = Math.round(counter.n)),
          scrollTrigger: { trigger: root.current, start: "top 85%", once: true },
        });
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={root}
      aria-label="Key numbers"
      className="relative overflow-hidden bg-[#120d1a] px-5 py-10 md:px-8 md:py-12 lg:px-[4.5vw]"
    >
      {/* coloured ambient background: purple (left) -> red (centre) -> slate blue (right) */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 35% 120% at 18% 70%, rgba(88,28,135,0.55), transparent 70%)," +
            "radial-gradient(ellipse 25% 100% at 50% 40%, rgba(120,30,30,0.35), transparent 70%)," +
            "radial-gradient(ellipse 35% 120% at 90% 50%, rgba(51,65,100,0.45), transparent 70%)",
        }}
      />

      <dl className="relative grid grid-cols-2 gap-y-10 md:grid-cols-4 md:gap-y-0 text-indigo-500">
        {STATS.map((s) => (
          <div
            key={s.label}
            data-stat
            className="border-l border-white/10 pl-6 md:pl-7"
          >
            <dd className="flex items-baseline gap-1.5 text-[clamp(2.5rem,4vw,4rem)] font-normal leading-none tracking-[-0.04em] text-white">
              {s.text ? (
                <span className="bg-gradient-to-r from-[#a63cff] to-[#ff7a45] bg-clip-text text-4xl font-light text-transparent">{s.text}</span>
              ) : (
                <>
                  <span data-count={s.value} className="bg-gradient-to-r from-[#a63cff] to-[#ff7a45] bg-clip-text text-4xl font-light text-transparent">{s.value}</span>
                  <span className="bg-gradient-to-r from-[#a63cff] to-[#ff7a45] bg-clip-text text-4xl font-light text-transparent">
                    {s.suffix}
                  </span>
                </>
              )}
            </dd>
            <dt className="mt-4 text-[13px] font-light uppercase tracking-[-0.01em] text-white/50 md:text-sm">
              {s.label}
            </dt>
          </div>
        ))}
      </dl>
    </section>
  );
}
