"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Heart, Lock, Menu, Phone, ShieldCheck, Users, X } from "lucide-react";
import { SiteSettings } from "@/lib/types";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/programs", label: "Programs" },
  { href: "/team", label: "Our Team" },
  { href: "/events", label: "Events" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader({ settings }: { settings: SiteSettings }) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full shadow-sm">
      {/* Top utility bar matching the reference design */}
      <div className="bg-[#270C21] text-white/90 text-xs">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-1">
            <span className="inline-flex items-center gap-1.5">
              <Heart className="h-3.5 w-3.5 text-[#FB0EC2]" />
              <span>{settings.tagline}</span>
            </span>
            <span className="hidden items-center gap-1.5 sm:inline-flex">
              <Users className="h-3.5 w-3.5 text-[#FEC006]" />
              <span>11+ Community Outreaches Across Uganda</span>
            </span>
            <span className="hidden items-center gap-1.5 md:inline-flex">
              <ShieldCheck className="h-3.5 w-3.5 text-[#F99454]" />
              <span>Accountable Grassroots Impact</span>
            </span>
          </div>

          <div className="flex items-center gap-4">
            {settings.phones[0] && (
              <a
                href={`tel:${settings.phones[0].replace(/[^+\d]/g, "")}`}
                className="inline-flex items-center gap-1.5 font-medium text-white hover:text-[#FFFAE1]"
              >
                <Phone className="h-3.5 w-3.5 text-[#FB0EC2]" />
                <span>Need help? {settings.phones[0]}</span>
              </a>
            )}
            <Link
              href="/admin"
              className="hidden items-center gap-1 text-white/65 transition hover:text-white sm:inline-flex"
              title="Staff Admin Portal"
            >
              <Lock className="h-3 w-3" />
              <span>Admin</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Main crisp white navbar */}
      <div className="border-b border-purple-100 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-purple-100 bg-white p-1 shadow-sm transition group-hover:border-[#6B195A]/40">
              <img
                src={settings.logoUrl}
                alt={`${settings.shortName} logo`}
                className="h-full w-full object-contain"
              />
            </div>
            <div className="leading-tight">
              <span className="font-display block text-lg font-extrabold tracking-tight text-[#6B195A]">
                {settings.shortName}
              </span>
              <span className="block text-[11px] font-medium text-[#5f5261]">
                Girl Empowerment Network UG
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
            {NAV_LINKS.map((item) => {
              const isActive =
                item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`rounded-lg px-3.5 py-2 text-sm font-semibold transition ${
                    isActive
                      ? "bg-[#f8f0f6] text-[#6B195A]"
                      : "text-[#2d2130] hover:bg-purple-50/70 hover:text-[#6B195A]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right CTA + Mobile toggle */}
          <div className="flex items-center gap-3">
            <Link
              href="/donate"
              className="inline-flex items-center gap-2 rounded-full bg-[#D81B8E] px-5 py-2.5 text-sm font-bold text-white shadow-sm shadow-pink-500/20 transition hover:bg-[#b81478]"
            >
              <span>Donate</span>
              <Heart className="h-4 w-4 fill-current" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-purple-200 bg-white text-[#270C21] transition hover:bg-purple-50 lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="border-t border-purple-100 bg-white px-4 py-4 lg:hidden">
            <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
              {NAV_LINKS.map((item) => {
                const isActive =
                  item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`rounded-lg px-3.5 py-2.5 text-sm font-semibold ${
                      isActive
                        ? "bg-[#f8f0f6] text-[#6B195A]"
                        : "text-[#2d2130] hover:bg-purple-50"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <Link
                href="/admin"
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex items-center gap-2 rounded-lg border border-purple-100 px-3.5 py-2.5 text-sm font-medium text-[#5f5261]"
              >
                <Lock className="h-4 w-4" />
                <span>Staff Admin Dashboard</span>
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
