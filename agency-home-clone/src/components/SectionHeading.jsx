import Reveal from "./Reveal.jsx";

export default function SectionHeading({ eyebrow, title, text, className = "" }) {
  return (
    <Reveal className={`max-w-4xl ${className}`}>
      {eyebrow && (
        <p className="mb-5 text-xs font-medium uppercase tracking-[0.25em] text-purple-400">{eyebrow}</p>
      )}
      <h2 className="text-[clamp(2rem,4.6vw,4.5rem)] font-light leading-[1.05] tracking-[-0.04em]">{title}</h2>
      {text && <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/65 md:text-lg">{text}</p>}
    </Reveal>
  );
}
