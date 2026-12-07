import Link from "next/link";
import { Calendar, MapPin } from "lucide-react";
import { getSiteData } from "@/lib/store";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { PageBanner } from "@/components/PageBanner";

export const dynamic = "force-dynamic";

export default async function EventsPage() {
  const data = await getSiteData();
  const activePrograms = data.programs.filter((p) => p.active).sort((a, b) => a.order - b.order);
  const upcoming = data.events.filter((e) => e.status === "upcoming");
  const past = data.events.filter((e) => e.status === "past");

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader settings={data.settings} />

      <main className="flex-1">
        <PageBanner
          eyebrow="Community Outreaches"
          title="Events & Field Initiatives"
          description="Explore upcoming school drives, skills workshops, and highlights from over 11 community outreach events held across Uganda."
          breadcrumb="Events"
          imageUrl="https://sgenu.org/wp-content/uploads/2025/08/SGENUG-5.png"
        />

        <section className="py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            {/* Upcoming Events */}
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#D81B8E]">
                On the Calendar
              </span>
              <h2 className="font-display mt-1 text-2xl font-extrabold text-[#270C21] sm:text-3xl">
                Upcoming Events
              </h2>

              {upcoming.length === 0 ? (
                <p className="mt-4 rounded-2xl border border-purple-100 bg-[#fbf8fb] p-6 text-sm text-[#5f5261]">
                  New outreach dates are being scheduled. Contact us to collaborate on an upcoming
                  school or community drive!
                </p>
              ) : (
                <div className="mt-6 grid gap-6 md:grid-cols-2">
                  {upcoming.map((evt) => (
                    <article
                      key={evt.id}
                      className="overflow-hidden rounded-3xl border border-purple-100 bg-white shadow-sm transition hover:shadow-md"
                    >
                      <div className="aspect-[16/9] w-full overflow-hidden bg-purple-50">
                        <img
                          src={evt.imageUrl}
                          alt={evt.title}
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <div className="p-6">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="rounded-full bg-[#fdf0f8] px-3 py-1 text-xs font-bold text-[#D81B8E]">
                            {evt.programTag}
                          </span>
                          <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">
                            Upcoming
                          </span>
                        </div>
                        <h3 className="font-display mt-3 text-xl font-extrabold text-[#270C21]">
                          {evt.title}
                        </h3>
                        <div className="mt-3 flex flex-wrap gap-4 text-xs font-semibold text-[#5f5261]">
                          <span className="inline-flex items-center gap-1.5">
                            <Calendar className="h-4 w-4 text-[#6B195A]" />
                            {evt.date}
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            <MapPin className="h-4 w-4 text-[#D81B8E]" />
                            {evt.location}
                          </span>
                        </div>
                        <p className="mt-3 text-sm leading-relaxed text-[#4f4352]">
                          {evt.summary}
                        </p>
                        <div className="mt-5 flex gap-3">
                          <Link
                            href={`/donate?program=${encodeURIComponent(evt.programTag)}`}
                            className="rounded-xl bg-[#6B195A] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#531246]"
                          >
                            Sponsor This Event
                          </Link>
                          <Link
                            href="/contact"
                            className="rounded-xl border border-purple-200 px-4 py-2.5 text-xs font-bold text-[#6B195A] hover:border-[#6B195A]"
                          >
                            Volunteer
                          </Link>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </div>

            {/* Past Highlights */}
            <div className="mt-16">
              <span className="text-xs font-bold uppercase tracking-widest text-[#6B195A]">
                Archive
              </span>
              <h2 className="font-display mt-1 text-2xl font-extrabold text-[#270C21] sm:text-3xl">
                Past Outreaches & Milestones
              </h2>
              <div className="mt-6 grid gap-6 md:grid-cols-2">
                {past.map((evt) => (
                  <article
                    key={evt.id}
                    className="flex flex-col overflow-hidden rounded-2xl border border-purple-100 bg-[#fbf8fb] sm:flex-row"
                  >
                    <div className="h-48 w-full shrink-0 sm:h-auto sm:w-44">
                      <img
                        src={evt.imageUrl}
                        alt={evt.title}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="p-5">
                      <span className="text-xs font-bold text-[#D81B8E]">{evt.programTag}</span>
                      <h3 className="font-display mt-1 text-lg font-bold text-[#270C21]">
                        {evt.title}
                      </h3>
                      <p className="mt-1 text-xs font-medium text-[#5f5261]">
                        {evt.date} • {evt.location}
                      </p>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#4f4352]">
                        {evt.summary}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter settings={data.settings} programs={activePrograms} />
    </div>
  );
}
