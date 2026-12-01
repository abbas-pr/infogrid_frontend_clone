import { useEffect, useRef, useState } from "react";
import { ArrowRight, Menu, Phone, X } from "lucide-react";
import gsap from "gsap";
import Logo from "./Logo.jsx";

export const NAV_ITEMS = [
  { label: "Web Design", href: "#web-design" },
  { label: "Case Studies", href: "#case-studies" },
  { label: "What We Do", href: "#what-we-do" },
  { label: "Our Work", href: "#our-work" },
  { label: "Contact Us", href: "#contact" },
];

export default function Header() {
  const ref = useRef(null);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Entrance fade
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(ref.current, { opacity: 0, y: -20, duration: 1, ease: "power3.out", delay: 0.2 });
    });
    return () => ctx.revert();
  }, []);

  // Track scroll so the sticky header can change style
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock page scroll while the full-screen menu is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => (document.body.style.overflow = "");
  }, [open]);

  return (
    <>
      {/* "fixed top-0" keeps the header pinned while scrolling */}
      <header
        ref={ref}
        className={`fixed inset-x-0 top-0 z-50 flex items-center justify-between px-5 text-white transition-all duration-500 md:px-8 lg:px-[4.5vw] ${
          scrolled
            ? "border-b border-white/10 bg-[#0a0a0c]/85 py-3 backdrop-blur-md"
            : "border-b border-transparent bg-transparent py-5"
        }`}
      >
        {/* Left: logo */}
        <a href="#top" aria-label="Home" className="shrink-0">
          <Logo
            className={`w-auto transition-all duration-500 ${
              scrolled ? "h-10 md:h-12" : "h-12 md:h-[4.5rem]"
            }`}
          />
        </a>

        {/* Center: desktop navigation */}
        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-8 xl:gap-11">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="nav-link">{item.label}</a>
              </li>
            ))}
            <li className="flex items-center gap-5">
              <a href="tel:+966000000000" aria-label="Call us" className="transition-transform duration-300 hover:-translate-y-0.5">
                <Phone size={26} strokeWidth={1.5} />
              </a>
              <button
                aria-label="Open menu"
                onClick={() => setOpen(true)}
                className="transition-transform duration-300 hover:-translate-y-0.5"
              >
                <Menu size={28} strokeWidth={1.5} />
              </button>
            </li>
          </ul>
        </nav>

        {/* Right: CTA + language */}
        <div className="flex items-center gap-3 md:gap-4">
          <a
            href="#contact"
            className={`group hidden items-center gap-3 rounded-[2px] px-7 text-[15px] font-medium text-white transition-all duration-500 sm:inline-flex ${
              scrolled
                ? "bg-gradient-to-r from-[#a63cff] to-[#5b6cff] py-3.5 shadow-[0_0_35px_rgba(166,60,255)] hover:brightness-110"
                : "bg-black py-[1.1rem] hover:bg-neutral-800"
            }`}
          >
            Start your project
            <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1.5" />
          </a>

          <button className="rounded-[4px] border border-white/90 bg-black/40 px-4 py-3 text-[15px] font-semibold transition-colors duration-300 hover:bg-white hover:text-black md:px-[1.1rem]">
            AR
          </button>

          <button aria-label="Open menu" onClick={() => setOpen(true)} className="p-1 lg:hidden">
            <Menu size={30} strokeWidth={1.5} />
          </button>
        </div>
      </header>

      <MobileMenu open={open} onClose={() => setOpen(false)} />
    </>
  );
}

/** Full-screen navigation overlay */
function MobileMenu({ open, onClose }) {
  return (
    <div
      className={`fixed inset-0 z-[60] flex flex-col bg-black/95 px-6 py-6 text-white backdrop-blur-md transition-all duration-500 ${
        open ? "visible opacity-100" : "invisible opacity-0"
      }`}
      role="dialog"
      aria-modal="true"
      aria-hidden={!open}
    >
      <div className="flex items-center justify-between">
        <Logo className="h-12 w-auto" />
        <button aria-label="Close menu" onClick={onClose} className="p-1">
          <X size={32} strokeWidth={1.5} />
        </button>
      </div>

      <ul className="mt-14 flex flex-1 flex-col gap-6">
        {NAV_ITEMS.map((item, i) => (
          <li
            key={item.href}
            style={{ transitionDelay: open ? `${150 + i * 70}ms` : "0ms" }}
            className={`transition-all duration-500 ${open ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"}`}
          >
            <a href={item.href} onClick={onClose} className="text-4xl font-light tracking-tight sm:text-5xl">
              {item.label}
            </a>
          </li>
        ))}
      </ul>

      <a
        href="#contact"
        onClick={onClose}
        className="mb-4 inline-flex items-center justify-center gap-3 bg-white px-6 py-4 text-base font-medium text-black"
      >
        Start your project <ArrowRight size={18} />
      </a>
    </div>
  );
}
