"use client";

import React, { useMemo, useState } from "react";
import { ArrowUpRight, Clock, User } from "lucide-react";
import {
  DAYS_OF_WEEK,
  CLASS_TYPES,
  WEEKLY_SCHEDULE,
  type DayOfWeek,
  type ClassType,
  getWhatsAppUrl,
} from "@/lib/data";

export function ScheduleBoard() {
  const [selectedDay, setSelectedDay] = useState<"All" | DayOfWeek>("All");
  const [selectedType, setSelectedType] = useState<"All" | ClassType>("All");

  const filtered = useMemo(() => {
    return WEEKLY_SCHEDULE.filter((s) => {
      const dayMatch = selectedDay === "All" || s.day === selectedDay;
      const typeMatch = selectedType === "All" || s.type === selectedType;
      return dayMatch && typeMatch;
    });
  }, [selectedDay, selectedType]);

  return (
    <div className="space-y-8">
      {/* Operating hours banner */}
      <div
        className="flex flex-col justify-between gap-3 rounded-[16px] px-6 py-4 text-[14px] sm:flex-row sm:items-center"
        style={{ backgroundColor: "var(--surface-muted)", border: "1px solid var(--border-subtle)" }}
      >
        <div className="flex flex-wrap items-center gap-2">
          <Clock className="h-4 w-4" style={{ color: "var(--brand-primary)" }} />
          <span className="font-semibold">Monday – Saturday:</span>
          <span className="tabular" style={{ color: "var(--text-secondary)" }}>10:00 AM – 10:00 PM</span>
        </div>
        <span className="st-badge w-fit">Sunday · Closed (Holiday)</span>
      </div>

      {/* Filter pills */}
      <div className="grid grid-cols-4 gap-6 md:grid-cols-8 lg:grid-cols-12">
        <div className="col-span-4 md:col-span-8 lg:col-span-6">
          <div className="mb-2.5 text-[13px] font-semibold">Filter by day</div>
          <div className="flex flex-nowrap gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0">
            {(["All", ...DAYS_OF_WEEK] as const).map((day) => {
              const active = selectedDay === day;
              return (
                <button
                  key={day}
                  type="button"
                  onClick={() => setSelectedDay(day)}
                  className="min-h-[40px] shrink-0 whitespace-nowrap rounded-full border px-4 py-1.5 text-[13px] font-semibold transition-all duration-150 active:scale-[0.97]"
                  style={{
                    borderColor: active ? "var(--brand-primary)" : "var(--border-medium)",
                    backgroundColor: active ? "var(--brand-primary)" : "var(--surface)",
                    color: active ? "var(--brand-on-primary)" : "var(--text-primary)",
                  }}
                >
                  {day === "All" ? "All days" : day.slice(0, 3)}
                </button>
              );
            })}
          </div>
        </div>

        <div className="col-span-4 md:col-span-8 lg:col-span-6">
          <div className="mb-2.5 text-[13px] font-semibold">Filter by class type</div>
          <div className="flex flex-nowrap gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0">
            {(["All", ...CLASS_TYPES] as const).map((type) => {
              const active = selectedType === type;
              return (
                <button
                  key={type}
                  type="button"
                  onClick={() => setSelectedType(type)}
                  className="min-h-[40px] shrink-0 whitespace-nowrap rounded-full border px-4 py-1.5 text-[13px] font-semibold transition-all duration-150 active:scale-[0.97]"
                  style={{
                    borderColor: active ? "var(--brand-primary)" : "var(--border-medium)",
                    backgroundColor: active ? "var(--brand-primary-lightest)" : "var(--surface)",
                    color: "var(--text-primary)",
                  }}
                >
                  {type === "All" ? "All types" : type}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between text-[14px]" style={{ color: "var(--text-secondary)" }}>
        <span className="tabular font-medium">
          Showing {filtered.length} {filtered.length === 1 ? "session" : "sessions"}
        </span>
        {(selectedDay !== "All" || selectedType !== "All") ? (
          <button
            type="button"
            onClick={() => {
              setSelectedDay("All");
              setSelectedType("All");
            }}
            className="font-semibold underline underline-offset-4"
            style={{ color: "var(--brand-primary)" }}
          >
            Reset filters
          </button>
        ) : null}
      </div>

      {filtered.length === 0 ? (
        <div className="st-card p-12 text-center">
          <p className="text-[16px] font-semibold">No classes match those filters.</p>
          <p className="mt-1 text-[14px]" style={{ color: "var(--text-secondary)" }}>
            Try another day or reset the filters to view all weekly sessions.
          </p>
        </div>
      ) : (
        <div className="st-card divide-y overflow-hidden" style={{ borderColor: "var(--border-subtle)" }}>
          {filtered.map((session) => {
            const bookUrl = getWhatsAppUrl(
              `Hi Opera Gym! I'd like to reserve a spot for "${session.title}" on ${session.day} at ${session.time} with ${session.coach}.`
            );
            return (
              <div
                key={session.id}
                className="grid grid-cols-4 items-center gap-4 px-6 py-5 transition-colors duration-150 hover:bg-[var(--surface-muted)] md:grid-cols-8 lg:grid-cols-12"
              >
                <div className="col-span-4 md:col-span-2 lg:col-span-3">
                  <div className="tabular text-[16px] font-bold">{session.time}</div>
                  <div className="text-[13px]" style={{ color: "var(--text-secondary)" }}>
                    {session.day} · {session.duration}
                  </div>
                </div>

                <div className="col-span-4 md:col-span-4 lg:col-span-6">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="text-[16px] font-semibold">{session.title}</span>
                    <span className="st-badge">{session.type}</span>
                  </div>
                  <div className="mt-1.5 flex items-center gap-3 text-[13px]" style={{ color: "var(--text-secondary)" }}>
                    <span className="inline-flex items-center gap-1">
                      <User className="h-3.5 w-3.5" style={{ color: "var(--brand-primary)" }} />
                      {session.coach}
                    </span>
                    <span>· {session.level}</span>
                    <span className="tabular">· {session.capacity}</span>
                  </div>
                </div>

                <div className="col-span-4 flex md:col-span-2 lg:col-span-3 lg:justify-end">
                  <a href={bookUrl} target="_blank" rel="noopener noreferrer" className="btn-secondary group min-h-[44px] w-full px-5 py-2 text-[13px] md:min-h-[40px] md:w-auto">
                    Reserve Spot
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}