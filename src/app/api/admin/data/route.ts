import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { isAdminAuthenticated } from "@/lib/auth";
import { getSiteData, updateSiteData } from "@/lib/store";
import { SiteData } from "@/lib/types";

export const dynamic = "force-dynamic";

const PUBLIC_PATHS = ["/", "/about", "/programs", "/team", "/events", "/gallery", "/contact", "/donate"];

function revalidateAllPublicPages() {
  for (const p of PUBLIC_PATHS) {
    revalidatePath(p);
  }
}

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const data = await getSiteData();
  return NextResponse.json(data);
}

export async function PUT(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const patch = (await request.json()) as Partial<SiteData>;
    const updated = await updateSiteData((current) => ({
      settings: patch.settings ?? current.settings,
      team: patch.team ?? current.team,
      programs: patch.programs ?? current.programs,
      events: patch.events ?? current.events,
      gallery: patch.gallery ?? current.gallery,
      impactStats: patch.impactStats ?? current.impactStats,
      testimonials: patch.testimonials ?? current.testimonials,
      submissions: patch.submissions ?? current.submissions,
      donations: patch.donations ?? current.donations,
      subscribers: patch.subscribers ?? current.subscribers,
    }));

    revalidateAllPublicPages();
    return NextResponse.json(updated);
  } catch {
    return NextResponse.json({ error: "Failed to save changes." }, { status: 400 });
  }
}
