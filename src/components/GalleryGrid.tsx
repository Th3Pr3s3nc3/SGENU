"use client";

import { useState } from "react";
import { X } from "lucide-react";
import { GalleryItem } from "@/lib/types";

const CATEGORIES: Array<"All" | GalleryItem["category"]> = [
  "All",
  "Education",
  "Health",
  "Skills",
  "Community",
];

export function GalleryGrid({ items }: { items: GalleryItem[] }) {
  const [category, setCategory] = useState<"All" | GalleryItem["category"]>("All");
  const [selected, setSelected] = useState<GalleryItem | null>(null);

  const filtered =
    category === "All" ? items : items.filter((item) => item.category === category);

  return (
    <div>
      {/* Filter pills */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategory(cat)}
            className={`rounded-full px-4 py-2 text-xs font-bold transition sm:text-sm ${
              category === cat
                ? "bg-[#6B195A] text-white shadow-sm"
                : "border border-purple-200 bg-white text-[#270C21] hover:border-[#D81B8E] hover:text-[#6B195A]"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Balanced grid */}
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setSelected(item)}
            className="group overflow-hidden rounded-2xl border border-purple-100 bg-white text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg"
          >
            <div className="aspect-[4/3] w-full overflow-hidden bg-purple-50">
              <img
                src={item.imageUrl}
                alt={item.title}
                className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
              />
            </div>
            <div className="p-4">
              <span className="inline-block rounded-full bg-[#f8f0f6] px-2.5 py-0.5 text-[11px] font-bold text-[#6B195A]">
                {item.category}
              </span>
              <h3 className="font-display mt-2 text-base font-bold text-[#270C21]">
                {item.title}
              </h3>
              <p className="mt-1 line-clamp-2 text-xs text-[#5f5261]">{item.caption}</p>
            </div>
          </button>
        ))}
      </div>

      {/* Lightbox */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
          onClick={() => setSelected(null)}
        >
          <div
            className="relative max-w-3xl overflow-hidden rounded-2xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label="Close preview"
              className="absolute right-3 top-3 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full bg-black/60 text-white hover:bg-black"
            >
              <X className="h-5 w-5" />
            </button>
            <img
              src={selected.imageUrl}
              alt={selected.title}
              className="max-h-[70vh] w-full object-contain bg-black"
            />
            <div className="p-5">
              <span className="inline-block rounded-full bg-[#f8f0f6] px-2.5 py-0.5 text-xs font-bold text-[#6B195A]">
                {selected.category}
              </span>
              <h3 className="font-display mt-2 text-lg font-bold text-[#270C21]">
                {selected.title}
              </h3>
              <p className="mt-1 text-sm text-[#5f5261]">{selected.caption}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
