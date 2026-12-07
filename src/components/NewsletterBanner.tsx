"use client";

import { useState } from "react";
import { CheckCircle2 } from "lucide-react";

export function NewsletterBanner({ imageUrl }: { imageUrl: string }) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim()) return;
    setStatus("sending");
    try {
      const res = await fetch("/api/public/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      if (!res.ok) throw new Error("Failed");
      setStatus("sent");
      setEmail("");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section className="border-t border-purple-100 bg-[#f8f3f7]">
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-12 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-0">
        <div className="lg:col-span-6 lg:py-14">
          <h2 className="font-display text-3xl font-extrabold text-[#270C21] sm:text-4xl">
            Stay informed, <span className="text-[#6B195A]">stay engaged</span>
          </h2>
          <p className="mt-3 max-w-lg text-sm leading-relaxed text-[#5f5261] sm:text-base">
            Receive updates on upcoming school outreach drives, community impact reports, and ways
            you can stand with girls across Uganda.
          </p>

          {status === "sent" ? (
            <div className="mt-6 inline-flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-800">
              <CheckCircle2 className="h-5 w-5" />
              <span>You are subscribed! Thank you for staying connected with SGENU.</span>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-3 sm:flex-row">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                className="w-full max-w-sm rounded-xl border border-purple-200 bg-white px-4 py-3 text-sm text-[#270C21] outline-none focus:border-[#6B195A]"
              />
              <button
                type="submit"
                disabled={status === "sending"}
                className="rounded-xl bg-[#6B195A] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#531246] disabled:opacity-60"
              >
                {status === "sending" ? "Subscribing..." : "Subscribe"}
              </button>
            </form>
          )}
          <p className="mt-2.5 text-xs text-[#5f5261]">
            {status === "error"
              ? "Please enter a valid email address and try again."
              : "No spam. Updates only when we have community news to share."}
          </p>
        </div>

        <div className="relative h-64 overflow-hidden rounded-2xl lg:col-span-6 lg:h-80 lg:rounded-none">
          <img
            src={imageUrl}
            alt="SGENU community outreach"
            className="h-full w-full object-cover"
          />
          <div
            className="absolute inset-0 hidden lg:block"
            style={{
              background:
                "linear-gradient(90deg, #f8f3f7 0%, rgba(248,243,247,0.35) 28%, rgba(248,243,247,0) 60%)",
            }}
          />
        </div>
      </div>
    </section>
  );
}
