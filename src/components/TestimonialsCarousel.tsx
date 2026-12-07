"use client";

import { useState } from "react";
import { Quote, Star } from "lucide-react";
import { TestimonialItem } from "@/lib/types";

export function TestimonialsCarousel({ items }: { items: TestimonialItem[] }) {
  const [activePage, setActivePage] = useState(0);
  if (items.length === 0) return null;

  const pageSize = 3;
  const totalPages = Math.max(1, Math.ceil(items.length / pageSize));
  const safePage = activePage % totalPages;
  const visible = items.slice(safePage * pageSize, safePage * pageSize + pageSize);

  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-[#D81B8E]">
            Community Voices
          </span>
          <h2 className="font-display mt-2 text-3xl font-extrabold text-[#270C21] sm:text-4xl">
            Stories of Empowerment
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-[#5f5261] sm:text-base">
            Reflections from partner schools, community mobilizers, and volunteers working
            alongside SGENU.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {visible.map((item) => (
            <div
              key={item.id}
              className="flex flex-col justify-between rounded-2xl border border-purple-100 bg-[#fdfbfd] p-6 shadow-sm transition hover:border-[#D81B8E]/40 hover:shadow-md"
            >
              <div>
                <Quote className="h-8 w-8 text-[#6B195A]/25" />
                <p className="mt-3 text-sm leading-relaxed text-[#382a3b]">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-purple-100 pt-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#6B195A] text-xs font-bold text-white">
                    {item.author
                      .split(" ")
                      .slice(0, 2)
                      .map((w) => w[0])
                      .join("")
                      .toUpperCase()}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-[#270C21]">{item.author}</p>
                    <p className="text-xs text-[#5f5261]">{item.role}</p>
                  </div>
                </div>

                <div className="flex items-center gap-0.5 text-[#FEC006]" aria-label="5 stars">
                  {Array.from({ length: item.rating || 5 }).map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-current" />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {totalPages > 1 && (
          <div className="mt-8 flex justify-center gap-2">
            {Array.from({ length: totalPages }).map((_, idx) => (
              <button
                key={idx}
                type="button"
                aria-label={`Testimonials page ${idx + 1}`}
                onClick={() => setActivePage(idx)}
                className={`h-2.5 rounded-full transition ${
                  safePage === idx ? "w-7 bg-[#6B195A]" : "w-2.5 bg-purple-200"
                }`}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
