import { ShieldCheck, Smartphone } from "lucide-react";
import { getSiteData } from "@/lib/store";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { PageBanner } from "@/components/PageBanner";
import { DonateFlow } from "@/components/DonateFlow";

export const dynamic = "force-dynamic";

export default async function DonatePage({
  searchParams,
}: {
  searchParams: Promise<{
    amount?: string;
    currency?: string;
    frequency?: string;
    program?: string;
  }>;
}) {
  const params = await searchParams;
  const data = await getSiteData();
  const activePrograms = data.programs.filter((p) => p.active).sort((a, b) => a.order - b.order);

  const initialAmount = params.amount ? Number(params.amount) : undefined;
  const initialCurrency = params.currency === "UGX" ? "UGX" : "USD";
  const initialFrequency = params.frequency === "monthly" ? "monthly" : "one-time";

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader settings={data.settings} />

      <main className="flex-1 bg-[#fbf8fb]">
        <PageBanner
          eyebrow="Support Our Cause"
          title="Donate to Empower a Girl"
          description="Every contribution directly supports school scholarships, sanitary kits, primary healthcare outreach, and vocational training in Uganda."
          breadcrumb="Donate"
          imageUrl="https://sgenu.org/wp-content/uploads/2025/08/TEENAGE-PREGNANCY.png"
        />

        <section className="py-14 sm:py-16">
          <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
            <div className="lg:col-span-8">
              <DonateFlow
                settings={data.settings}
                programs={activePrograms}
                initialAmount={initialAmount}
                initialCurrency={initialCurrency}
                initialFrequency={initialFrequency}
                initialProgram={params.program}
              />
            </div>

            <aside className="space-y-6 lg:col-span-4">
              <div className="rounded-3xl border border-purple-100 bg-white p-6 shadow-sm">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#6B195A]">
                  <Smartphone className="h-4 w-4 text-[#D81B8E]" />
                  <span>Direct Uganda Mobile Money</span>
                </div>
                <div className="mt-4 space-y-4 text-sm">
                  <div className="rounded-2xl bg-[#FFFAE1]/60 p-4">
                    <p className="font-bold text-[#270C21]">MTN MoMo (*165#)</p>
                    <p className="mt-1 font-mono text-base font-extrabold text-[#6B195A]">
                      {data.settings.donationConfig.mtnMomoNumber}
                    </p>
                    <p className="text-xs text-[#5f5261]">
                      {data.settings.donationConfig.mtnMomoName}
                    </p>
                  </div>

                  <div className="rounded-2xl bg-[#fdf0f8] p-4">
                    <p className="font-bold text-[#270C21]">Airtel Money (*185#)</p>
                    <p className="mt-1 font-mono text-base font-extrabold text-[#D81B8E]">
                      {data.settings.donationConfig.airtelMoneyNumber}
                    </p>
                    <p className="text-xs text-[#5f5261]">
                      {data.settings.donationConfig.airtelMoneyName}
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-3xl border border-purple-100 bg-[#270C21] p-6 text-white">
                <ShieldCheck className="h-7 w-7 text-[#FF6BE0]" />
                <h3 className="font-display mt-3 text-lg font-extrabold">
                  What Your Gift Covers
                </h3>
                <ul className="mt-4 space-y-2.5 text-xs leading-relaxed text-purple-100/90 sm:text-sm">
                  <li>
                    <strong className="text-[#FFFAE1]">$10 (~UGX 37,000):</strong> Books, pens &
                    learning essentials for 1 girl.
                  </li>
                  <li>
                    <strong className="text-[#FFFAE1]">$25 (~UGX 92,000):</strong> Menstrual
                    hygiene kit & health workshop for a term.
                  </li>
                  <li>
                    <strong className="text-[#FFFAE1]">$50 (~UGX 185,000):</strong> Vocational
                    skilling workshop seat for a young mother.
                  </li>
                  <li>
                    <strong className="text-[#FFFAE1]">$100 (~UGX 370,000):</strong> School term
                    scholarship support & mentorship.
                  </li>
                </ul>
              </div>
            </aside>
          </div>
        </section>
      </main>

      <SiteFooter settings={data.settings} programs={activePrograms} />
    </div>
  );
}
