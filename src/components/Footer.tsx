import Link from "next/link";
import { ArrowUpRight, MessageCircle, Phone, MapPin, Clock } from "lucide-react";
import { BrandMark, InstagramIcon } from "@/components/BrandMark";
import { GYM_INFO, getWhatsAppUrl } from "@/lib/data";

export function Footer() {
  const whatsappUrl = getWhatsAppUrl(
    "Hi Opera Gym, I found your website and would like to know more about memberships and a gym tour."
  );

  return (
    <footer
      className="border-t"
      style={{
        borderColor: "var(--border-subtle)",
        backgroundColor: "var(--bg-alt)",
      }}
    >
      <div className="mx-auto max-w-[1200px] px-4 pb-24 pt-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="grid grid-cols-4 gap-8 md:grid-cols-8 lg:grid-cols-12">
          <div className="col-span-4 space-y-4 md:col-span-8 lg:col-span-4">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <span
                className="flex h-8 w-8 items-center justify-center rounded-[8px]"
                style={{ backgroundColor: "var(--text-primary)", color: "var(--bg)" }}
              >
                <BrandMark className="h-4 w-4" />
              </span>
              <span className="text-[15px] font-extrabold tracking-[0.12em]">OPERA GYM</span>
            </Link>
            <p className="max-w-xs text-[14px] leading-relaxed" style={{ color: "var(--text-secondary)" }}>
              {GYM_INFO.tagline} Calibrated equipment, disciplined coaching, and clean space near Oberoi Mall.
            </p>
            <div className="flex flex-wrap items-center gap-2.5 pt-2">
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn-primary min-h-[40px] px-5 py-2 text-[13px]">
                <MessageCircle className="h-4 w-4" />
                WhatsApp
              </a>
              <a href={`tel:+${GYM_INFO.phoneRaw}`} className="btn-secondary min-h-[40px] px-5 py-2 text-[13px]">
                <Phone className="h-4 w-4" />
                Call
              </a>
            </div>
          </div>

          <div className="col-span-2 md:col-span-2 lg:col-span-2 lg:col-start-6">
            <h3 className="text-[14px] font-semibold">Studio</h3>
            <ul className="mt-4 space-y-2.5 text-[14px]" style={{ color: "var(--text-secondary)" }}>
              {[
                { href: "/about", label: "About Us" },
                { href: "/facilities", label: "Facilities" },
                { href: "/trainers", label: "Trainers" },
                { href: "/pricing", label: "Pricing" },
                { href: "/schedule", label: "Schedule" },
                { href: "/contact", label: "Contact" },
              ].map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="transition-colors duration-150 hover:text-[var(--brand-primary)]">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-2 md:col-span-3 lg:col-span-2">
            <h3 className="text-[14px] font-semibold">Opening Hours</h3>
            <div className="mt-4 space-y-3 text-[14px]">
              {GYM_INFO.hoursDetail.map((row) => (
                <div key={row.days} className="flex items-start gap-2">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0" style={{ color: "var(--brand-primary)" }} />
                  <div>
                    <div className="font-medium">{row.days}</div>
                    <div className="tabular text-[13px]" style={{ color: "var(--text-secondary)" }}>
                      {row.time}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="col-span-4 md:col-span-3 lg:col-span-3">
            <h3 className="text-[14px] font-semibold">Location & Direct</h3>
            <ul className="mt-4 space-y-3 text-[14px]" style={{ color: "var(--text-secondary)" }}>
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0" style={{ color: "var(--brand-primary)" }} />
                <span>{GYM_INFO.address}</span>
              </li>
              <li>
                <a href={`tel:+${GYM_INFO.phoneRaw}`} className="tabular inline-flex items-center gap-2 transition-colors hover:text-[var(--brand-primary)]">
                  <Phone className="h-4 w-4" style={{ color: "var(--brand-primary)" }} />
                  {GYM_INFO.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={GYM_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 transition-colors hover:text-[var(--brand-primary)]"
                >
                  <InstagramIcon className="h-4 w-4" style={{ color: "var(--brand-primary)" }} />
                  @{GYM_INFO.instagramHandle}
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div
          className="mt-14 flex flex-col items-start justify-between gap-3 border-t pt-6 text-[13px] sm:flex-row sm:items-center"
          style={{ borderColor: "var(--border-subtle)", color: "var(--text-secondary)" }}
        >
          <p className="tabular">© {new Date().getFullYear()} Opera Gym · Malad East, Mumbai</p>
          <p>All memberships in INR (₹) · Sunday Holiday</p>
        </div>
      </div>
    </footer>
  );
}