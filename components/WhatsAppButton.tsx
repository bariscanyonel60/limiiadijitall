import { defaultSiteData } from "@/lib/content";
import type { SiteSettings } from "@/lib/types";

function WhatsAppIcon() {
  return (
    <svg
      width="26"
      height="26"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M5.1 18.9 6 15.6A7.7 7.7 0 1 1 9.1 18l-4 .9Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M9.4 9.1c.2 3 2.5 5.3 5.5 5.5.5 0 1-.8 1.1-1.2.1-.3-.1-.5-.4-.6l-1.4-.6c-.3-.1-.5 0-.7.2l-.4.5a5 5 0 0 1-2-2l.5-.4c.2-.2.3-.5.2-.7l-.6-1.4c-.1-.3-.3-.5-.6-.4-.4.1-1.2.6-1.2 1.1Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

type WhatsAppButtonProps = {
  settings?: SiteSettings;
};

export function WhatsAppButton({
  settings = defaultSiteData.settings,
}: WhatsAppButtonProps) {
  return (
    <a
      href={settings.whatsappUrl}
      target="_blank"
      rel="noreferrer"
      aria-label="WhatsApp ile iletişime geçin"
      className="fixed bottom-5 right-5 z-60 flex h-16 w-16 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_16px_40px_rgba(37,211,102,0.45)] transition-all duration-300 hover:-translate-y-1 hover:scale-105 hover:bg-primary md:bottom-8 md:right-8"
    >
      <WhatsAppIcon />
      <span className="absolute -right-1 -top-1 h-4 w-4 rounded-full border-2 border-white bg-primary" />
    </a>
  );
}
