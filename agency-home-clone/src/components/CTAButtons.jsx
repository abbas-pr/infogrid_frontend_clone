export default function CTAButtons() {
  return (
    <div className="flex flex-col items-center gap-6 sm:flex-row sm:gap-12">
      <a
        data-reveal
        href="#contact"
        className="inline-flex w-full max-w-[18rem] items-center justify-center border border-white/80 px-10 py-5 text-sm font-normal uppercase tracking-[0.18em] text-white transition-colors duration-300 hover:bg-white hover:text-black sm:w-auto sm:min-w-[17.5rem]"
      >
        Schedule a call
      </a>

      <a
        data-reveal
        href="#our-work"
        className="group relative inline-block pb-2 text-sm font-normal uppercase tracking-[0.18em] text-white"
      >
        See our work
        <span className="absolute bottom-0 left-0 h-px w-full bg-white/60" />
        <span className="absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 bg-white transition-transform duration-500 group-hover:scale-x-100" />
      </a>
    </div>
  );
}
