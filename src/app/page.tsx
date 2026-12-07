import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  Globe,
  Heart,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import { getSiteData } from "@/lib/store";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { HeroSection } from "@/components/HeroSection";
import { ProgramIcon } from "@/components/ProgramIcon";
import { TestimonialsCarousel } from "@/components/TestimonialsCarousel";
import { NewsletterBanner } from "@/components/NewsletterBanner";

export const dynamic = "force-dynamic";

function StatIcon({ icon }: { icon: string }) {
  switch (icon) {
    case "Heart":
      return <Heart className="h-7 w-7 text-[#FF6BE0]" />;
    case "Globe":
      return <Globe className="h-7 w-7 text-[#FEC006]" />;
    case "Users":
      return <Users className="h-7 w-7 text-[#FFFAE1]" />;
    case "Sparkles":
    default:
      return <Sparkles className="h-7 w-7 text-[#F99454]" />;
  }
}

export default async function HomePage() {
  const data = await getSiteData();
  const activePrograms = data.programs
    .filter((p) => p.active)
    .sort((a, b) => a.order - b.order);

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader settings={data.settings} />

      <main className="flex-1">
        {/* Hero + Floating Quick Donate + Overlapping 3-Tab Action Strip */}
        <HeroSection settings={data.settings} programs={activePrograms} />

        {/* Our Areas of Action (Programs Grid matching mockup) */}
        <section className="bg-white pb-16 pt-4 sm:pb-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <span className="text-xs font-bold uppercase tracking-widest text-[#D81B8E]">
                What We Do
              </span>
              <h2 className="font-display mt-2 text-3xl font-extrabold text-[#270C21] sm:text-4xl">
                Our Areas of Action
              </h2>
              <p className="mx-auto mt-3 max-w-2xl text-sm text-[#5f5261] sm:text-base">
                We intervene across five interconnected pillars to create lasting, girl-centered
                change in Ugandan communities.
              </p>
            </div>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
              {activePrograms.slice(0, 5).map((program) => (
                <article
                  key={program.id}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-purple-100 bg-white shadow-sm transition hover:-translate-y-1 hover:border-[#D81B8E]/40 hover:shadow-lg"
                >
                  <div className="relative h-40 w-full overflow-hidden bg-purple-50">
                    <img
                      src={program.imageUrl}
                      alt={program.title}
                      className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                    />
                  </div>

                  {/* Overlapping circular icon badge */}
                  <div className="relative px-5 pb-5 pt-6">
                    <div
                      className="absolute -top-6 left-5 flex h-12 w-12 items-center justify-center rounded-full border-4 border-white text-white shadow-md"
                      style={{ backgroundColor: program.badgeColor || "#6B195A" }}
                    >
                      <ProgramIcon icon={program.icon} className="h-5 w-5" />
                    </div>

                    <h3 className="font-display mt-1 text-base font-extrabold leading-snug text-[#270C21]">
                      {program.title}
                    </h3>
                    <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-[#5f5261]">
                      {program.description}
                    </p>

                    <Link
                      href={`/programs#${program.slug}`}
                      className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#6B195A] transition group-hover:text-[#D81B8E]"
                    >
                      <span>Learn more</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Split Mission Section (matching mockup's tinted two-column section) */}
        <section className="bg-[#f8f3f7] py-16 sm:py-20">
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-3xl border border-purple-100 bg-white shadow-lg">
                <img
                  src={data.settings.mission.imageUrl}
                  alt="SGENU community empowerment team and girls"
                  className="h-[380px] w-full object-cover sm:h-[460px]"
                />
              </div>
            </div>

            <div className="lg:col-span-6">
              <span className="text-xs font-bold uppercase tracking-widest text-[#D81B8E]">
                {data.settings.mission.eyebrow}
              </span>
              <h2 className="font-display mt-2 text-3xl font-extrabold leading-tight text-[#270C21] sm:text-4xl">
                {data.settings.mission.titleLine1}{" "}
                <span className="text-[#6B195A]">{data.settings.mission.titleHighlight}</span>
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#4f4352] sm:text-base">
                {data.settings.mission.story}
              </p>

              {/* 2x2 icon grid */}
              <div className="mt-7 grid gap-5 sm:grid-cols-2">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-[#6B195A] shadow-sm ring-1 ring-purple-100">
                    <ShieldCheck className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-[#270C21]">Full Transparency</h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#5f5261]">
                      Every contribution is tracked and directed straight to grassroots outreach.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-[#D81B8E] shadow-sm ring-1 ring-purple-100">
                    <BarChart3 className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-[#270C21]">Measurable Impact</h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#5f5261]">
                      School retention, hygiene access, and skills outcomes monitored on the ground.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-[#F56A01] shadow-sm ring-1 ring-purple-100">
                    <Users className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-[#270C21]">Dedicated Team</h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#5f5261]">
                      Passionate Ugandan advocates and mentors standing beside every girl.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-[#6B195A] shadow-sm ring-1 ring-purple-100">
                    <Globe className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-[#270C21]">Local Partnerships</h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#5f5261]">
                      Collaborating with schools, health workers, and community leaders.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#6B195A] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#531246]"
                >
                  <span>Learn more about our mission</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/team"
                  className="inline-flex items-center gap-2 rounded-xl border border-purple-200 bg-white px-5 py-3 text-sm font-bold text-[#6B195A] transition hover:border-[#6B195A]"
                >
                  <span>Meet Our Team</span>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Dark Plum Impact Stats Band */}
        <section className="relative overflow-hidden bg-[#270C21] py-16 text-white">
          <img
            src="https://sgenu.org/wp-content/uploads/2023/03/IMG_20221210_122219_555-scaled.jpg"
            alt=""
            className="absolute inset-0 h-full w-full object-cover opacity-15"
          />
          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-display text-center text-3xl font-extrabold text-white sm:text-4xl">
              Our Impact in Numbers
            </h2>
            <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {data.impactStats.map((stat) => (
                <div
                  key={stat.id}
                  className="flex flex-col items-center rounded-2xl border border-white/10 bg-white/5 px-6 py-7 text-center backdrop-blur-sm"
                >
                  <StatIcon icon={stat.icon} />
                  <p className="font-display mt-3 text-4xl font-extrabold text-white">
                    {stat.value}
                  </p>
                  <p className="mt-1.5 text-sm font-medium text-purple-100/80">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Community Voices / Testimonials */}
        <TestimonialsCarousel items={data.testimonials} />

        {/* Newsletter Split Banner */}
        <NewsletterBanner imageUrl="https://sgenu.org/wp-content/uploads/2024/04/IMG-20240329-WA1104.jpg" />
      </main>

      <SiteFooter settings={data.settings} programs={activePrograms} />
    </div>
  );
}
