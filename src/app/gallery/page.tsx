import { getSiteData } from "@/lib/store";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { PageBanner } from "@/components/PageBanner";
import { GalleryGrid } from "@/components/GalleryGrid";

export const dynamic = "force-dynamic";

export default async function GalleryPage() {
  const data = await getSiteData();
  const activePrograms = data.programs.filter((p) => p.active).sort((a, b) => a.order - b.order);

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader settings={data.settings} />

      <main className="flex-1">
        <PageBanner
          eyebrow="Moments Forever"
          title="SGENU Photo Gallery"
          description="Highlights from our workshops, school kit distributions, health outreaches, and vocational skills cohorts across Uganda."
          breadcrumb="Gallery"
          imageUrl="https://sgenu.org/wp-content/uploads/2024/04/C360_20240309-014818-05-scaled.jpg"
        />

        <section className="py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <GalleryGrid items={data.gallery} />
          </div>
        </section>
      </main>

      <SiteFooter settings={data.settings} programs={activePrograms} />
    </div>
  );
}
