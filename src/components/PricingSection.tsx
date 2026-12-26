"use client";

import React, { useState } from "react";
import { ArrowUpRight, Check, Minus } from "lucide-react";
import { MEMBERSHIP_PLANS, PLAN_COMPARISON, formatINR, getWhatsAppUrl } from "@/lib/data";

export function PricingSection() {
  const [billing, setBilling] = useState<"monthly" | "annual">("annual");

  return (
    <div className="space-y-16">
      <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <p className="text-[15px]" style={{ color: "var(--text-secondary)" }}>
          Simple INR (₹) pricing. No hidden maintenance charges.
        </p>

        {/* Stone pill switch */}
        <div
          className="grid w-full grid-cols-2 items-center rounded-full border p-1 sm:inline-flex sm:w-auto"
          style={{ backgroundColor: "var(--surface-muted)", borderColor: "var(--border-subtle)" }}
          role="group"
          aria-label="Billing frequency"
        >
          {(["monthly", "annual"] as const).map((cycle) => {
            const active = billing === cycle;
            return (
              <button
                key={cycle}
                type="button"
                onClick={() => setBilling(cycle)}
                className="min-h-[42px] rounded-full px-3 py-2 text-[13px] font-semibold whitespace-nowrap transition-all duration-150 active:scale-[0.97] sm:min-h-[40px] sm:px-5 sm:text-[14px]"
                style={{
                  backgroundColor: active ? "var(--brand-primary)" : "transparent",
                  color: active ? "var(--brand-on-primary)" : "var(--text-secondary)",
                }}
              >
                {cycle === "monthly" ? "Monthly" : (<><span className="sm:hidden">Annual (-20%+)</span><span className="hidden sm:inline">Annual (Save 20%+)</span></>)}
              </button>
            );
          })}
        </div>
      </div>

      {/* Pricing cards — recommended highlighted with 2px solid #00A868 */}
      <div className="grid grid-cols-4 gap-6 md:grid-cols-8 lg:grid-cols-12">
        {MEMBERSHIP_PLANS.map((plan) => {
          const displayedPrice = billing === "monthly" ? plan.monthlyPriceINR : plan.annualMonthlyEquivalentINR;
          const savings = plan.monthlyPriceINR * 12 - plan.annualTotalINR;
          const whatsappUrl = getWhatsAppUrl(
            `Hi Opera Gym! I'm interested in the ${plan.name} plan (${billing === "annual" ? `Annual — ${formatINR(plan.annualTotalINR)}/year` : `Monthly — ${formatINR(plan.monthlyPriceINR)}/month`}). Can we schedule a tour or get started?`
          );
          const featured = Boolean(plan.badge);

          return (
            <div
              key={plan.id}
              className="st-card st-card-hover col-span-4 flex flex-col justify-between p-7 sm:p-8 md:col-span-4 lg:col-span-4"
              style={{
                borderColor: featured ? "var(--brand-primary)" : "var(--border-subtle)",
                borderWidth: featured ? "2px" : "1px",
              }}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-[22px] font-bold tracking-tight">{plan.name}</h2>
                  {plan.badge ? <span className="st-badge-solid">{plan.badge}</span> : null}
                </div>

                <p className="mt-2.5 text-[14px] leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                  {plan.description}
                </p>

                <div className="mt-6 border-y py-6" style={{ borderColor: "var(--border-subtle)" }}>
                  <div className="flex items-baseline gap-1.5">
                    <span className="tabular text-[40px] font-extrabold leading-none tracking-[-0.03em]">
                      {formatINR(displayedPrice)}
                    </span>
                    <span className="text-[14px] font-medium" style={{ color: "var(--text-secondary)" }}>
                      / month
                    </span>
                  </div>
                  <div className="tabular mt-2 text-[13px]" style={{ color: "var(--text-secondary)" }}>
                    {billing === "annual"
                      ? `Billed ${formatINR(plan.annualTotalINR)} yearly · save ${formatINR(savings)}`
                      : "Billed monthly · pause or upgrade anytime"}
                  </div>
                </div>

                <ul className="mt-6 space-y-3.5">
                  {plan.highlights.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5 text-[14px]">
                      <Check className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={2.5} style={{ color: "var(--brand-primary)" }} />
                      <span style={{ color: "var(--text-primary)" }}>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className={`${featured ? "btn-primary" : "btn-secondary"} group mt-8 w-full`}>
                {plan.whatsappLabel}
                <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </div>
          );
        })}
      </div>

      {/* Clean Stone comparison table */}
      <div className="st-card overflow-hidden">
        <div className="border-b px-6 py-5" style={{ borderColor: "var(--border-subtle)", backgroundColor: "var(--surface-muted)" }}>
          <h3 className="text-[18px] font-bold">Compare Packages</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px] text-left text-[14px]">
            <thead>
              <tr className="border-b" style={{ borderColor: "var(--border-subtle)" }}>
                <th className="px-6 py-4 font-semibold" style={{ color: "var(--text-secondary)" }}>Included Feature</th>
                <th className="px-4 py-4 text-center font-semibold">Essential</th>
                <th className="px-4 py-4 text-center font-semibold" style={{ color: "var(--brand-primary)" }}>Performance</th>
                <th className="px-4 py-4 text-center font-semibold">1-on-1 Coaching</th>
              </tr>
            </thead>
            <tbody className="divide-y" style={{ borderColor: "var(--border-subtle)" }}>
              {PLAN_COMPARISON.map((row) => (
                <tr key={row.feature} className="transition-colors hover:bg-[var(--surface-muted)]">
                  <td className="px-6 py-4 font-medium">{row.feature}</td>
                  {[row.essential, row.performance, row.private].map((has, i) => (
                    <td key={i} className="px-4 py-4 text-center">
                      {has ? (
                        <Check className="mx-auto h-4 w-4" strokeWidth={2.5} style={{ color: "var(--brand-primary)" }} aria-label="Included" />
                      ) : (
                        <Minus className="mx-auto h-4 w-4 opacity-30" aria-label="Not included" />
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}