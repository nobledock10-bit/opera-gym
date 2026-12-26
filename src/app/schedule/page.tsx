import type { Metadata } from "next";
import { ScheduleBoard } from "@/components/ScheduleBoard";

export const metadata: Metadata = {
  title: "Weekly Class Schedule",
  description: "Filter Opera Gym weekly training sessions by day and class type. Open Monday to Saturday, 10 AM to 10 PM.",
};

export default function SchedulePage() {
  return (
    <div className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-20">
      <div className="mb-10 max-w-2xl">
        <span className="hero-enter st-badge">Weekly Schedule</span>
        <h1 className="hero-enter-delay-1 st-h1 mt-4">Small-group classes, Mon to Sat.</h1>
        <p className="hero-enter-delay-2 st-body mt-3">
          Filter by day or training focus and reserve your spot directly on WhatsApp. Open floor access runs continuously from 10:00 AM to 10:00 PM.
        </p>
      </div>

      <ScheduleBoard />
    </div>
  );
}