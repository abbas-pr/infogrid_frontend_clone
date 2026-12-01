import { useState } from "react";
import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";
import { SITE } from "../data/content.js";
import SectionHeading from "./SectionHeading.jsx";
import Marquee from "./Marquee.jsx";

const FIELD = "w-full border-b border-white/20 bg-transparent py-4 text-base text-white placeholder:text-white/35 outline-none transition-colors focus:border-purple-400";

/** "Start a conversation" form + big "Let's Talk Ideas." marquee */
export default function ContactCTA() {
  const [sent, setSent] = useState(false);

  const onSubmit = (e) => {
    e.preventDefault();
    // TODO: send FormData to your backend / email service here.
    setSent(true);
  };

  return (
    <section id="contact" className="scroll-mt-20 overflow-hidden bg-[#0d0b12] pt-24 md:pt-32">
      <div className="grid gap-14 px-5 md:px-8 lg:grid-cols-2 lg:gap-24 lg:px-[4.5vw]">
        <div>
          <SectionHeading
            eyebrow="Start a conversation"
            title="Let's build something that lasts."
            text="Tell us about your organisation and a senior strategist will respond within one business day."
          />
          <ul className="mt-10 space-y-4 text-white/70">
            <li className="flex items-center gap-3"><Phone size={18} /> <a href={`tel:${SITE.phone.replace(/\s/g, "")}`}>{SITE.phone}</a></li>
            <li className="flex items-center gap-3"><Mail size={18} /> <a href={`mailto:${SITE.email}`}>{SITE.email}</a></li>
            <li className="flex items-center gap-3"><MapPin size={18} /> {SITE.address}</li>
          </ul>
        </div>

        {sent ? (
          <div className="self-center">
            <h3 className="text-4xl font-light">Thank you.</h3>
            <p className="mt-4 text-white/65">A senior strategist will respond within one business day. If you'd like to talk sooner, reach us on WhatsApp.</p>
            <a href={SITE.whatsapp} className="mt-8 inline-block border border-white/60 px-8 py-4 text-sm uppercase tracking-[0.18em] hover:bg-white hover:text-black">WhatsApp us</a>
          </div>
        ) : (
          <form onSubmit={onSubmit} className="space-y-6">
            <input required name="name" placeholder="Your name *" className={FIELD} />
            <input required type="email" name="email" placeholder="Email *" className={FIELD} />
            <input required type="tel" name="phone" placeholder="Contact number *" className={FIELD} />
            <textarea name="message" rows="3" placeholder="Tell us about your organisation" className={FIELD} />
            <button type="submit" className="group inline-flex items-center gap-3 bg-gradient-to-r from-[#a63cff] to-[#5b6cff] px-9 py-4 text-sm font-medium uppercase tracking-[0.18em] shadow-[0_0_35px_rgba(166,60,255,0.35)] transition hover:brightness-110">
              Send message <ArrowRight size={16} className="transition-transform group-hover:translate-x-1.5" />
            </button>
            <p className="text-xs text-white/40">A senior strategist will respond within one business day (Sun–Thu, KSA).</p>
          </form>
        )}
      </div>

      <Marquee className="mt-24 border-t border-white/10 py-8" duration={30}>
        {["Let's", "Talk", "Ideas."].map((w, i) => (
          <span key={w} className={`px-6 text-[clamp(4rem,12vw,11rem)] font-light leading-none tracking-[-0.05em] ${i === 2 ? "bg-gradient-to-r from-[#a63cff] to-[#ff7a45] bg-clip-text text-transparent" : "text-white/15"}`}>
            {w}
          </span>
        ))}
      </Marquee>
    </section>
  );
}
