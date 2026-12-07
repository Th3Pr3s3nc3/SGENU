import Link from "next/link";
import { ArrowRight, Eye, Heart, ShieldCheck, Target, Users } from "lucide-react";
import { getSiteData } from "@/lib/store";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { PageBanner } from "@/components/PageBanner";

export const dynamic = "force-dynamic";

export default async function AboutPage() {
  const data = await getSiteData();
  const activePrograms = data.programs.filter((p) => p.active).sort((a, b) => a.order - b.order);

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader settings={data.settings} />

      <main className="flex-1">
        <PageBanner
          eyebrow="About SGENU"
          title="Standing With Girls & Young Mothers Since 2022"
          description="Shakirah Girl Empowerment Network UG (SGENU) is a nationwide Ugandan non-profit dedicated to empowering vulnerable teenage mothers, youth, and adolescent girls in and out of school."
          breadcrumb="About Us"
          imageUrl={data.settings.mission.imageUrl}
        />

        {/* Who We Are */}
        <section className="py-16 sm:py-20">
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
            <div className="lg:col-span-6">
              <span className="text-xs font-bold uppercase tracking-widest text-[#D81B8E]">
                Our Story
              </span>
              <h2 className="font-display mt-2 text-3xl font-extrabold text-[#270C21] sm:text-4xl">
                Grassroots action across Ugandan communities
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#4f4352] sm:text-base">
                {data.settings.mission.story}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-[#4f4352] sm:text-base">
                SGENU&apos;s overall goal is to create a supportive environment where girls and youth
                develop their full potential, build confidence, and become active, independent
                contributors to society.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/team"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#6B195A] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#531246]"
                >
                  <Users className="h-4 w-4" />
                  <span>Meet Our Team</span>
                </Link>
                <Link
                  href="/programs"
                  className="inline-flex items-center gap-2 rounded-xl border border-purple-200 px-6 py-3 text-sm font-bold text-[#6B195A] transition hover:border-[#6B195A]"
                >
                  <span>Explore Programs</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-3xl border border-purple-100 shadow-lg">
                <img
                  src={data.settings.mission.imageUrl}
                  alt="SGENU community empowerment event"
                  className="h-[360px] w-full object-cover sm:h-[430px]"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Vision & Mission Cards */}
        <section className="bg-[#f8f3f7] py-16">
          <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:px-6 md:grid-cols-2 lg:px-8">
            <div className="rounded-3xl border border-purple-100 bg-white p-8 shadow-sm">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#f8f0f6] text-[#6B195A]">
                <Eye className="h-6 w-6" />
              </div>
              <h3 className="font-display mt-5 text-2xl font-extrabold text-[#270C21]">
                Our Vision
              </h3>
              <p className="mt-3 text-base leading-relaxed text-[#4f4352]">
                {data.settings.mission.vision}
              </p>
            </div>

            <div className="rounded-3xl border border-purple-100 bg-white p-8 shadow-sm">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#fdf0f8] text-[#D81B8E]">
                <Target className="h-6 w-6" />
              </div>
              <h3 className="font-display mt-5 text-2xl font-extrabold text-[#270C21]">
                Our Mission
              </h3>
              <p className="mt-3 text-base leading-relaxed text-[#4f4352]">
                {data.settings.mission.mission}
              </p>
            </div>
          </div>
        </section>

        {/* CTA Banner */}
        <section className="bg-[#270C21] py-14 text-white">
          <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-6 px-4 text-center sm:px-6 md:flex-row md:text-left lg:px-8">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#FF6BE0]">
                <ShieldCheck className="h-4 w-4" />
                <span>Every Contribution Matters</span>
              </div>
              <h2 className="font-display mt-2 text-2xl font-extrabold sm:text-3xl">
                Ready to help a girl stay in school and thrive?
              </h2>
            </div>
            <Link
              href="/donate"
              className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#D81B8E] px-7 py-3.5 text-sm font-bold text-white shadow-lg transition hover:bg-[#b81478]"
            >
              <Heart className="h-4 w-4 fill-current" />
              <span>Donate Today</span>
            </Link>
          </div>
        </section>
      </main>

      <SiteFooter settings={data.settings} programs={activePrograms} />
    </div>
  );
}
