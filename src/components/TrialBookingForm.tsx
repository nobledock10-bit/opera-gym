"use client";

import React, { useState } from "react";
import { ArrowUpRight, CheckCircle2, MessageCircle } from "lucide-react";
import { DAYS_OF_WEEK, getWhatsAppUrl } from "@/lib/data";

const TIME_SLOTS = [
  "10:00 AM – 12:00 PM",
  "12:00 PM – 03:00 PM",
  "03:00 PM – 06:00 PM",
  "06:00 PM – 08:00 PM",
  "08:00 PM – 10:00 PM",
];

const VISIT_TYPES = [
  "Free Trial Workout",
  "Guided Gym Tour",
  "1-on-1 Coaching",
];

export function TrialBookingForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [visitType, setVisitType] = useState(VISIT_TYPES[0]);
  const [preferredDay, setPreferredDay] = useState(DAYS_OF_WEEK[0]);
  const [timeSlot, setTimeSlot] = useState(TIME_SLOTS[3]);
  const [goal, setGoal] = useState("");
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = [
      `Hi Opera Gym (Malad East)!`,
      `I would like to book a: ${visitType}`,
      `Name: ${name.trim()}`,
      `Phone: ${phone.trim()}`,
      `Preferred Day: ${preferredDay}`,
      `Preferred Time: ${timeSlot}`,
      goal.trim() ? `Goal / Note: ${goal.trim()}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    const url = getWhatsAppUrl(message);
    setSubmittedUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div id="book" className="st-card p-6 sm:p-8">
      <span className="st-badge">
        <MessageCircle className="h-3.5 w-3.5" style={{ color: "var(--brand-primary)" }} />
        Direct WhatsApp Booking
      </span>
      <h2 className="st-h3 mt-4">Book a free trial or studio tour</h2>
      <p className="st-body-sm mt-2">
        Choose a Monday–Saturday slot between 10:00 AM and 10:00 PM. Submitting opens WhatsApp directly with your request pre-filled.
      </p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-5">
        <div>
          <label className="block text-[13px] font-semibold">Request type</label>
          <div className="mt-2 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
            {VISIT_TYPES.map((type) => {
              const selected = visitType === type;
              return (
                <button
                  key={type}
                  type="button"
                  onClick={() => setVisitType(type)}
                  className="min-h-[44px] rounded-full border px-3 py-2 text-[13px] font-semibold transition-all duration-150 active:scale-[0.97]"
                  style={{
                    borderColor: selected ? "var(--brand-primary)" : "var(--border-medium)",
                    backgroundColor: selected ? "var(--brand-primary)" : "var(--surface)",
                    color: selected ? "var(--brand-on-primary)" : "var(--text-primary)",
                  }}
                >
                  {type}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="trial-name" className="block text-[13px] font-semibold">Full name</label>
            <input id="trial-name" type="text" required placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} className="st-input mt-2" />
          </div>
          <div>
            <label htmlFor="trial-phone" className="block text-[13px] font-semibold">Mobile number</label>
            <input id="trial-phone" type="tel" required placeholder="10-digit WhatsApp number" value={phone} onChange={(e) => setPhone(e.target.value)} className="st-input tabular mt-2" />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="trial-day" className="block text-[13px] font-semibold">Preferred day (Sun closed)</label>
            <select id="trial-day" value={preferredDay} onChange={(e) => setPreferredDay(e.target.value as (typeof DAYS_OF_WEEK)[number])} className="st-input mt-2">
              {DAYS_OF_WEEK.map((d) => <option key={d} value={d}>{d}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="trial-slot" className="block text-[13px] font-semibold">Time slot</label>
            <select id="trial-slot" value={timeSlot} onChange={(e) => setTimeSlot(e.target.value)} className="st-input tabular mt-2">
              {TIME_SLOTS.map((slot) => <option key={slot} value={slot}>{slot}</option>)}
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="trial-goal" className="block text-[13px] font-semibold">Fitness goal (optional)</label>
          <textarea id="trial-goal" rows={3} placeholder="Strength, fat loss, beginner guidance, etc." value={goal} onChange={(e) => setGoal(e.target.value)} className="st-input mt-2 resize-none" />
        </div>

        <button type="submit" className="btn-primary group w-full py-3.5 text-[15px]">
          Send Booking via WhatsApp
          <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </button>

        {submittedUrl ? (
          <div className="flex flex-col gap-2 rounded-[12px] p-4 text-[14px] sm:flex-row sm:items-center sm:justify-between" style={{ backgroundColor: "var(--brand-primary-lightest)" }}>
            <span className="inline-flex items-center gap-2 font-medium" style={{ color: "var(--text-primary)" }}>
              <CheckCircle2 className="h-4 w-4 shrink-0" style={{ color: "var(--brand-primary)" }} />
              WhatsApp message drafted for +91 88506 16546.
            </span>
            <a href={submittedUrl} target="_blank" rel="noopener noreferrer" className="font-semibold underline underline-offset-4" style={{ color: "var(--text-primary)" }}>
              Open WhatsApp again
            </a>
          </div>
        ) : null}
      </form>
    </div>
  );
}