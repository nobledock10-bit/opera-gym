"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { BrandMark } from "@/components/BrandMark";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/facilities", label: "Facilities" },
  { href: "/trainers", label: "Trainers" },
  { href: "/pricing", label: "Pricing" },
  { href: "/schedule", label: "Schedule" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className="sticky top-0 z-50 w-full transition-[border-color,box-shadow] duration-200"
        style={{
          backgroundColor: "var(--bg)",
          borderBottom: `1px solid ${scrolled ? "var(--border-subtle)" : "transparent"}`,
          boxShadow: scrolled ? "var(--elev-1)" : "none",
        }}
      >
        <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-4 sm:h-[72px] sm:px-6 lg:px-8">
          <Link
            href="/"
            className="flex shrink-0 items-center gap-2 transition-opacity duration-150 hover:opacity-80 sm:gap-2.5"
          >
            <span
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[9px] sm:h-9 sm:w-9 sm:rounded-[10px]"
              style={{ backgroundColor: "var(--brand-primary)", color: "var(--brand-on-primary)" }}
            >
              <BrandMark className="h-[18px] w-[18px] sm:h-5 sm:w-5" />
            </span>
            <span className="whitespace-nowrap text-[14px] font-extrabold tracking-[0.09em] sm:text-[16px] sm:tracking-[0.12em]">
              OPERA GYM
            </span>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
            {NAV_LINKS.map((link) => {
              const active =
                link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className="rounded-full px-3.5 py-2 text-[14px] transition-colors duration-150"
                  style={{
                    color: active ? "var(--brand-primary)" : "var(--text-secondary)",
                    fontWeight: active ? 600 : 500,
                    backgroundColor: active ? "var(--brand-primary-lightest)" : "transparent",
                  }}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
            <Link
              href="/contact#book"
              className="btn-primary group min-h-[38px] whitespace-nowrap px-3.5 py-1.5 text-[12px] sm:min-h-[40px] sm:px-5 sm:py-2 sm:text-[13px]"
            >
              Free Trial
              <ArrowUpRight className="hidden h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 sm:inline" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-colors duration-150 active:scale-[0.95] lg:hidden"
              style={{
                borderColor: "var(--border-medium)",
                color: "var(--text-primary)",
              }}
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {mobileOpen ? (
        <div className="fixed inset-0 z-[60] lg:hidden" role="dialog" aria-modal="true" aria-label="Navigation menu">
          <div className="backdrop-fade-in fixed inset-0 bg-black/50" onClick={() => setMobileOpen(false)} />
          <div
            className="modal-panel-in fixed inset-y-0 right-0 flex w-[86vw] max-w-xs flex-col rounded-l-[24px] p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))]"
            style={{ backgroundColor: "var(--surface)", boxShadow: "var(--elev-3)" }}
          >
            <div className="flex items-center justify-between border-b pb-4" style={{ borderColor: "var(--border-subtle)" }}>
              <span className="flex items-center gap-2 text-[14px] font-extrabold tracking-[0.1em]">
                <span
                  className="flex h-7 w-7 items-center justify-center rounded-[8px]"
                  style={{ backgroundColor: "var(--brand-primary)", color: "var(--brand-on-primary)" }}
                >
                  <BrandMark className="h-4 w-4" />
                </span>
                OPERA GYM
              </span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="flex h-10 w-10 items-center justify-center rounded-full border active:scale-[0.95]"
                style={{ borderColor: "var(--border-medium)" }}
                aria-label="Close menu"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <nav className="mt-4 flex flex-col gap-1 overflow-y-auto">
              {NAV_LINKS.map((link) => {
                const active =
                  link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex min-h-[48px] items-center justify-between rounded-[12px] px-4 py-3 text-[15px] transition-colors active:scale-[0.98]"
                    style={{
                      backgroundColor: active ? "var(--brand-primary-lightest)" : "transparent",
                      color: active ? "var(--text-primary)" : "var(--text-secondary)",
                      fontWeight: active ? 600 : 500,
                    }}
                  >
                    {link.label}
                    <ArrowUpRight className="h-4 w-4 opacity-60" />
                  </Link>
                );
              })}
            </nav>

            <div className="mt-auto border-t pt-4" style={{ borderColor: "var(--border-subtle)" }}>
              <p className="tabular text-[13px] font-semibold">Mon – Sat · 10:00 AM – 10:00 PM</p>
              <p className="mt-1 text-[12px]" style={{ color: "var(--text-secondary)" }}>
                Sunday Closed · Near Oberoi Mall, Malad East
              </p>
              <Link
                href="/contact#book"
                onClick={() => setMobileOpen(false)}
                className="btn-primary mt-4 w-full"
              >
                Book Free Trial
              </Link>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}