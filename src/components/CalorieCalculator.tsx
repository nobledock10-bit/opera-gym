"use client";

import React, { useMemo, useState } from "react";
import { ArrowUpRight, Flame, RotateCcw } from "lucide-react";
import { getWhatsAppUrl } from "@/lib/data";

type Gender = "male" | "female";
type Goal = "cut" | "maintain" | "bulk";

const ACTIVITY_LEVELS = [
  { value: 1.2, label: "Sedentary — desk job, minimal exercise" },
  { value: 1.375, label: "Light — 1–3 workouts / week" },
  { value: 1.55, label: "Moderate — 3–5 workouts / week" },
  { value: 1.725, label: "Active — 6 workouts / week" },
];

const GOALS: { id: Goal; label: string; delta: number; note: string }[] = [
  { id: "cut", label: "Fat loss", delta: -450, note: "Moderate deficit (~0.4–0.5 kg/wk)" },
  { id: "maintain", label: "Maintain", delta: 0, note: "Steady body composition" },
  { id: "bulk", label: "Lean gain", delta: 300, note: "Controlled surplus for muscle" },
];

export function CalorieCalculator() {
  const [gender, setGender] = useState<Gender>("male");
  const [age, setAge] = useState(26);
  const [heightCm, setHeightCm] = useState(175);
  const [weightKg, setWeightKg] = useState(74);
  const [activity, setActivity] = useState(1.55);
  const [goal, setGoal] = useState<Goal>("cut");

  const results = useMemo(() => {
    const safeAge = Math.max(14, Math.min(90, Number(age) || 26));
    const safeHeight = Math.max(120, Math.min(230, Number(heightCm) || 175));
    const safeWeight = Math.max(35, Math.min(200, Number(weightKg) || 74));

    const bmr =
      gender === "male"
        ? 10 * safeWeight + 6.25 * safeHeight - 5 * safeAge + 5
        : 10 * safeWeight + 6.25 * safeHeight - 5 * safeAge - 161;

    const tdee = bmr * activity;
    const goalObj = GOALS.find((g) => g.id === goal) ?? GOALS[0];
    const targetCalories = Math.max(1200, Math.round(tdee + goalObj.delta));

    const proteinGrams = Math.round(safeWeight * (goal === "cut" ? 2.0 : 1.8));
    const fatGrams = Math.round((targetCalories * 0.27) / 9);
    const carbsGrams = Math.max(
      40,
      Math.round((targetCalories - proteinGrams * 4 - fatGrams * 9) / 4)
    );

    return {
      bmr: Math.round(bmr),
      tdee: Math.round(tdee),
      targetCalories,
      proteinGrams,
      fatGrams,
      carbsGrams,
      goalNote: goalObj.note,
      goalLabel: goalObj.label,
    };
  }, [gender, age, heightCm, weightKg, activity, goal]);

  const handleReset = () => {
    setGender("male");
    setAge(26);
    setHeightCm(175);
    setWeightKg(74);
    setActivity(1.55);
    setGoal("cut");
  };

  const whatsappUrl = getWhatsAppUrl(
    `Hi Opera Gym! I used the calorie calculator on your website.\nGoal: ${results.goalLabel}\nTarget: ${results.targetCalories} kcal/day (P: ${results.proteinGrams}g / C: ${results.carbsGrams}g / F: ${results.fatGrams}g)\nStats: ${weightKg}kg, ${heightCm}cm, age ${age}.\nI'd love to discuss a training plan.`
  );

  return (
    <div className="st-card overflow-hidden">
      <div className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-12">
        <div
          className="col-span-4 border-b p-6 sm:p-8 md:col-span-8 lg:col-span-7 lg:border-b-0 lg:border-r"
          style={{ borderColor: "var(--border-subtle)" }}
        >
          <div className="flex items-center justify-between gap-4">
            <span className="st-badge">
              <Flame className="h-3.5 w-3.5" style={{ color: "var(--brand-primary)" }} />
              Mifflin-St Jeor Calculator
            </span>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full px-3 text-[13px] font-medium transition-colors hover:bg-[var(--surface-muted)]"
              style={{ color: "var(--text-secondary)" }}
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset
            </button>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label className="block text-[13px] font-semibold">Biological sex</label>
              <div className="mt-2 grid grid-cols-2 gap-2.5">
                {(["male", "female"] as Gender[]).map((g) => {
                  const selected = gender === g;
                  return (
                    <button
                      key={g}
                      type="button"
                      onClick={() => setGender(g)}
                      className="min-h-[44px] rounded-full border px-4 py-2 text-[14px] font-semibold capitalize transition-all duration-150 active:scale-[0.97]"
                      style={{
                        borderColor: selected ? "var(--brand-primary)" : "var(--border-medium)",
                        backgroundColor: selected ? "var(--brand-primary)" : "var(--surface)",
                        color: selected ? "var(--brand-on-primary)" : "var(--text-primary)",
                      }}
                    >
                      {g}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label htmlFor="calc-age" className="block text-[13px] font-semibold">Age (years)</label>
              <input id="calc-age" type="number" min={14} max={90} value={age} onChange={(e) => setAge(Number(e.target.value))} className="st-input tabular mt-2" />
            </div>

            <div>
              <label htmlFor="calc-height" className="block text-[13px] font-semibold">Height (cm)</label>
              <input id="calc-height" type="number" min={120} max={230} value={heightCm} onChange={(e) => setHeightCm(Number(e.target.value))} className="st-input tabular mt-2" />
            </div>

            <div>
              <label htmlFor="calc-weight" className="block text-[13px] font-semibold">Weight (kg)</label>
              <input id="calc-weight" type="number" min={35} max={200} value={weightKg} onChange={(e) => setWeightKg(Number(e.target.value))} className="st-input tabular mt-2" />
            </div>

            <div>
              <label htmlFor="calc-activity" className="block text-[13px] font-semibold">Activity level</label>
              <select id="calc-activity" value={activity} onChange={(e) => setActivity(Number(e.target.value))} className="st-input mt-2">
                {ACTIVITY_LEVELS.map((lvl) => (
                  <option key={lvl.value} value={lvl.value}>{lvl.label}</option>
                ))}
              </select>
            </div>

            <div className="sm:col-span-2">
              <label className="block text-[13px] font-semibold">Training goal</label>
              <div className="mt-2 grid grid-cols-3 gap-2.5">
                {GOALS.map((g) => {
                  const selected = goal === g.id;
                  return (
                    <button
                      key={g.id}
                      type="button"
                      onClick={() => setGoal(g.id)}
                      className="min-h-[46px] rounded-full border px-2 py-2 text-[12px] font-semibold whitespace-nowrap transition-all duration-150 active:scale-[0.97] sm:px-3 sm:text-[14px]"
                      style={{
                        borderColor: selected ? "var(--brand-primary)" : "var(--border-medium)",
                        backgroundColor: selected ? "var(--brand-primary)" : "var(--surface)",
                        color: selected ? "var(--brand-on-primary)" : "var(--text-primary)",
                      }}
                    >
                      {g.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        <div
          className="col-span-4 flex flex-col justify-between p-6 sm:p-8 md:col-span-8 lg:col-span-5"
          style={{ backgroundColor: "var(--surface-muted)" }}
        >
          <div>
            <div className="text-[13px] font-semibold" style={{ color: "var(--text-secondary)" }}>
              Daily Target · {results.goalLabel}
            </div>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="tabular text-[42px] font-extrabold leading-none tracking-[-0.03em] sm:text-[52px]" style={{ color: "var(--brand-primary)" }}>
                {results.targetCalories.toLocaleString("en-IN")}
              </span>
              <span className="text-[15px] font-medium" style={{ color: "var(--text-secondary)" }}>
                kcal / day
              </span>
            </div>
            <p className="mt-2 text-[14px]" style={{ color: "var(--text-secondary)" }}>{results.goalNote}</p>

            <div className="mt-6 grid grid-cols-2 gap-4 border-y py-5" style={{ borderColor: "var(--border-medium)" }}>
              <div>
                <div className="text-[12px] font-medium" style={{ color: "var(--text-secondary)" }}>BMR (at rest)</div>
                <div className="tabular mt-1 text-[18px] font-bold">{results.bmr.toLocaleString("en-IN")} kcal</div>
              </div>
              <div>
                <div className="text-[12px] font-medium" style={{ color: "var(--text-secondary)" }}>Maintenance</div>
                <div className="tabular mt-1 text-[18px] font-bold">{results.tdee.toLocaleString("en-IN")} kcal</div>
              </div>
            </div>

            <div className="mt-6">
              <div className="text-[12px] font-semibold" style={{ color: "var(--text-secondary)" }}>Suggested daily macros</div>
              <div className="mt-3 grid grid-cols-3 gap-2.5">
                {[
                  { label: "Protein", value: `${results.proteinGrams}g` },
                  { label: "Carbs", value: `${results.carbsGrams}g` },
                  { label: "Fats", value: `${results.fatGrams}g` },
                ].map((m) => (
                  <div key={m.label} className="rounded-[12px] p-2.5 sm:p-3.5" style={{ backgroundColor: "var(--surface)", boxShadow: "var(--elev-1)" }}>
                    <div className="text-[12px]" style={{ color: "var(--text-secondary)" }}>{m.label}</div>
                    <div className="tabular mt-1 text-[17px] font-bold sm:text-[20px]">{m.value}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn-primary group mt-8 w-full">
            Send target on WhatsApp
            <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </div>
      </div>
    </div>
  );
}