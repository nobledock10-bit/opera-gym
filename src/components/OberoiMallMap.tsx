import { ArrowUpRight, MapPin } from "lucide-react";
import { GYM_INFO } from "@/lib/data";

export function OberoiMallMap({ heightClass = "min-h-[360px]" }: { heightClass?: string }) {
  return (
    <div className="st-card flex h-full flex-col overflow-hidden">
      <div
        className={`relative w-full flex-1 ${heightClass}`}
        style={{ backgroundColor: "var(--surface-muted)" }}
      >
        <iframe
          title="Live map of Oberoi Mall, Malad East, Mumbai — Opera Gym location"
          src={GYM_INFO.googleMapsEmbedUrl}
          className="absolute inset-0 h-full w-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </div>
      <div
        className="flex shrink-0 flex-col items-start justify-between gap-3 border-t px-6 py-4 sm:flex-row sm:items-center"
        style={{ borderColor: "var(--border-subtle)" }}
      >
        <div className="flex items-start gap-2.5 text-[14px]">
          <MapPin className="mt-0.5 h-4 w-4 shrink-0" style={{ color: "var(--brand-primary)" }} />
          <div>
            <div className="font-semibold">Around Oberoi Mall, Malad East</div>
            <div className="text-[13px]" style={{ color: "var(--text-secondary)" }}>
              Western Express Highway, Mumbai 400097
            </div>
          </div>
        </div>
        <a
          href={GYM_INFO.googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-secondary group min-h-[40px] shrink-0 px-5 py-2 text-[13px]"
        >
          Open Maps
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </a>
      </div>
    </div>
  );
}