import { useEffect, useRef } from "react";
import gsap from "gsap";
import VideoBackground from "./VideoBackground.jsx";
import CTAButtons from "./CTAButtons.jsx";

const HEADING_LINES = ["Riyadh's digital transformation", "partner."];

export default function Hero() {
  const root = useRef(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" }, delay: 0.35 });
      tl.from("[data-line]", { yPercent: 110, duration: 1.2, stagger: 0.18 })
        .from("[data-sub]", { y: 24, opacity: 0, duration: 0.9 }, "-=0.6")
        .from("[data-reveal]", { y: 20, opacity: 0, duration: 0.8, stagger: 0.15 }, "-=0.5");
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="top"
      ref={root}
      className="relative flex min-h-screen w-full items-center justify-center overflow-hidden px-5 pb-20 pt-32 text-center"
    >
      <VideoBackground />

      <div className="mx-auto flex w-full max-w-[1500px] flex-col items-center">
        <h1 className="text-[clamp(2.6rem,7vw,7rem)] font-light leading-[1.05] tracking-[-0.045em]">
          {HEADING_LINES.map((line) => (
            <span key={line} className="line-mask">
              <span data-line className="block">{line}</span>
            </span>
          ))}
        </h1>

        <p
          data-sub
          className="mt-8 max-w-[44rem] text-base text-white/85 sm:text-lg md:mt-10 md:text-xl"
        >
          Have a project in mind? Schedule a short intro call with our Riyadh team.
        </p>

        <div className="mt-10 md:mt-14">
          <CTAButtons />
        </div>
      </div>
    </section>
  );
}
