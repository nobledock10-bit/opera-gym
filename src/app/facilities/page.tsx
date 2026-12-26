import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { FACILITIES } from "@/lib/data";

export const metadata: Metadata = {
  title: "Facilities & Equipment",
  description: "Explore Opera Gym training zones, power racks, dumbbells, cardio deck, conditioning rig, and mobility bays in Malad East.",
};

export default function FacilitiesPage() {
  return (
    <div className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-20">
      <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
        <div className="max-w-2xl">
          <span className="hero-enter st-badge">Facilities & Equipment</span>
          <h1 className="hero-enter-delay-1 st-h1 mt-4">Calibrated across six zones.</h1>
          <p className="hero-enter-delay-2 st-body mt-3">
            Every square foot near Oberoi Mall is arranged for flow, safety, and focused workouts — from heavy barbell bays to mobility mats.
          </p>
        </div>
        <Link href="/contact#book" className="btn-primary group shrink-0">
          Schedule Floor Tour
          <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
        </Link>
      </div>

      <div className="mt-12 grid grid-cols-4 gap-6 md:grid-cols-8 lg:grid-cols-12">
        {FACILITIES.map((zone, idx) => {
          const wide = zone.span === "wide";
          return (
            <Reveal
              key={zone.id}
              delayMs={idx * 65}
              className={wide ? "col-span-4 md:col-span-8 lg:col-span-7" : "col-span-4 md:col-span-8 lg:col-span-5"}
            >
              <article className="st-card st-card-hover group flex h-full flex-col overflow-hidden">
                <div
                  className={`relative w-full overflow-hidden ${wide ? "aspect-[16/10]" : "aspect-[4/3]"}`}
                  style={{ backgroundColor: "var(--surface-muted)" }}
                >
                  <img
                    src={zone.image}
                    alt={zone.alt}
                    loading="lazy"
                    className="motion-img h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="st-badge">{zone.subtitle}</span>
                      <span className="tabular text-[13px] font-semibold" style={{ color: "var(--text-secondary)" }}>
                        {zone.areaSqFt}
                      </span>
                    </div>
                    <h2 className="mt-3 text-[22px] font-bold tracking-tight">{zone.title}</h2>
                    <p className="st-body-sm mt-2">{zone.description}</p>
                  </div>

                  <ul className="mt-5 grid grid-cols-1 gap-2 border-t pt-4 sm:grid-cols-2" style={{ borderColor: "var(--border-subtle)" }}>
                    {zone.equipment.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-[13px] font-medium">
                        <Check className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={2.5} style={{ color: "var(--brand-primary)" }} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>

      <Reveal className="mt-14">
        <div className="rounded-[16px] p-7 sm:p-8" style={{ backgroundColor: "var(--bg-alt)", border: "1px solid var(--border-subtle)" }}>
          <div className="text-[14px] font-bold">Included studio amenities</div>
          <div className="mt-5 grid grid-cols-4 gap-4 text-[14px] md:grid-cols-8 lg:grid-cols-12">
            {[
              "Climate-controlled floors",
              "Personal storage lockers",
              "Sanitized shower & washrooms",
              "Chilled RO hydration station",
            ].map((a) => (
              <div key={a} className="col-span-2 flex items-center gap-2 font-medium md:col-span-4 lg:col-span-3">
                <Check className="h-4 w-4 shrink-0" strokeWidth={2.5} style={{ color: "var(--brand-primary)" }} />
                <span>{a}</span>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </div>
  );
}