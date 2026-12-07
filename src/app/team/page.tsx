import Link from "next/link";
import { Mail, Users } from "lucide-react";
import { getSiteData } from "@/lib/store";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { PageBanner } from "@/components/PageBanner";

export const dynamic = "force-dynamic";

export default async function TeamPage() {
  const data = await getSiteData();
  const activePrograms = data.programs.filter((p) => p.active).sort((a, b) => a.order - b.order);
  const members = data.team.filter((m) => m.active).sort((a, b) => a.order - b.order);

  // Use centered balanced layout even when there is 1 or 2 members, expanding automatically up to 3 columns
  const gridClass =
    members.length === 1
      ? "mx-auto max-w-md"
      : members.length === 2
        ? "mx-auto grid max-w-3xl gap-8 sm:grid-cols-2"
        : "grid gap-8 sm:grid-cols-2 lg:grid-cols-3";

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader settings={data.settings} />

      <main className="flex-1">
        <PageBanner
          eyebrow="Our People"
          title="Leadership & Team"
          description="Meet the dedicated leaders, coordinators, and advocates driving SGENU's work with teenage mothers, girls, and communities across Uganda."
          breadcrumb="Our Team"
          imageUrl={data.settings.mission.imageUrl}
        />

        <section className="py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className={gridClass}>
              {members.map((member) => {
                const socials = [
                  { label: "LinkedIn", url: member.linkedin, short: "IN" },
                  { label: "X / Twitter", url: member.twitter, short: "X" },
                  { label: "Facebook", url: member.facebook, short: "FB" },
                ].filter((s) => s.url && s.url.trim().length > 0);

                return (
                  <article
                    key={member.id}
                    className="flex flex-col overflow-hidden rounded-3xl border border-purple-100 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg"
                  >
                    <div className="aspect-[4/3] w-full overflow-hidden bg-[#f8f3f7]">
                      {member.photoUrl ? (
                        <img
                          src={member.photoUrl}
                          alt={member.name}
                          className="h-full w-full object-cover object-top"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center bg-[#6B195A] text-3xl font-extrabold text-white">
                          {member.name
                            .split(" ")
                            .slice(0, 2)
                            .map((w) => w[0])
                            .join("")}
                        </div>
                      )}
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-6">
                      <div>
                        <span className="inline-block rounded-full bg-[#f8f0f6] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#6B195A]">
                          {member.department}
                        </span>
                        <h2 className="font-display mt-3 text-xl font-extrabold text-[#270C21]">
                          {member.name}
                        </h2>
                        <p className="text-sm font-semibold text-[#D81B8E]">{member.role}</p>
                        <p className="mt-3 text-sm leading-relaxed text-[#5f5261]">
                          {member.bio}
                        </p>
                      </div>

                      <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-purple-100 pt-4">
                        {member.email && (
                          <a
                            href={`mailto:${member.email}`}
                            className="inline-flex items-center gap-1.5 rounded-lg bg-[#f8f0f6] px-3 py-1.5 text-xs font-bold text-[#6B195A] hover:bg-[#6B195A] hover:text-white"
                          >
                            <Mail className="h-3.5 w-3.5" />
                            <span>Email</span>
                          </a>
                        )}
                        {socials.map((s) => (
                          <a
                            key={s.label}
                            href={s.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${member.name} on ${s.label}`}
                            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-purple-200 text-xs font-bold text-[#270C21] transition hover:border-[#6B195A] hover:bg-[#6B195A] hover:text-white"
                          >
                            {s.short}
                          </a>
                        ))}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Volunteer / Staff Join CTA */}
            <div className="mt-16 rounded-3xl bg-[#f8f3f7] p-8 text-center sm:p-10">
              <Users className="mx-auto h-9 w-9 text-[#6B195A]" />
              <h3 className="font-display mt-3 text-2xl font-extrabold text-[#270C21]">
                Want to Volunteer or Partner With Our Team?
              </h3>
              <p className="mx-auto mt-2 max-w-xl text-sm text-[#5f5261]">
                We welcome educators, health professionals, mentors, and community mobilizers who
                share our commitment to girls&apos; empowerment in Uganda.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <Link
                  href="/contact"
                  className="rounded-xl bg-[#6B195A] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#531246]"
                >
                  Apply to Volunteer
                </Link>
                <Link
                  href="/admin"
                  className="rounded-xl border border-purple-200 bg-white px-5 py-3 text-sm font-bold text-[#6B195A] transition hover:border-[#6B195A]"
                >
                  Staff: Manage Team in Admin
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter settings={data.settings} programs={activePrograms} />
    </div>
  );
}
