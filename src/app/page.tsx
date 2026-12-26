import Link from "next/link";
import { ArrowRight, ArrowUpRight, Clock, Dumbbell, Users, Calendar, BadgeIndianRupee, MessageCircle, Phone } from "lucide-react";
import { HeroVideo } from "@/components/HeroVideo";
import { Reveal } from "@/components/Reveal";
import { CalorieCalculator } from "@/components/CalorieCalculator";
import { FaqAccordion } from "@/components/FaqAccordion";
import { OberoiMallMap } from "@/components/OberoiMallMap";
import { InstagramIcon } from "@/components/BrandMark";
import { GYM_INFO, HOME_FAQS, getWhatsAppUrl } from "@/lib/data";

const DIRECTORY_CARDS = [
  {
    title: "Facilities & Equipment",
    desc: "Power racks, calibrated plates, cardio deck, conditioning rig, and mobility bays.",
    href: "/facilities",
    image: "/images/facility-cardio.jpg",
    alt: "Opera Gym bright main studio floor",
    Icon: Dumbbell,
  },
  {
    title: "Membership Pricing",
    desc: "Simple monthly and annual packages in INR (₹) with zero hidden charges.",
    href: "/pricing",
    image: "/images/facility-strength.jpg",
    alt: "Opera Gym power racks and barbell platform",
    Icon: BadgeIndianRupee,
  },
  {
    title: "Coaching Team",
    desc: "Certified trainers focused on form, longevity, and measurable progression.",
    href: "/trainers",
    image: "/images/trainer-1.jpg",
    alt: "Head coach at Opera Gym",
    Icon: Users,
  },
  {
    title: "Weekly Schedule",
    desc: "Filterable Monday–Saturday sessions across strength, conditioning, and mobility.",
    href: "/schedule",
    image: "/images/about-floor.jpg",
    alt: "Conditioning zone with rower and plyo boxes",
    Icon: Calendar,
  },
];

export default function HomePage() {
  const whatsappUrl = getWhatsAppUrl(
    "Hi Opera Gym! I'd like to book a free trial or ask about memberships in Malad East."
  );

  return (
    <div>
      {/* Hero with auto-playing video & Stone green pill CTA */}
      <section className="relative h-[82svh] min-h-[500px] max-h-[820px] w-full overflow-hidden sm:h-[80vh] sm:min-h-[560px]">
        <HeroVideo />

        <div className="absolute inset-0 flex flex-col justify-end">
          <div className="mx-auto w-full max-w-[1200px] px-4 pb-8 sm:px-6 sm:pb-16 lg:px-8">
            <div className="max-w-3xl text-white">
              {/* Fixed live indicator pill: shrink-0 dot stays strictly inline with text on all phones */}
              <div className="hero-enter mb-4 inline-flex max-w-full items-center gap-2 rounded-full border border-white/25 bg-black/40 px-3.5 py-1.5 text-[12px] font-medium leading-none text-white sm:mb-5 sm:bg-white/15 sm:px-4 sm:text-[13px]">
                <span className="h-2 w-2 shrink-0 rounded-full" style={{ backgroundColor: "#33bf87" }} aria-hidden="true" />
                <span className="truncate sm:hidden">Malad East · 10 AM – 10 PM (Mon–Sat)</span>
                <span className="hidden sm:inline">Malad East, near Oberoi Mall · Mon–Sat · 10:00 AM – 10:00 PM</span>
              </div>

              <h1 className="hero-enter-delay-1 text-[2.2rem] font-extrabold leading-[1.08] tracking-[-0.03em] sm:text-[clamp(2.75rem,5.2vw,4.5rem)] sm:leading-[1.1]">
                Stronger every day.
                <br />
                No distractions.
              </h1>

              <p className="hero-enter-delay-1 mt-3.5 max-w-xl text-[15px] leading-relaxed text-white/85 sm:mt-5 sm:text-[18px]">
                {GYM_INFO.description}
              </p>

              <div className="hero-enter-delay-2 mt-6 flex flex-col gap-2.5 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
                <Link href="/contact#book" className="btn-primary group min-h-[48px] w-full px-6 py-3 text-[15px] sm:w-auto sm:px-7 sm:py-3.5">
                  Book Free Trial
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </Link>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border-[1.5px] border-white/70 bg-black/40 px-6 py-3 text-[15px] font-semibold text-white transition-all duration-150 hover:bg-white hover:text-[#1a1a1a] active:scale-[0.97] sm:w-auto"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" />
                  WhatsApp Us
                </a>

                <Link
                  href="/pricing"
                  className="group inline-flex min-h-[40px] items-center justify-center gap-1.5 px-3 py-2 text-[14px] font-semibold text-white underline-offset-4 hover:underline sm:justify-start"
                >
                  INR Plans
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Highlights Band (Stone gray50 #F5F5F7) */}
      <section style={{ backgroundColor: "var(--bg-alt)" }}>
        <div className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6 lg:px-8">
          <div className="grid grid-cols-4 gap-4 md:grid-cols-8 lg:grid-cols-12">
            {[
              { label: "Training floor", value: "7,200 sq ft" },
              { label: "Opening hours", value: "10 AM – 10 PM" },
              { label: "Open days", value: "Mon – Sat" },
              { label: "Sunday", value: "Holiday" },
            ].map((stat) => (
              <div key={stat.label} className="st-card col-span-2 p-4 sm:p-5 md:col-span-2 lg:col-span-3">
                <div className="text-[13px] font-medium" style={{ color: "var(--text-secondary)" }}>
                  {stat.label}
                </div>
                <div className="tabular mt-1 whitespace-nowrap text-[17px] font-extrabold tracking-tight sm:text-[22px]">
                  {stat.value}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Multi-page Directory Grid (White) */}
      <section className="mx-auto max-w-[1200px] px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="st-badge">Explore Opera Gym</span>
              <h2 className="st-h2 mt-3">Everything your training needs.</h2>
            </div>
            <Link href="/about" className="btn-secondary group">
              About Us
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-4 gap-6 md:grid-cols-8 lg:grid-cols-12">
          {DIRECTORY_CARDS.map((card, i) => {
            const Icon = card.Icon;
            return (
              <Reveal key={card.href} delayMs={i * 65} className="col-span-4 md:col-span-4 lg:col-span-3">
                <Link href={card.href} className="st-card st-card-hover group flex h-full flex-col overflow-hidden active:scale-[0.98]">
                  <div className="relative aspect-[4/3] w-full overflow-hidden" style={{ backgroundColor: "var(--surface-muted)" }}>
                    <img
                      src={card.image}
                      alt={card.alt}
                      className="motion-img h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                      loading="lazy"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <span
                        className="inline-flex h-10 w-10 items-center justify-center rounded-[10px]"
                        style={{ backgroundColor: "var(--brand-primary-lightest)", color: "var(--brand-primary)" }}
                      >
                        <Icon className="h-5 w-5" strokeWidth={2} />
                      </span>
                      <h3 className="mt-3 text-[18px] font-bold tracking-tight">{card.title}</h3>
                      <p className="mt-2 text-[14px] leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                        {card.desc}
                      </p>
                    </div>
                    <div className="mt-5 inline-flex items-center gap-1.5 text-[14px] font-semibold" style={{ color: "var(--brand-primary)" }}>
                      Explore
                      <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                    </div>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Calorie Calculator (Gray50 alternating band) */}
      <section id="calories" className="py-14 sm:py-20 lg:py-24" style={{ backgroundColor: "var(--bg-alt)" }}>
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mb-10 max-w-2xl">
              <span className="st-badge">Daily Utility</span>
              <h2 className="st-h2 mt-3">Calorie & Macro Calculator</h2>
              <p className="st-body mt-3">
                Get your daily calorie target and balanced protein, carb, and fat breakdown in seconds — then send it directly to our coaches on WhatsApp.
              </p>
            </div>
          </Reveal>
          <Reveal delayMs={70}>
            <CalorieCalculator />
          </Reveal>
        </div>
      </section>

      {/* FAQ (White) */}
      <section id="faq" className="mx-auto max-w-[1200px] px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="grid grid-cols-4 gap-10 md:grid-cols-8 lg:grid-cols-12">
          <div className="col-span-4 md:col-span-8 lg:col-span-4">
            <Reveal>
              <span className="st-badge">FAQ</span>
              <h2 className="st-h2 mt-3">Got questions?</h2>
              <p className="st-body mt-3">
                Straight answers about timings, location around Oberoi Mall, INR memberships, and starting at Opera Gym.
              </p>
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn-primary group mt-6">
                Ask on WhatsApp
                <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </Reveal>
          </div>
          <div className="col-span-4 md:col-span-8 lg:col-span-8">
            <Reveal delayMs={65}>
              <FaqAccordion items={HOME_FAQS} />
            </Reveal>
          </div>
        </div>
      </section>

      {/* Hours, Contact & Live Map (Gray50) */}
      <section className="py-14 sm:py-20 lg:py-24" style={{ backgroundColor: "var(--bg-alt)" }}>
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid grid-cols-4 gap-8 md:grid-cols-8 lg:grid-cols-12">
              <div className="st-card col-span-4 flex flex-col justify-between p-7 sm:p-8 md:col-span-8 lg:col-span-5">
                <div>
                  <span className="st-badge">Visit Us · Mumbai</span>
                  <h2 className="st-h2 mt-4">Find us near Oberoi Mall.</h2>
                  <p className="st-body-sm mt-3">{GYM_INFO.address}</p>

                  <div className="mt-6 space-y-3 border-y py-5 text-[14px]" style={{ borderColor: "var(--border-subtle)" }}>
                    <div className="flex items-center justify-between gap-4">
                      <span className="flex items-center gap-2 font-medium">
                        <Clock className="h-4 w-4" style={{ color: "var(--brand-primary)" }} />
                        Monday – Saturday
                      </span>
                      <span className="tabular font-semibold">10 AM – 10 PM</span>
                    </div>
                    <div className="flex items-center justify-between gap-4">
                      <span className="pl-6" style={{ color: "var(--text-secondary)" }}>Sunday</span>
                      <span className="st-badge">Closed (Holiday)</span>
                    </div>
                  </div>
                </div>

                <div className="mt-6 space-y-2.5">
                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn-primary w-full">
                      <MessageCircle className="h-4 w-4" />
                      WhatsApp
                    </a>
                    <a href={`tel:+${GYM_INFO.phoneRaw}`} className="btn-secondary tabular w-full">
                      <Phone className="h-4 w-4" />
                      {GYM_INFO.phoneLocal}
                    </a>
                  </div>
                  <a href={GYM_INFO.instagramUrl} target="_blank" rel="noopener noreferrer" className="btn-neutral group w-full">
                    <InstagramIcon className="h-4 w-4" style={{ color: "var(--brand-primary)" }} />
                    @{GYM_INFO.instagramHandle}
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>
                </div>
              </div>

              <div className="col-span-4 md:col-span-8 lg:col-span-7">
                <OberoiMallMap heightClass="min-h-[300px] sm:min-h-[380px]" />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Stone Signature Bold Green Final CTA Band */}
      <section style={{ backgroundColor: "var(--brand-primary)", color: "var(--brand-on-primary)" }}>
        <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-6 px-4 py-16 sm:px-6 md:flex-row md:items-center lg:px-8 lg:py-20">
          <div className="max-w-xl">
            <h2 className="st-h2 text-current">Ready to start at Opera Gym?</h2>
            <p className="mt-2 text-[16px] opacity-90">
              Walk in for a free trial workout or tour around Oberoi Mall, Malad East.
            </p>
          </div>
          <Link
            href="/contact#book"
            className="group inline-flex min-h-[48px] shrink-0 items-center gap-2 rounded-full bg-white px-7 py-3 text-[15px] font-bold text-[#1a1a1a] transition-all duration-150 hover:bg-[#f5f5f7] active:scale-[0.97]"
          >
            Book Free Trial
            <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </div>
      </section>
    </div>
  );
}