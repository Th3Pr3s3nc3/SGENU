import Link from "next/link";
import { ChevronRight } from "lucide-react";

export function PageBanner({
  eyebrow,
  title,
  description,
  breadcrumb,
  imageUrl,
}: {
  eyebrow: string;
  title: string;
  description: string;
  breadcrumb: string;
  imageUrl?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-[#270C21] py-14 sm:py-16">
      {imageUrl && (
        <img
          src={imageUrl}
          alt={title}
          className="absolute inset-0 h-full w-full object-cover opacity-25"
        />
      )}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(120deg, rgba(39,12,33,0.96) 0%, rgba(107,25,90,0.86) 100%)",
        }}
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-1.5 text-xs font-medium text-purple-200/80">
          <Link href="/" className="hover:text-white">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="text-[#FFFAE1]">{breadcrumb}</span>
        </div>
        <p className="mt-4 text-xs font-bold uppercase tracking-widest text-[#FF6BE0]">
          {eyebrow}
        </p>
        <h1 className="font-display mt-2 text-3xl font-extrabold text-white sm:text-4xl lg:text-5xl">
          {title}
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-purple-100/90 sm:text-base">
          {description}
        </p>
      </div>
    </section>
  );
}
