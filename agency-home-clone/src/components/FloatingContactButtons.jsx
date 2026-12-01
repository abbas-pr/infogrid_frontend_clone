import { MessageSquare } from "lucide-react";

const WhatsAppIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M12.04 2a9.9 9.9 0 0 0-8.43 15.1L2 22l5.05-1.32A9.9 9.9 0 1 0 12.04 2Zm0 18.1a8.2 8.2 0 0 1-4.18-1.14l-.3-.18-3 .78.8-2.92-.2-.3a8.2 8.2 0 1 1 6.88 3.76Zm4.5-6.15c-.25-.12-1.46-.72-1.69-.8-.23-.09-.39-.12-.56.12-.16.25-.64.8-.78.97-.14.16-.29.18-.54.06a6.7 6.7 0 0 1-3.3-2.88c-.25-.43.25-.4.72-1.34.08-.16.04-.3-.02-.42-.06-.12-.56-1.34-.76-1.84-.2-.48-.4-.41-.56-.42h-.47a.9.9 0 0 0-.65.3c-.22.25-.85.83-.85 2.03s.87 2.36.99 2.52c.12.16 1.71 2.6 4.13 3.65 1.54.66 2.14.72 2.91.6.47-.07 1.46-.6 1.66-1.17.2-.58.2-1.07.14-1.17-.06-.1-.22-.16-.47-.28Z" />
  </svg>
);

export default function FloatingContactButtons() {
  return (
    <div className="fixed bottom-4 right-4 z-40 flex items-center gap-3 md:bottom-5 md:right-5">
      <a
        href="https://wa.me/966000000000"
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        className="flex h-14 w-14 items-center justify-center rounded-full bg-[#1fc65a] text-white shadow-lg shadow-black/30 transition-transform duration-300 hover:scale-110 md:h-[5.5rem] md:w-[5.5rem]"
      >
        <WhatsAppIcon className="h-7 w-7 md:h-10 md:w-10" />
      </a>
      <button
        aria-label="Open chat"
        className="flex h-12 w-12 items-center justify-center rounded-full bg-[#3b2a9a] text-white shadow-lg shadow-black/30 transition-transform duration-300 hover:-translate-y-1 hover:scale-110 md:h-[5.5rem] md:w-[5.5rem]"
      >
        <MessageSquare className="h-6 w-6 md:h-10 md:w-10" strokeWidth={1.5} />
      </button>
    </div>
  );
}
