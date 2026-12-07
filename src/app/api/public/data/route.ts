import { NextResponse } from "next/server";
import { getSiteData } from "@/lib/store";

export const dynamic = "force-dynamic";

export async function GET() {
  const data = await getSiteData();
  return NextResponse.json({
    settings: data.settings,
    team: data.team.filter((m) => m.active).sort((a, b) => a.order - b.order),
    programs: data.programs.filter((p) => p.active).sort((a, b) => a.order - b.order),
    events: data.events,
    gallery: data.gallery,
    impactStats: data.impactStats,
    testimonials: data.testimonials,
  });
}
