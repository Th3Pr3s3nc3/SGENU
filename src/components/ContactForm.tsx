"use client";

import { useState } from "react";
import { CheckCircle2, Send } from "lucide-react";

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState("Partnership / General Inquiry");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("/api/public/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "contact",
          name,
          email,
          phone,
          subject,
          message,
        }),
      });
      if (!res.ok) throw new Error("Failed");
      setStatus("sent");
      setName("");
      setEmail("");
      setPhone("");
      setMessage("");
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-8 text-center">
        <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-600" />
        <h3 className="font-display mt-3 text-xl font-bold text-[#270C21]">
          Message Received!
        </h3>
        <p className="mt-2 text-sm text-[#5f5261]">
          Thank you for reaching out to SGENU. Our Kampala team will respond via email or phone
          soon.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-5 rounded-xl bg-[#6B195A] px-5 py-2.5 text-sm font-bold text-white"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-[#5f5261]">
            Full Name *
          </label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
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
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full rounded-xl border border-purple-200 px-4 py-3 text-sm outline-none focus:border-[#6B195A]"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-[#5f5261]">
            Phone / WhatsApp
          </label>
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+256 7XX XXX XXX"
            className="w-full rounded-xl border border-purple-200 px-4 py-3 text-sm outline-none focus:border-[#6B195A]"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-[#5f5261]">
            Topic
          </label>
          <select
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className="w-full rounded-xl border border-purple-200 bg-white px-4 py-3 text-sm outline-none focus:border-[#6B195A]"
          >
            <option>Partnership / General Inquiry</option>
            <option>Volunteering & Mentorship</option>
            <option>Sponsoring a Girl or School Kits</option>
            <option>Donations & Receipts</option>
            <option>Media & Events</option>
          </select>
        </div>
      </div>

      <div>
        <label className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-[#5f5261]">
          Message *
        </label>
        <textarea
          required
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="How can we collaborate or support your community?"
          className="w-full rounded-xl border border-purple-200 px-4 py-3 text-sm outline-none focus:border-[#6B195A]"
        />
      </div>

      {status === "error" && (
        <p className="text-xs font-semibold text-red-600">
          Something went wrong. Please check your details and try again.
        </p>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="inline-flex items-center gap-2 rounded-xl bg-[#D81B8E] px-6 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#b81478] disabled:opacity-60"
      >
        <Send className="h-4 w-4" />
        <span>{status === "sending" ? "Sending Message..." : "Send Message"}</span>
      </button>
    </form>
  );
}
