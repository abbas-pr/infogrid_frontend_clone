import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Logo3D from "./Logo3D.jsx";
import "../styles/index.css";
gsap.registerPlugin(ScrollTrigger);

export default function IntroSection() {
  const root = useRef(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap
        .timeline({
          defaults: { ease: "power3.out" },
          scrollTrigger: { trigger: root.current, start: "top 65%", once: true },
        })
        .from("[data-line]", { yPercent: 110, duration: 1.1, stagger: 0.15 })
        .from("[data-copy]", { y: 24, opacity: 0, duration: 0.9 }, "-=0.6")
        .from("[data-art]", { x: 80, opacity: 0, duration: 1.4 }, "-=1.1");
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="web-design"
      ref={root}
      className="relative flex min-h-screen items-center overflow-hidden bg_1 px-5 pb-24 pt-36 md:px-8 lg:px-[4.5vw] "
    >
      {/* ambient glows */}
      <div className="pointer-events-none absolute -bottom-40 left-1/3 h-[32rem] w-[32rem] rounded-full bg-purple-700/20 blur-[140px]" />
      <div className="pointer-events-none absolute right-0 top-1/4 h-[28rem] w-[28rem] rounded-full bg-orange-500/10 blur-[140px]" />

      {/* 3D 8 (right) */}
      <div
        data-art
        className="pointer-events-none absolute right-[-18%] top-1/2 w-[70vw] -translate-y-1/2 opacity-40 sm:right-[-8%] sm:w-[45vw] md:right-[4vw] md:w-[32vw] md:opacity-100 lg:w-[28vw]"
      >
        <Logo3D className="h-auto w-full animate-floaty drop-shadow-[0_30px_60px_rgba(0,0,0,0.6)]" />
      </div>

      {/* Text (left) */}
      <div className="relative z-10 w-full max-w-[1500px]">
        <h2 className="text-[clamp(2.6rem,7.4vw,7.5rem)] font-normal leading-[1.02] tracking-[-0.045em]">
          <span className="line-mask">
            <span
              data-line
              className="block bg-gradient-to-r from-[#a63cff] via-[#e0509f] to-[#7f8cf2] bg-clip-text text-transparent"
            >
              Experiences that inspire,
            </span>
          </span>
          <span className="line-mask">
            <span data-line className="block text-white">
              delight and engage.
            </span>
          </span>
        </h2>

        <p
          data-copy
          className="mt-10 max-w-[46rem] text-base leading-relaxed text-white/75 md:mt-14 md:text-xl"
        >
          Element8 brings strategy, design, engineering and ongoing operations together for Saudi
          organizations building digital experiences. Explore the work, services and team behind
          the platforms we deliver.
        </p>
      </div>
    </section>
  );
}
