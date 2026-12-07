import { NextResponse } from "next/server";
import crypto from "crypto";
import { updateSiteData } from "@/lib/store";
import { ContactSubmission } from "@/lib/types";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Partial<ContactSubmission>;
    const name = body.name?.trim() || "";
    const email = body.email?.trim() || "";
    const message = body.message?.trim() || "";
    const subject = body.subject?.trim() || "General Inquiry";
    const phone = body.phone?.trim() || "";
    const type =
      body.type === "volunteer" || body.type === "sponsor" ? body.type : "contact";

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Name, email, and message are required." },
        { status: 400 }
      );
    }

    const entry: ContactSubmission = {
      id: `sub-${crypto.randomUUID().slice(0, 8)}`,
      type,
      name,
      email,
      phone: phone || undefined,
      subject,
      message,
      createdAt: new Date().toISOString(),
    };

    await updateSiteData((current) => ({
      ...current,
      submissions: [entry, ...current.submissions],
    }));

    return NextResponse.json({ ok: true, id: entry.id }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }
}
