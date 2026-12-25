import { site } from "@/data/site";

/** Sits below modals (z-70), so it never covers the call back popup. */
export function FloatingWhatsAppButton() {
  return (
    <a href={site.whatsappHref} target="_blank" rel="noopener noreferrer" aria-label="Message Skylark Computer on WhatsApp" className="vt-chat group fixed bottom-5 right-5 z-50 block size-[52px] md:size-[58px]">
      {[0, 0.73, 1.46].map((delay) => <span key={delay} aria-hidden className="wa-ring" style={{ animationDelay: `${delay}s` }} />)}
      <span aria-hidden className="pointer-events-none absolute right-full top-1/2 mr-3 hidden -translate-y-1/2 translate-x-2 whitespace-nowrap rounded-full bg-navy px-3 py-1.5 text-sm font-semibold text-white opacity-0 shadow-lg transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100 md:block">Chat on WhatsApp</span>
      <span className="relative flex size-full items-center justify-center rounded-full border-2 border-[#E53935] bg-white shadow-xl transition-transform duration-200 group-hover:scale-105">
        <svg aria-hidden viewBox="0 0 54 54" className="size-full">
          <circle cx="33" cy="20" r="14" fill="#25D366" />
          <g transform="translate(24.6 11.6) scale(0.7)" fill="#fff">
            <path d="M12 2a10 10 0 0 0-8.600 15L2 22l5.100-1.300A10 10 0 1 0 12 2zm0 18.200c-1.500 0-3-.4-4.300-1.200l-.3-.2-2.900.8.800-2.800-.2-.3A8.200 8.200 0 1 1 12 20.200z" />
            <path d="M16.500 14.100c-.2-.1-1.500-.7-1.700-.8s-.4-.1-.6.100-.6.800-.8 1-.3.2-.5.100a6.700 6.700 0 0 1-3.300-2.900c-.2-.4.200-.4.700-1.300.1-.2 0-.3 0-.4l-.8-1.800c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.200 5 5 0 0 0 1.100 2.700 11.500 11.500 0 0 0 4.400 3.900c1.600.7 2.300.7 3.100.6.500-.1 1.500-.6 1.700-1.200s.2-1.100.2-1.200z" />
          </g>
          <path transform="translate(8 25) scale(0.92)" fill="#E53935" d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1z" />
        </svg>
      </span>
    </a>
  );
}
