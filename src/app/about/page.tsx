import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { OberoiMallMap } from "@/components/OberoiMallMap";
import { GYM_INFO, getWhatsAppUrl } from "@/lib/data";

export const metadata: Metadata = {
  title: "About Us",
  description: "The training philosophy behind Opera Gym in Malad East, Mumbai.",
};

const PRINCIPLES = [
  {
    title: "Form over ego",
    body: "Every lift starts with biomechanics and controlled tempo. Better mechanics keep you progressing for decades instead of chasing shortcuts.",
  },
  {
    title: "Clean, ordered floors",
    body: "No cluttered corridors or mismatched gear. Equipment is racked, calibrated, and spaced for focused sessions.",
  },
  {
    title: "Clear, honest numbers",
    body: "From progressive barbell loads to realistic INR plans and calorie targets, we favor real metrics over vague hype.",
  },
  {
    title: "Consistency wins",
    body: "Open Monday through Saturday from 10 AM to 10 PM so students and professionals around Oberoi Mall can stay consistent.",
  },
];

export default function AboutPage() {
  const whatsappUrl = getWhatsAppUrl(
    "Hi Opera Gym! I'd love to learn more about your studio in Malad East and visit for a tour."
  );

  return (
    <div>
      <section className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-20">
        <div className="max-w-3xl">
          <span className="hero-enter st-badge">About Opera Gym · Malad East</span>
          <h1 className="hero-enter-delay-1 st-h1 mt-4">
            Built for people who take their training seriously.
          </h1>
          <p className="hero-enter-delay-2 st-body mt-4">
            Opera Gym was created in Mumbai to make great training simple, welcoming, and distraction-free. Around Oberoi Mall, Malad East, we maintain a clean studio built on calibrated equipment, attentive coaching, and fair INR memberships.
          </p>
        </div>

        <Reveal className="mt-12">
          <div className="st-card group overflow-hidden">
            <div className="aspect-[16/9] max-h-[520px] w-full overflow-hidden" style={{ backgroundColor: "var(--surface-muted)" }}>
              <img
                src="/images/facility-training.jpg"
                alt="Sunlit dumbbell and strength floor at Opera Gym"
                className="motion-img h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
              />
            </div>
            <div className="grid grid-cols-4 divide-x divide-y border-t md:grid-cols-8 sm:divide-y-0 lg:grid-cols-12" style={{ borderColor: "var(--border-subtle)" }}>
              {[
                { k: "Location", v: "Malad East" },
                { k: "Landmark", v: "Oberoi Mall" },
                { k: "Hours", v: "10 AM – 10 PM" },
                { k: "Direct", v: GYM_INFO.phoneLocal },
              ].map((item) => (
                <div key={item.k} className="col-span-2 p-5 md:col-span-2 lg:col-span-3" style={{ borderColor: "var(--border-subtle)" }}>
                  <div className="text-[12px] font-medium" style={{ color: "var(--text-secondary)" }}>{item.k}</div>
                  <div className="tabular mt-1 text-[17px] font-bold">{item.v}</div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      <section className="py-20" style={{ backgroundColor: "var(--bg-alt)" }}>
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="st-h2">How we run the floor every day</h2>
          </Reveal>
          <div className="mt-10 grid grid-cols-4 gap-6 md:grid-cols-8 lg:grid-cols-12">
            {PRINCIPLES.map((p, idx) => (
              <Reveal key={p.title} delayMs={idx * 65} className="col-span-4 md:col-span-4 lg:col-span-6">
                <div className="st-card h-full p-7">
                  <CheckCircle2 className="h-6 w-6" style={{ color: "var(--brand-primary)" }} />
                  <h3 className="mt-4 text-[20px] font-bold tracking-tight">{p.title}</h3>
                  <p className="st-body-sm mt-2">{p.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1200px] px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid grid-cols-4 gap-8 md:grid-cols-8 lg:grid-cols-12">
          <div className="col-span-4 md:col-span-8 lg:col-span-7">
            <Reveal><OberoiMallMap heightClass="h-[360px]" /></Reveal>
          </div>
          <div className="col-span-4 flex flex-col justify-center md:col-span-8 lg:col-span-5">
            <Reveal delayMs={70}>
              <span className="st-badge">Walk the Floor</span>
              <h2 className="st-h2 mt-3">See Opera Gym in person.</h2>
              <p className="st-body mt-3">
                Drop by for a free guided walkthrough or trial workout Monday to Saturday, 10:00 AM to 10:00 PM. Closed Sundays for sanitation and rest.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link href="/contact#book" className="btn-primary group">
                  Book Studio Tour
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </Link>
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn-secondary group">
                  WhatsApp Owner
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}