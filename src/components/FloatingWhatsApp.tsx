import { MessageCircle } from "lucide-react";
import { getWhatsAppUrl } from "@/lib/data";

export function FloatingWhatsApp() {
  const url = getWhatsAppUrl(
    "Hi Opera Gym! I'd like to ask about memberships or book a free trial near Oberoi Mall."
  );

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Opera Gym on WhatsApp"
      className="fixed bottom-4 right-4 z-40 mb-[env(safe-area-inset-bottom)] flex h-12 w-12 items-center justify-center rounded-full transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.95] sm:bottom-5 sm:right-5 sm:mb-0 sm:h-14 sm:w-14"
      style={{
        backgroundColor: "var(--brand-primary)",
        color: "var(--brand-on-primary)",
        boxShadow: "var(--elev-3)",
      }}
    >
      <MessageCircle className="h-5 w-5 sm:h-6 sm:w-6" strokeWidth={2} />
    </a>
  );
}