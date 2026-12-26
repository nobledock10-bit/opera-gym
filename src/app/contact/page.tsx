import type { Metadata } from "next";
import { ArrowUpRight, Clock, MapPin, MessageCircle, Phone } from "lucide-react";
import { TrialBookingForm } from "@/components/TrialBookingForm";
import { OberoiMallMap } from "@/components/OberoiMallMap";
import { Reveal } from "@/components/Reveal";
import { InstagramIcon } from "@/components/BrandMark";
import { GYM_INFO, getWhatsAppUrl } from "@/lib/data";

export const metadata: Metadata = {
  title: "Contact, Free Trial & Location",
  description: "Book a free trial or gym tour at Opera Gym near Oberoi Mall, Malad East, Mumbai. WhatsApp +91 88506 16546.",
};

export default function ContactPage() {
  const whatsappUrl = getWhatsAppUrl(
    "Hi Opera Gym! I'd like to connect regarding memberships and studio visits in Malad East."
  );

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-20">
      <div className="mb-12 max-w-2xl">
        <span className="hero-enter st-badge">Contact & Free Trial</span>
        <h1 className="hero-enter-delay-1 st-h1 mt-4">Visit Opera Gym in Malad East.</h1>
        <p className="hero-enter-delay-2 st-body mt-3">
          Book a complimentary trial workout or studio tour through WhatsApp, call us directly, or drop by near Oberoi Mall.
        </p>
      </div>

      <div className="grid grid-cols-4 gap-8 md:grid-cols-8 lg:grid-cols-12">
        <div className="col-span-4 md:col-span-8 lg:col-span-7">
          <TrialBookingForm />
        </div>

        <div className="col-span-4 space-y-6 md:col-span-8 lg:col-span-5">
          <div className="st-card p-6 sm:p-8">
            <div className="text-[14px] font-bold">Direct channels</div>
            <div className="mt-5 space-y-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-[12px] border p-4 transition-colors hover:border-[var(--brand-primary)]"
                style={{ borderColor: "var(--border-subtle)" }}
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full" style={{ backgroundColor: "var(--brand-primary-lightest)", color: "var(--brand-primary)" }}>
                    <MessageCircle className="h-5 w-5" />
                  </span>
                  <div>
                    <div className="text-[14px] font-semibold">WhatsApp Chat</div>
                    <div className="tabular text-[13px]" style={{ color: "var(--text-secondary)" }}>{GYM_INFO.phoneDisplay}</div>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" style={{ color: "var(--brand-primary)" }} />
              </a>

              <a
                href={`tel:+${GYM_INFO.phoneRaw}`}
                className="group flex items-center justify-between rounded-[12px] border p-4 transition-colors hover:border-[var(--brand-primary)]"
                style={{ borderColor: "var(--border-subtle)" }}
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full" style={{ backgroundColor: "var(--brand-primary-lightest)", color: "var(--brand-primary)" }}>
                    <Phone className="h-5 w-5" />
                  </span>
                  <div>
                    <div className="text-[14px] font-semibold">Direct Call</div>
                    <div className="tabular text-[13px]" style={{ color: "var(--text-secondary)" }}>{GYM_INFO.phoneDisplay}</div>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" style={{ color: "var(--brand-primary)" }} />
              </a>

              <a
                href={GYM_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-[12px] border p-4 transition-colors hover:border-[var(--brand-primary)]"
                style={{ borderColor: "var(--border-subtle)" }}
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full" style={{ backgroundColor: "var(--brand-primary-lightest)", color: "var(--brand-primary)" }}>
                    <InstagramIcon className="h-5 w-5" />
                  </span>
                  <div>
                    <div className="text-[14px] font-semibold">Instagram</div>
                    <div className="text-[13px]" style={{ color: "var(--text-secondary)" }}>@{GYM_INFO.instagramHandle}</div>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" style={{ color: "var(--brand-primary)" }} />
              </a>
            </div>

            <div className="mt-6 space-y-3 border-t pt-6 text-[14px]" style={{ borderColor: "var(--border-subtle)" }}>
              <div className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0" style={{ color: "var(--brand-primary)" }} />
                <div>
                  <div className="font-semibold">Monday – Saturday: 10:00 AM – 10:00 PM</div>
                  <div className="text-[13px]" style={{ color: "var(--text-secondary)" }}>Sunday: Closed (Holiday)</div>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0" style={{ color: "var(--brand-primary)" }} />
                <div style={{ color: "var(--text-secondary)" }}>{GYM_INFO.address}</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Reveal className="mt-12">
        <div className="mb-4 text-[14px] font-bold">Live map · Oberoi Mall, Malad East, Mumbai</div>
        <OberoiMallMap heightClass="h-[440px]" />
      </Reveal>
    </div>
  );
}