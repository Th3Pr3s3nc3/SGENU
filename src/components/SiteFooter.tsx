import Link from "next/link";
import { Heart, Mail, MapPin, Phone, Clock } from "lucide-react";
import { ProgramItem, SiteSettings } from "@/lib/types";

export function SiteFooter({
  settings,
  programs,
}: {
  settings: SiteSettings;
  programs: ProgramItem[];
}) {
  const socialLinks = [
    { label: "Facebook", url: settings.socials.facebook, short: "FB" },
    { label: "X / Twitter", url: settings.socials.twitter, short: "X" },
    { label: "LinkedIn", url: settings.socials.linkedin, short: "IN" },
    { label: "Instagram", url: settings.socials.instagram, short: "IG" },
    { label: "TikTok", url: settings.socials.tiktok, short: "TT" },
    { label: "YouTube", url: settings.socials.youtube, short: "YT" },
  ].filter((s) => s.url && s.url.trim().length > 0);

  return (
    <footer className="bg-[#270C21] text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand column */}
          <div className="lg:col-span-3">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white p-1.5 shadow-sm">
                <img
                  src={settings.logoUrl}
                  alt={settings.shortName}
                  className="h-full w-full object-contain"
                />
              </div>
              <div>
                <p className="font-display text-lg font-extrabold text-white">
                  {settings.shortName}
                </p>
                <p className="text-xs text-purple-200/80">Est. 2022 • Kampala, Uganda</p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-purple-100/80">
              {settings.orgName} is a grassroots Ugandan non-profit dedicated to empowering
              vulnerable teenage mothers, adolescent girls, and youth through education,
              healthcare, and skills.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 text-xs font-bold text-white transition hover:bg-[#D81B8E]"
                >
                  {social.short}
                </a>
              ))}
            </div>
          </div>

          {/* Useful links */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[#FFFAE1]">
              Useful Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-purple-100/80">
              <li>
                <Link href="/" className="transition hover:text-white">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="transition hover:text-white">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/team" className="transition hover:text-white">
                  Our Team
                </Link>
              </li>
              <li>
                <Link href="/events" className="transition hover:text-white">
                  Events & Outreaches
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="transition hover:text-white">
                  Photo Gallery
                </Link>
              </li>
              <li>
                <Link href="/contact" className="transition hover:text-white">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Programs */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[#FFFAE1]">
              Our Programs
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-purple-100/80">
              {programs.slice(0, 5).map((program) => (
                <li key={program.id}>
                  <Link
                    href={`/programs#${program.slug}`}
                    className="transition hover:text-white"
                  >
                    {program.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[#FFFAE1]">
              Contact Info
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-purple-100/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#FB0EC2]" />
                <span>{settings.address}</span>
              </li>
              {settings.phones.map((phone) => (
                <li key={phone} className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 shrink-0 text-[#FB0EC2]" />
                  <a
                    href={`tel:${phone.replace(/[^+\d]/g, "")}`}
                    className="transition hover:text-white"
                  >
                    {phone}
                  </a>
                </li>
              ))}
              {settings.emails.map((email) => (
                <li key={email} className="flex items-start gap-2.5">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#FB0EC2]" />
                  <a
                    href={`mailto:${email}`}
                    className="break-all transition hover:text-white"
                  >
                    {email}
                  </a>
                </li>
              ))}
              <li className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 shrink-0 text-[#FB0EC2]" />
                <span>{settings.officeHours}</span>
              </li>
            </ul>
          </div>

          {/* Support CTA */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[#FFFAE1]">
              Support Us
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-purple-100/80">
              Your contribution provides sanitary kits, school supplies, and skills training for
              girls across Uganda.
            </p>
            <Link
              href="/donate"
              className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#D81B8E] px-4 py-3 text-sm font-bold text-white transition hover:bg-[#b81478]"
            >
              <span>Donate Now</span>
              <Heart className="h-4 w-4 fill-current" />
            </Link>
            <Link
              href="/admin"
              className="mt-3 block text-center text-xs text-purple-200/60 transition hover:text-purple-100"
            >
              Staff Admin Login →
            </Link>
          </div>
        </div>
      </div>

      {/* Copyright strip */}
      <div className="border-t border-white/10 bg-[#1c0718]">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-4 text-xs text-purple-200/70 sm:flex-row sm:px-6 lg:px-8">
          <p>
            © {new Date().getFullYear()} {settings.orgName} ({settings.shortName}). All rights
            reserved.
          </p>
          <div className="flex items-center gap-5">
            <Link href="/about" className="hover:text-white">
              Mission & Accountability
            </Link>
            <Link href="/team" className="hover:text-white">
              Leadership
            </Link>
            <Link href="/donate" className="hover:text-white">
              Donate
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
