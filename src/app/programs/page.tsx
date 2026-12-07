import Link from "next/link";
import { Heart } from "lucide-react";
import { getSiteData } from "@/lib/store";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { PageBanner } from "@/components/PageBanner";
import { ProgramIcon } from "@/components/ProgramIcon";

export const dynamic = "force-dynamic";

export default async function ProgramsPage() {
  const data = await getSiteData();
  const activePrograms = data.programs.filter((p) => p.active).sort((a, b) => a.order - b.order);

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader settings={data.settings} />

      <main className="flex-1">
        <PageBanner
          eyebrow="What We Do"
          title="Our Empowerment Programs"
          description="Every initiative is designed with local communities to tackle barriers in education, healthcare, teenage pregnancy prevention, menstrual hygiene, and economic independence."
          breadcrumb="Programs"
          imageUrl="https://sgenu.org/wp-content/uploads/2025/08/sgenug-2-1.png"
        />

        <section className="py-16 sm:py-20">
          <div className="mx-auto max-w-7xl space-y-10 px-4 sm:px-6 lg:px-8">
            {activePrograms.map((program, idx) => {
              const pct =
                program.goalUsd > 0
                  ? Math.min(100, Math.round((program.raisedUsd / program.goalUsd) * 100))
                  : 0;
              return (
                <article
                  key={program.id}
                  id={program.slug}
                  className="grid items-center gap-8 overflow-hidden rounded-3xl border border-purple-100 bg-white p-6 shadow-sm lg:grid-cols-12 lg:p-8"
                >
                  <div className={`lg:col-span-5 ${idx % 2 === 1 ? "lg:order-2" : ""}`}>
                    <div className="aspect-[4/3] overflow-hidden rounded-2xl bg-purple-50">
                      <img
                        src={program.imageUrl}
                        alt={program.title}
                        className="h-full w-full object-cover"
                      />
                    </div>
                  </div>

                  <div className={`lg:col-span-7 ${idx % 2 === 1 ? "lg:order-1" : ""}`}>
                    <div className="inline-flex items-center gap-2 rounded-full bg-[#f8f0f6] px-3.5 py-1.5 text-xs font-bold text-[#6B195A]">
                      <ProgramIcon icon={program.icon} className="h-4 w-4" />
                      <span>{program.subtitle}</span>
                    </div>

                    <h2 className="font-display mt-3 text-2xl font-extrabold text-[#270C21] sm:text-3xl">
                      {program.title}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-[#4f4352] sm:text-base">
                      {program.fullDescription || program.description}
                    </p>

                    {/* Goal progress */}
                    <div className="mt-6 rounded-2xl bg-[#fbf8fb] p-4 ring-1 ring-purple-100">
                      <div className="flex items-center justify-between text-xs font-bold">
                        <span className="text-[#6B195A]">
                          Raised: ${program.raisedUsd.toLocaleString()}
                        </span>
                        <span className="text-[#5f5261]">
                          Goal: ${program.goalUsd.toLocaleString()} ({pct}%)
                        </span>
                      </div>
                      <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-purple-100">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-[#6B195A] to-[#D81B8E]"
                          style={{ width: `${Math.max(4, pct)}%` }}
                        />
                      </div>
                    </div>

                    <div className="mt-6 flex flex-wrap gap-3">
                      <Link
                        href={`/donate?program=${encodeURIComponent(program.title)}`}
                        className="inline-flex items-center gap-2 rounded-xl bg-[#D81B8E] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#b81478]"
                      >
                        <Heart className="h-4 w-4 fill-current" />
                        <span>Support This Program</span>
                      </Link>
                      <Link
                        href="/contact"
                        className="inline-flex items-center rounded-xl border border-purple-200 px-5 py-3 text-sm font-bold text-[#6B195A] transition hover:border-[#6B195A]"
                      >
                        Partner With Us
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      </main>

      <SiteFooter settings={data.settings} programs={activePrograms} />
    </div>
  );
}
