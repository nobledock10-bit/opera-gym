import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Award } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { TRAINERS, getWhatsAppUrl } from "@/lib/data";

export const metadata: Metadata = {
  title: "Trainers & Coaching",
  description: "Meet the certified strength, hypertrophy, and mobility coaches at Opera Gym Malad East, Mumbai.",
};

export default function TrainersPage() {
  return (
    <div className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-20">
      <div className="max-w-2xl">
        <span className="hero-enter st-badge">Coaching Team</span>
        <h1 className="hero-enter-delay-1 st-h1 mt-4">Small ratios. Real guidance.</h1>
        <p className="hero-enter-delay-2 st-body mt-3">
          Our coaches focus on crisp technique, progressive programming, and sustainable nutrition — available for floor support, classes, and 1-on-1 training.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-4 gap-6 md:grid-cols-8 lg:grid-cols-12">
        {TRAINERS.map((coach, idx) => {
          const consultUrl = getWhatsAppUrl(
            `Hi Opera Gym! I'd like to book a coaching consultation with ${coach.name} (${coach.role}).`
          );

          return (
            <Reveal key={coach.id} delayMs={idx * 70} className="col-span-4 md:col-span-4 lg:col-span-4">
              <article className="st-card st-card-hover group flex h-full flex-col overflow-hidden">
                <div className="relative aspect-[4/5] w-full overflow-hidden" style={{ backgroundColor: "var(--surface-muted)" }}>
                  <img
                    src={coach.image}
                    alt={coach.alt}
                    loading="lazy"
                    className="motion-img h-full w-full object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="st-badge">{coach.role}</span>
                      <span className="tabular text-[12px] font-medium" style={{ color: "var(--text-secondary)" }}>
                        {coach.experience}
                      </span>
                    </div>

                    <h2 className="mt-3 text-[22px] font-bold tracking-tight">{coach.name}</h2>
                    <p className="st-body-sm mt-2">{coach.bio}</p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {coach.specialties.map((spec) => (
                        <span
                          key={spec}
                          className="rounded-full px-3 py-1 text-[12px] font-medium"
                          style={{ backgroundColor: "var(--surface-muted)", color: "var(--text-primary)" }}
                        >
                          {spec}
                        </span>
                      ))}
                    </div>

                    <div className="mt-4 flex items-start gap-2 border-t pt-4 text-[12px] font-medium" style={{ borderColor: "var(--border-subtle)", color: "var(--text-secondary)" }}>
                      <Award className="mt-0.5 h-4 w-4 shrink-0" style={{ color: "var(--brand-primary)" }} />
                      <span>{coach.certifications.join(" · ")}</span>
                    </div>
                  </div>

                  <a href={consultUrl} target="_blank" rel="noopener noreferrer" className="btn-secondary group mt-6 w-full">
                    Consult on WhatsApp
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>

      <Reveal className="mt-14">
        <div className="flex flex-col items-start justify-between gap-4 rounded-[16px] p-7 sm:flex-row sm:items-center sm:p-8" style={{ backgroundColor: "var(--bg-alt)", border: "1px solid var(--border-subtle)" }}>
          <div>
            <h3 className="text-[20px] font-bold tracking-tight">Not sure which coach fits your goal?</h3>
            <p className="mt-1 text-[14px]" style={{ color: "var(--text-secondary)" }}>
              Book a free movement assessment and we will match your plan directly.
            </p>
          </div>
          <Link href="/contact#book" className="btn-primary group shrink-0">
            Book Assessment
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          </Link>
        </div>
      </Reveal>
    </div>
  );
}