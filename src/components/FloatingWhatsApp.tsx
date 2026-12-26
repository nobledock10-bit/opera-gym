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
      className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.95]"
      style={{
        backgroundColor: "var(--brand-primary)",
        color: "var(--brand-on-primary)",
        boxShadow: "var(--elev-3)",
      }}
    >
      <MessageCircle className="h-6 w-6" strokeWidth={2} />
    </a>
  );
}