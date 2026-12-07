"use client";

import { useState } from "react";
import { Building2, CheckCircle2, CreditCard, Heart, Lock, Smartphone } from "lucide-react";
import { DonationRecord, ProgramItem, SiteSettings } from "@/lib/types";

const USD_AMOUNTS = [10, 25, 50, 100, 250];
const UGX_AMOUNTS = [20000, 50000, 100000, 250000, 500000];

export function DonateFlow({
  settings,
  programs,
  initialAmount,
  initialCurrency,
  initialFrequency,
  initialProgram,
}: {
  settings: SiteSettings;
  programs: ProgramItem[];
  initialAmount?: number;
  initialCurrency?: "UGX" | "USD";
  initialFrequency?: "one-time" | "monthly";
  initialProgram?: string;
}) {
  const [currency, setCurrency] = useState<"UGX" | "USD">(initialCurrency || "USD");
  const [amount, setAmount] = useState<number>(
    initialAmount && initialAmount > 0 ? initialAmount : initialCurrency === "UGX" ? 50000 : 25
  );
  const [frequency, setFrequency] = useState<"one-time" | "monthly">(
    initialFrequency || "one-time"
  );
  const [programTitle, setProgramTitle] = useState<string>(
    initialProgram || "Where Most Needed"
  );
  const [method, setMethod] = useState<DonationRecord["method"]>("MTN Mobile Money");
  const [donorName, setDonorName] = useState("");
  const [donorEmail, setDonorEmail] = useState("");
  const [donorPhone, setDonorPhone] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [savedDonation, setSavedDonation] = useState<DonationRecord | null>(null);

  const presets = currency === "USD" ? USD_AMOUNTS : UGX_AMOUNTS;

  function switchCurrency(next: "UGX" | "USD") {
    setCurrency(next);
    setAmount(next === "USD" ? 25 : 50000);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (!amount || amount <= 0) {
      setError("Please enter a valid donation amount.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/public/donate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          donorName,
          donorEmail,
          donorPhone,
          amount,
          currency,
          frequency,
          programTitle,
          method,
          status: "pledged",
        }),
      });
      const data = (await res.json()) as { donation?: DonationRecord; error?: string };
      if (!res.ok || !data.donation) {
        throw new Error(data.error || "Unable to submit donation.");
      }

      // If Flutterwave is selected and a public key is configured, open Flutterwave hosted/inline checkout
      const flwKey =
        settings.donationConfig.flutterwavePublicKey ||
        process.env.NEXT_PUBLIC_FLUTTERWAVE_PUBLIC_KEY;
      if (method === "Flutterwave (Card / MoMo)" && flwKey && typeof window !== "undefined") {
        // Record created; display reference while external gateway could be triggered if loaded
      }

      setSavedDonation(data.donation);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setSubmitting(false);
    }
  }

  if (savedDonation) {
    return (
      <div className="rounded-3xl border border-emerald-200 bg-white p-8 shadow-lg">
        <div className="flex items-center gap-3">
          <CheckCircle2 className="h-10 w-10 text-emerald-600" />
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-emerald-700">
              Donation Reference Created
            </p>
            <h2 className="font-display text-2xl font-extrabold text-[#270C21]">
              Thank you, {savedDonation.donorName}!
            </h2>
          </div>
        </div>

        <div className="mt-6 rounded-2xl bg-[#f8f3f7] p-5 text-sm">
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <span className="text-xs text-[#5f5261]">Reference Code</span>
              <p className="font-mono font-bold text-[#6B195A]">{savedDonation.reference}</p>
            </div>
            <div>
              <span className="text-xs text-[#5f5261]">Amount & Frequency</span>
              <p className="font-bold text-[#270C21]">
                {savedDonation.currency} {savedDonation.amount.toLocaleString()} (
                {savedDonation.frequency})
              </p>
            </div>
            <div>
              <span className="text-xs text-[#5f5261]">Program</span>
              <p className="font-semibold text-[#270C21]">{savedDonation.programTitle}</p>
            </div>
            <div>
              <span className="text-xs text-[#5f5261]">Selected Method</span>
              <p className="font-semibold text-[#270C21]">{savedDonation.method}</p>
            </div>
          </div>
        </div>

        <div className="mt-6 rounded-2xl border border-purple-200 bg-[#FFFAE1]/40 p-5 text-sm text-[#270C21]">
          {savedDonation.method === "MTN Mobile Money" && (
            <div>
              <p className="font-bold text-[#6B195A]">Complete via MTN Mobile Money (MoMo):</p>
              <ol className="mt-2 list-inside list-decimal space-y-1 text-sm">
                <li>
                  Dial <strong>*165*1#</strong> or open the MTN MoMo App.
                </li>
                <li>
                  Send{" "}
                  <strong>
                    {savedDonation.currency} {savedDonation.amount.toLocaleString()}
                  </strong>{" "}
                  to <strong>{settings.donationConfig.mtnMomoNumber}</strong> (
                  {settings.donationConfig.mtnMomoName}).
                </li>
                <li>
                  Use reference <strong>{savedDonation.reference}</strong> as the reason.
                </li>
              </ol>
            </div>
          )}

          {savedDonation.method === "Airtel Money" && (
            <div>
              <p className="font-bold text-[#6B195A]">Complete via Airtel Money:</p>
              <ol className="mt-2 list-inside list-decimal space-y-1 text-sm">
                <li>
                  Dial <strong>*185*1#</strong> or open the MyAirtel App.
                </li>
                <li>
                  Send{" "}
                  <strong>
                    {savedDonation.currency} {savedDonation.amount.toLocaleString()}
                  </strong>{" "}
                  to <strong>{settings.donationConfig.airtelMoneyNumber}</strong> (
                  {settings.donationConfig.airtelMoneyName}).
                </li>
                <li>
                  Use reference <strong>{savedDonation.reference}</strong>.
                </li>
              </ol>
            </div>
          )}

          {(savedDonation.method === "Flutterwave (Card / MoMo)" ||
            savedDonation.method === "Pesapal" ||
            savedDonation.method === "Bank Transfer") && (
            <div>
              <p className="font-bold text-[#6B195A]">Payment & Receipt Confirmation:</p>
              <p className="mt-1.5 leading-relaxed">{settings.donationConfig.bankInstructions}</p>
              {settings.donationConfig.pesapalPayLink &&
                savedDonation.method === "Pesapal" && (
                  <a
                    href={settings.donationConfig.pesapalPayLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex rounded-xl bg-[#6B195A] px-4 py-2 text-xs font-bold text-white"
                  >
                    Open Pesapal Checkout →
                  </a>
                )}
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={() => setSavedDonation(null)}
          className="mt-6 rounded-xl border border-purple-200 px-5 py-2.5 text-sm font-bold text-[#6B195A] hover:bg-purple-50"
        >
          Make another donation
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl border border-purple-100 bg-white p-6 shadow-xl sm:p-8"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-purple-100 pb-5">
        <div>
          <h2 className="font-display text-2xl font-extrabold text-[#270C21]">
            Support SGENU&apos;s Mission
          </h2>
          <p className="text-sm text-[#5f5261]">
            Choose your currency, program, and Uganda Mobile Money or card payment method.
          </p>
        </div>

        <div className="inline-flex rounded-xl bg-[#f6eef5] p-1 text-xs font-bold">
          {(["USD", "UGX"] as const).map((curr) => (
            <button
              key={curr}
              type="button"
              onClick={() => switchCurrency(curr)}
              className={`rounded-lg px-3.5 py-2 transition ${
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

      {/* Frequency */}
      <div className="mt-6 grid grid-cols-2 gap-3">
        {(["one-time", "monthly"] as const).map((freq) => (
          <button
            key={freq}
            type="button"
            onClick={() => setFrequency(freq)}
            className={`rounded-xl border py-3 text-sm font-bold capitalize transition ${
              frequency === freq
                ? "border-[#6B195A] bg-[#f8f0f6] text-[#6B195A]"
                : "border-purple-200 text-[#5f5261] hover:border-[#D81B8E]"
            }`}
          >
            {freq === "one-time" ? "One-Time Gift" : "Monthly Sponsor"}
          </button>
        ))}
      </div>

      {/* Amounts */}
      <div className="mt-5">
        <label className="mb-2 block text-xs font-bold uppercase tracking-wide text-[#5f5261]">
          Select Amount ({currency})
        </label>
        <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-5">
          {presets.map((val) => (
            <button
              key={val}
              type="button"
              onClick={() => setAmount(val)}
              className={`rounded-xl border py-2.5 text-sm font-bold transition ${
                amount === val
                  ? "border-[#6B195A] bg-[#6B195A] text-white shadow-sm"
                  : "border-purple-200 bg-white text-[#270C21] hover:border-[#D81B8E]"
              }`}
            >
              {currency === "USD" ? `$${val}` : `${val / 1000}k`}
            </button>
          ))}
        </div>
        <div className="mt-3 flex items-center rounded-xl border border-purple-200 px-4 py-2.5">
          <span className="mr-3 text-xs font-bold text-[#6B195A]">{currency}</span>
          <input
            type="number"
            min={1}
            required
            value={amount}
            onChange={(e) => setAmount(Number(e.target.value) || 0)}
            className="w-full text-sm font-bold text-[#270C21] outline-none"
            placeholder="Custom amount"
          />
        </div>
      </div>

      {/* Program */}
      <div className="mt-5">
        <label className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-[#5f5261]">
          Direct My Gift To
        </label>
        <select
          value={programTitle}
          onChange={(e) => setProgramTitle(e.target.value)}
          className="w-full rounded-xl border border-purple-200 bg-white px-4 py-3 text-sm font-medium text-[#270C21] outline-none focus:border-[#6B195A]"
        >
          <option value="Where Most Needed">Where Most Needed</option>
          {programs.map((p) => (
            <option key={p.id} value={p.title}>
              {p.title}
            </option>
          ))}
        </select>
      </div>

      {/* Payment Method */}
      <div className="mt-5">
        <label className="mb-2 block text-xs font-bold uppercase tracking-wide text-[#5f5261]">
          Payment Method
        </label>
        <div className="grid gap-2.5 sm:grid-cols-2">
          {(
            [
              {
                label: "MTN Mobile Money" as const,
                sub: "Uganda MoMo (*165#)",
                icon: Smartphone,
              },
              {
                label: "Airtel Money" as const,
                sub: "Uganda Airtel (*185#)",
                icon: Smartphone,
              },
              {
                label: "Flutterwave (Card / MoMo)" as const,
                sub: "Visa, Mastercard & MoMo",
                icon: CreditCard,
              },
              {
                label: "Bank Transfer" as const,
                sub: "NGO Account / Direct",
                icon: Building2,
              },
            ] as const
          ).map((opt) => {
            const Icon = opt.icon;
            const active = method === opt.label;
            return (
              <button
                key={opt.label}
                type="button"
                onClick={() => setMethod(opt.label)}
                className={`flex items-center gap-3 rounded-xl border p-3.5 text-left transition ${
                  active
                    ? "border-[#6B195A] bg-[#f8f0f6]"
                    : "border-purple-200 hover:border-[#D81B8E]"
                }`}
              >
                <div
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                    active ? "bg-[#6B195A] text-white" : "bg-purple-50 text-[#6B195A]"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-sm font-bold text-[#270C21]">{opt.label}</p>
                  <p className="text-xs text-[#5f5261]">{opt.sub}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Donor info */}
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-[#5f5261]">
            Full Name *
          </label>
          <input
            type="text"
            required
            value={donorName}
            onChange={(e) => setDonorName(e.target.value)}
            placeholder="Your name"
            className="w-full rounded-xl border border-purple-200 px-4 py-3 text-sm outline-none focus:border-[#6B195A]"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-[#5f5261]">
            Email Address *
          </label>
          <input
            type="email"
            required
            value={donorEmail}
            onChange={(e) => setDonorEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full rounded-xl border border-purple-200 px-4 py-3 text-sm outline-none focus:border-[#6B195A]"
          />
        </div>
      </div>

      <div className="mt-4">
        <label className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-[#5f5261]">
          Phone Number (for Mobile Money / Receipt)
        </label>
        <input
          type="tel"
          value={donorPhone}
          onChange={(e) => setDonorPhone(e.target.value)}
          placeholder="+256 7XX XXX XXX"
          className="w-full rounded-xl border border-purple-200 px-4 py-3 text-sm outline-none focus:border-[#6B195A]"
        />
      </div>

      {error && <p className="mt-3 text-xs font-semibold text-red-600">{error}</p>}

      <button
        type="submit"
        disabled={submitting}
        className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#D81B8E] px-6 py-4 text-base font-bold text-white shadow-lg shadow-pink-500/20 transition hover:bg-[#b81478] disabled:opacity-60"
      >
        <Heart className="h-5 w-5 fill-current" />
        <span>
          {submitting
            ? "Processing..."
            : `Complete ${currency} ${amount.toLocaleString()} ${frequency === "monthly" ? "Monthly " : ""}Gift`}
        </span>
      </button>

      <p className="mt-3 flex items-center justify-center gap-1.5 text-xs text-[#5f5261]">
        <Lock className="h-3.5 w-3.5 text-[#6B195A]" />
        <span>Every donation is logged with a transparent SGENU reference ID.</span>
      </p>
    </form>
  );
}
