import { NextResponse } from "next/server";
import crypto from "crypto";
import { updateSiteData } from "@/lib/store";
import { DonationRecord } from "@/lib/types";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Partial<DonationRecord>;
    const donorName = body.donorName?.trim() || "";
    const donorEmail = body.donorEmail?.trim() || "";
    const donorPhone = body.donorPhone?.trim() || "";
    const amount = Number(body.amount);
    const currency = body.currency === "UGX" ? "UGX" : "USD";
    const frequency = body.frequency === "monthly" ? "monthly" : "one-time";
    const programTitle = body.programTitle?.trim() || "Where Most Needed";
    const method = body.method || "MTN Mobile Money";

    if (!donorName || !donorEmail || !Number.isFinite(amount) || amount <= 0) {
      return NextResponse.json(
        { error: "Please enter a valid name, email, and donation amount." },
        { status: 400 }
      );
    }

    const reference =
      body.reference?.trim() ||
      `SGENU-${new Date().toISOString().slice(0, 10).replace(/-/g, "")}-${crypto
        .randomUUID()
        .slice(0, 5)
        .toUpperCase()}`;

    const record: DonationRecord = {
      id: `don-${crypto.randomUUID().slice(0, 8)}`,
      donorName,
      donorEmail,
      donorPhone: donorPhone || undefined,
      amount,
      currency,
      frequency,
      programTitle,
      method,
      reference,
      status: body.status === "completed" ? "completed" : "pledged",
      createdAt: new Date().toISOString(),
    };

    const usdEquivalent = currency === "UGX" ? Math.round(amount / 3700) : amount;

    await updateSiteData((current) => ({
      ...current,
      donations: [record, ...current.donations],
      programs:
        record.status === "completed"
          ? current.programs.map((prog) =>
              prog.title.toLowerCase() === programTitle.toLowerCase()
                ? { ...prog, raisedUsd: prog.raisedUsd + usdEquivalent }
                : prog
            )
          : current.programs,
    }));

    return NextResponse.json({ ok: true, donation: record }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Invalid donation request." }, { status: 400 });
  }
}
