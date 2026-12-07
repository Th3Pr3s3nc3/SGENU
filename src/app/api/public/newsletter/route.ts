import { NextResponse } from "next/server";
import crypto from "crypto";
import { updateSiteData } from "@/lib/store";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { email?: string };
    const email = body.email?.trim().toLowerCase() || "";
    if (!email || !email.includes("@")) {
      return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
    }

    await updateSiteData((current) => {
      if (current.subscribers.some((s) => s.email.toLowerCase() === email)) {
        return current;
      }
      return {
        ...current,
        subscribers: [
          {
            id: `subsc-${crypto.randomUUID().slice(0, 8)}`,
            email,
            createdAt: new Date().toISOString(),
          },
          ...current.subscribers,
        ],
      };
    });

    return NextResponse.json({ ok: true }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Unable to subscribe right now." }, { status: 400 });
  }
}
