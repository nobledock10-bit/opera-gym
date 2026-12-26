import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { PricingSection } from "@/components/PricingSection";

export const metadata: Metadata = {
  title: "Membership Pricing (INR)",
  description: "Flexible monthly and annual gym membership packages in Indian Rupees (INR) at Opera Gym Malad East, Mumbai.",
};

export default function PricingPage() {
  return (
    <div className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-20">
      <div className="mb-12 max-w-2xl">
        <span className="hero-enter st-badge">Memberships · INR (₹)</span>
        <h1 className="hero-enter-delay-1 st-h1 mt-4">Clear plans. Zero surprises.</h1>
        <p className="hero-enter-delay-2 st-body mt-3">
          Switch between monthly flexibility and annual savings. All plans include Monday to Saturday access (10:00 AM – 10:00 PM), closed Sundays.
        </p>
      </div>

      <PricingSection />

      <Reveal className="mt-14">
        <div className="flex flex-col items-start justify-between gap-4 rounded-[16px] p-7 sm:flex-row sm:items-center sm:p-8" style={{ backgroundColor: "var(--bg-alt)", border: "1px solid var(--border-subtle)" }}>
          <div>
            <h2 className="text-[20px] font-bold tracking-tight">Want to try the gym first?</h2>
            <p className="mt-1 text-[14px]" style={{ color: "var(--text-secondary)" }}>
              Book a free guided trial workout before choosing your membership.
            </p>
          </div>
          <Link href="/contact#book" className="btn-primary group shrink-0">
            Book Free Trial
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          </Link>
        </div>
      </Reveal>
    </div>
  );
}