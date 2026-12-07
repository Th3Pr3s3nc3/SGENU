import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { getSiteData } from "@/lib/store";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { PageBanner } from "@/components/PageBanner";
import { ContactForm } from "@/components/ContactForm";

export const dynamic = "force-dynamic";

export default async function ContactPage() {
  const data = await getSiteData();
  const activePrograms = data.programs.filter((p) => p.active).sort((a, b) => a.order - b.order);
  const whatsappNumber = (data.settings.phones[0] || "+256759448337").replace(/[^\d]/g, "");

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader settings={data.settings} />

      <main className="flex-1">
        <PageBanner
          eyebrow="Get In Touch"
          title="Contact SGENU"
          description="Reach out to partner with us, volunteer in our outreach programs, sponsor a girl's education, or ask about donations."
          breadcrumb="Contact Us"
          imageUrl="https://sgenu.org/wp-content/uploads/2023/03/IMG_20221210_122219_555-scaled.jpg"
        />

        <section className="py-16 sm:py-20">
          <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
            {/* Contact info column */}
            <div className="space-y-6 lg:col-span-5">
              <div className="rounded-3xl border border-purple-100 bg-[#f8f3f7] p-7">
                <h2 className="font-display text-2xl font-extrabold text-[#270C21]">
                  Kampala Office
                </h2>
                <p className="mt-2 text-sm text-[#5f5261]">
                  {data.settings.orgName} ({data.settings.shortName})
                </p>

                <ul className="mt-6 space-y-4 text-sm text-[#270C21]">
                  <li className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#6B195A]" />
                    <div>
                      <p className="font-bold">Address</p>
                      <p className="text-[#5f5261]">{data.settings.address}</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#D81B8E]" />
                    <div>
                      <p className="font-bold">Phone Lines</p>
                      {data.settings.phones.map((phone) => (
                        <a
                          key={phone}
                          href={`tel:${phone.replace(/[^+\d]/g, "")}`}
                          className="block text-[#5f5261] hover:text-[#6B195A]"
                        >
                          {phone}
                        </a>
                      ))}
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#6B195A]" />
                    <div>
                      <p className="font-bold">Emails</p>
                      {data.settings.emails.map((email) => (
                        <a
                          key={email}
                          href={`mailto:${email}`}
                          className="block break-all text-[#5f5261] hover:text-[#6B195A]"
                        >
                          {email}
                        </a>
                      ))}
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#D81B8E]" />
                    <div>
                      <p className="font-bold">Office Hours</p>
                      <p className="text-[#5f5261]">{data.settings.officeHours}</p>
                    </div>
                  </li>
                </ul>

                <a
                  href={`https://wa.me/${whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-emerald-700"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Form column */}
            <div className="lg:col-span-7">
              <div className="rounded-3xl border border-purple-100 bg-white p-6 shadow-sm sm:p-8">
                <h2 className="font-display text-2xl font-extrabold text-[#270C21]">
                  Send Us a Message
                </h2>
                <p className="mt-1 mb-6 text-sm text-[#5f5261]">
                  Messages go directly into SGENU&apos;s staff inbox.
                </p>
                <ContactForm />
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter settings={data.settings} programs={activePrograms} />
    </div>
  );
}
