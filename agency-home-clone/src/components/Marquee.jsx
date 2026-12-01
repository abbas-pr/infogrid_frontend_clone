/** Infinite horizontal scroller. Children are rendered twice for a seamless loop. */
export default function Marquee({ children, reverse = false, duration = 40, className = "" }) {
  const style = { animationDuration: `${duration}s`, animationDirection: reverse ? "reverse" : "normal" };
  return (
    <div className={`group flex overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)] ${className}`}>
      <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused]" style={style}>
        <div className="flex shrink-0 items-center gap-4 pr-4">{children}</div>
        <div className="flex shrink-0 items-center gap-4 pr-4" aria-hidden="true">{children}</div>
      </div>
    </div>
  );
}
