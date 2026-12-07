"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  HandHeart,
  Heart,
  Lock,
  Sparkles,
  Users,
} from "lucide-react";
import { ProgramItem, SiteSettings } from "@/lib/types";

const USD_PRESETS = [10, 25, 50, 100];
const UGX_PRESETS = [20000, 50000, 100000, 250000];

export function HeroSection({
  settings,
  programs,
}: {
  settings: SiteSettings;
  programs: ProgramItem[];
}) {
  const router = useRouter();
  const [currency, setCurrency] = useState<"UGX" | "USD">("USD");
  const [selectedAmount, setSelectedAmount] = useState<number>(25);

  // Overlapping action strip state
  const [activeTab, setActiveTab] = useState<"donate" | "sponsor" | "volunteer">("donate");
  const [stripProgram, setStripProgram] = useState<string>(
    programs[0]?.title || "Education & Scholarships"
  );
  const [stripAmount, setStripAmount] = useState<string>("25");
  const [stripFrequency, setStripFrequency] = useState<"one-time" | "monthly">("one-time");

  // Quick volunteer / sponsor inline submit
  const [quickName, setQuickName] = useState("");
  const [quickEmail, setQuickEmail] = useState("");
  const [quickRole, setQuickRole] = useState("Community Outreach & Mentorship");
  const [quickStatus, setQuickStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const presets = currency === "USD" ? USD_PRESETS : UGX_PRESETS;

  function handleCurrencySwitch(next: "UGX" | "USD") {
    setCurrency(next);
    setSelectedAmount(next === "USD" ? 25 : 50000);
  }

  function formatPreset(val: number) {
    if (currency === "USD") return `$${val}`;
    return `${val / 1000}k`;
  }

  function handleQuickDonate() {
    router.push(`/donate?amount=${selectedAmount}&currency=${currency}`);
  }

  function handleStripDonate() {
    const query = new URLSearchParams({
      amount: stripAmount,
      currency: "USD",
      frequency: stripFrequency,
      program: stripProgram,
    });
    router.push(`/donate?${query.toString()}`);
  }

  async function handleQuickInquiry(e: React.FormEvent) {
    e.preventDefault();
    if (!quickName.trim() || !quickEmail.trim()) return;
    setQuickStatus("sending");
    try {
      const res = await fetch("/api/public/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: activeTab === "sponsor" ? "sponsor" : "volunteer",
          name: quickName,
          email: quickEmail,
          subject:
            activeTab === "sponsor"
              ? `Girl Sponsorship Interest: ${stripProgram}`
              : `Volunteer Application: ${quickRole}`,
          message:
            activeTab === "sponsor"
              ? `Submitted from homepage Sponsor tab. Interested in supporting: ${stripProgram}.`
              : `Submitted from homepage Volunteer tab. Area of interest: ${quickRole}.`,
        }),
      });
      if (!res.ok) throw new Error("Failed");
      setQuickStatus("sent");
      setQuickName("");
      setQuickEmail("");
    } catch {
      setQuickStatus("error");
    }
  }

  return (
    <section className="relative pb-20">
      {/* Full-bleed Hero */}
      <div className="relative overflow-hidden bg-[#270C21]">
        <img
          src={settings.hero.imageUrl}
          alt="Girls empowered by SGENU in Uganda"
          className="absolute inset-0 h-full w-full object-cover object-center opacity-55"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(95deg, rgba(39,12,33,0.93) 0%, rgba(58,15,49,0.82) 52%, rgba(39,12,33,0.52) 100%)",
          }}
        />

        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 pb-28 pt-14 sm:px-6 lg:grid-cols-12 lg:px-8 lg:pb-32 lg:pt-20">
          {/* Left hero copy */}
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#FFFAE1] backdrop-blur-sm">
              <Heart className="h-3.5 w-3.5 fill-[#FB0EC2] text-[#FB0EC2]" />
              {settings.hero.badge}
            </span>

            <h1 className="font-display mt-5 text-4xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-[54px]">
              {settings.hero.titleLine1}{" "}
              <span className="text-[#FF6BE0]">{settings.hero.titleHighlight}</span>
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-purple-100/90 sm:text-lg">
              {settings.hero.subtitle}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/programs"
                className="inline-flex items-center gap-2 rounded-xl bg-[#D81B8E] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-pink-900/30 transition hover:bg-[#b81478]"
              >
                <span>Explore Our Programs</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-[#270C21] shadow-sm transition hover:bg-[#FFFAE1]"
              >
                <span>Our Story & Mission</span>
                <Heart className="h-4 w-4 text-[#D81B8E]" />
              </Link>
            </div>

            <div className="mt-8 flex items-center gap-4">
              <div className="flex -space-x-2.5">
                {["SM", "UG", "ED", "YG"].map((initials, idx) => (
                  <div
                    key={initials}
                    className={`flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#270C21] text-xs font-bold text-white ${
                      idx % 2 === 0 ? "bg-[#6B195A]" : "bg-[#D81B8E]"
                    }`}
                  >
                    {initials}
                  </div>
                ))}
              </div>
              <p className="text-xs font-medium text-purple-100/90 sm:text-sm">
                {settings.hero.supporterCountText}
              </p>
            </div>
          </div>

          {/* Right floating Quick Donate card */}
          <div className="lg:col-span-5 lg:justify-self-end">
            <div className="w-full max-w-sm rounded-2xl border border-purple-100 bg-white p-6 shadow-2xl">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h2 className="font-display text-lg font-extrabold text-[#270C21]">
                    Every gift makes a difference
                  </h2>
                  <p className="mt-1 text-xs text-[#5f5261]">
                    Support our projects and transform a girl&apos;s life.
                  </p>
                </div>

                {/* Currency toggle */}
                <div className="inline-flex rounded-lg bg-[#f6eef5] p-0.5 text-xs font-bold">
                  {(["USD", "UGX"] as const).map((curr) => (
                    <button
                      key={curr}
                      type="button"
                      onClick={() => handleCurrencySwitch(curr)}
                      className={`rounded-md px-2.5 py-1 transition ${
                        currency === curr
                          ? "bg-[#6B195A] text-white shadow-sm"
                          : "text-[#6B195A] hover:bg-white/60"
                      }`}
                    >
                      {curr}
                    </button>
                  ))}
                </div>
              </div>

              {/* Preset amounts */}
              <div className="mt-5 grid grid-cols-4 gap-2">
                {presets.map((val) => {
                  const active = selectedAmount === val;
                  return (
                    <button
                      key={val}
                      type="button"
                      onClick={() => setSelectedAmount(val)}
                      className={`rounded-xl border py-2.5 text-sm font-bold transition ${
                        active
                          ? "border-[#6B195A] bg-[#6B195A] text-white shadow-sm"
                          : "border-purple-200 bg-white text-[#270C21] hover:border-[#D81B8E]"
                      }`}
                    >
                      {formatPreset(val)}
                    </button>
                  );
                })}
              </div>

              <div className="mt-3">
                <label htmlFor="quick-custom-amt" className="sr-only">
                  Custom amount
                </label>
                <div className="flex items-center rounded-xl border border-purple-200 bg-[#fdfbfd] px-3 py-2">
                  <span className="mr-2 text-xs font-bold text-[#6B195A]">{currency}</span>
                  <input
                    id="quick-custom-amt"
                    type="number"
                    min={1}
                    value={selectedAmount}
                    onChange={(e) => setSelectedAmount(Number(e.target.value) || 0)}
                    className="w-full bg-transparent text-sm font-semibold text-[#270C21] outline-none"
                    placeholder="Other amount"
                  />
                </div>
              </div>

              <button
                type="button"
                onClick={handleQuickDonate}
                className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#D81B8E] px-5 py-3 text-sm font-bold text-white shadow-md shadow-pink-500/20 transition hover:bg-[#b81478]"
              >
                <span>Donate Now</span>
                <Heart className="h-4 w-4 fill-current" />
              </button>

              <p className="mt-3 flex items-center justify-center gap-1.5 text-[11px] font-medium text-[#5f5261]">
                <Lock className="h-3 w-3 text-[#6B195A]" />
                <span>MTN MoMo, Airtel Money, Cards & Bank</span>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Overlapping 3-Tab Quick Action Bar */}
      <div className="relative z-20 mx-auto -mt-14 max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-2xl border border-purple-100 bg-white shadow-xl">
          {/* Tabs */}
          <div className="grid grid-cols-3 border-b border-purple-100 bg-[#fbf8fb]">
            <button
              type="button"
              onClick={() => {
                setActiveTab("donate");
                setQuickStatus("idle");
              }}
              className={`flex items-center justify-center gap-2 px-3 py-3.5 text-xs font-bold transition sm:text-sm ${
                activeTab === "donate"
                  ? "border-b-2 border-[#D81B8E] bg-white text-[#6B195A]"
                  : "text-[#5f5261] hover:text-[#6B195A]"
              }`}
            >
              <Heart className="h-4 w-4 text-[#D81B8E]" />
              <span>Make a Donation</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveTab("sponsor");
                setQuickStatus("idle");
              }}
              className={`flex items-center justify-center gap-2 px-3 py-3.5 text-xs font-bold transition sm:text-sm ${
                activeTab === "sponsor"
                  ? "border-b-2 border-[#D81B8E] bg-white text-[#6B195A]"
                  : "text-[#5f5261] hover:text-[#6B195A]"
              }`}
            >
              <Sparkles className="h-4 w-4 text-[#F56A01]" />
              <span>Sponsor a Girl</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveTab("volunteer");
                setQuickStatus("idle");
              }}
              className={`flex items-center justify-center gap-2 px-3 py-3.5 text-xs font-bold transition sm:text-sm ${
                activeTab === "volunteer"
                  ? "border-b-2 border-[#D81B8E] bg-white text-[#6B195A]"
                  : "text-[#5f5261] hover:text-[#6B195A]"
              }`}
            >
              <Users className="h-4 w-4 text-[#6B195A]" />
              <span>Become a Volunteer</span>
            </button>
          </div>

          {/* Tab content */}
          <div className="p-5 sm:p-6">
            {activeTab === "donate" ? (
              <div>
                <div className="grid gap-3 md:grid-cols-4">
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-[#5f5261]">
                      Choose a program
                    </label>
                    <select
                      value={stripProgram}
                      onChange={(e) => setStripProgram(e.target.value)}
                      className="w-full rounded-xl border border-purple-200 bg-white px-3 py-2.5 text-sm font-medium text-[#270C21] outline-none focus:border-[#6B195A]"
                    >
                      <option value="Where Most Needed">Where Most Needed</option>
                      {programs.map((p) => (
                        <option key={p.id} value={p.title}>
                          {p.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-semibold text-[#5f5261]">
                      Amount (USD)
                    </label>
                    <select
                      value={stripAmount}
                      onChange={(e) => setStripAmount(e.target.value)}
                      className="w-full rounded-xl border border-purple-200 bg-white px-3 py-2.5 text-sm font-medium text-[#270C21] outline-none focus:border-[#6B195A]"
                    >
                      <option value="10">$10 — School Supplies</option>
                      <option value="25">$25 — Sanitary & Hygiene Kit</option>
                      <option value="50">$50 — Skills Workshop Seat</option>
                      <option value="100">$100 — Term Scholarship</option>
                    </select>
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-semibold text-[#5f5261]">
                      Frequency
                    </label>
                    <select
                      value={stripFrequency}
                      onChange={(e) =>
                        setStripFrequency(e.target.value === "monthly" ? "monthly" : "one-time")
                      }
                      className="w-full rounded-xl border border-purple-200 bg-white px-3 py-2.5 text-sm font-medium text-[#270C21] outline-none focus:border-[#6B195A]"
                    >
                      <option value="one-time">One-Time Gift</option>
                      <option value="monthly">Monthly Support</option>
                    </select>
                  </div>

                  <div className="flex items-end">
                    <button
                      type="button"
                      onClick={handleStripDonate}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#6B195A] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#531246]"
                    >
                      <span>Continue Now</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
                <p className="mt-3 text-center text-xs text-[#5f5261]">
                  Your support directly funds books, sanitary kits, healthcare outreach, and skills
                  training in Uganda.
                </p>
              </div>
            ) : quickStatus === "sent" ? (
              <div className="flex flex-col items-center justify-center gap-2 py-3 text-center">
                <CheckCircle2 className="h-8 w-8 text-emerald-600" />
                <p className="text-sm font-bold text-[#270C21]">
                  Thank you! Our Kampala team has received your interest.
                </p>
                <p className="text-xs text-[#5f5261]">
                  We will reach out to your email shortly with next steps.
                </p>
              </div>
            ) : (
              <form onSubmit={handleQuickInquiry} className="grid gap-3 md:grid-cols-4">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#5f5261]">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={quickName}
                    onChange={(e) => setQuickName(e.target.value)}
                    placeholder="Your name"
                    className="w-full rounded-xl border border-purple-200 px-3 py-2.5 text-sm outline-none focus:border-[#6B195A]"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#5f5261]">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    value={quickEmail}
                    onChange={(e) => setQuickEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-purple-200 px-3 py-2.5 text-sm outline-none focus:border-[#6B195A]"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#5f5261]">
                    {activeTab === "sponsor" ? "Program Focus" : "Volunteer Area"}
                  </label>
                  {activeTab === "sponsor" ? (
                    <select
                      value={stripProgram}
                      onChange={(e) => setStripProgram(e.target.value)}
                      className="w-full rounded-xl border border-purple-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-[#6B195A]"
                    >
                      {programs.map((p) => (
                        <option key={p.id} value={p.title}>
                          {p.title}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <select
                      value={quickRole}
                      onChange={(e) => setQuickRole(e.target.value)}
                      className="w-full rounded-xl border border-purple-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-[#6B195A]"
                    >
                      <option>Community Outreach & Mentorship</option>
                      <option>Teaching & Tutoring</option>
                      <option>Health & Hygiene Workshops</option>
                      <option>Media, Photography & Comms</option>
                    </select>
                  )}
                </div>
                <div className="flex items-end">
                  <button
                    type="submit"
                    disabled={quickStatus === "sending"}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#D81B8E] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#b81478] disabled:opacity-60"
                  >
                    <HandHeart className="h-4 w-4" />
                    <span>
                      {quickStatus === "sending"
                        ? "Sending..."
                        : activeTab === "sponsor"
                          ? "Request Sponsorship"
                          : "Join as Volunteer"}
                    </span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
