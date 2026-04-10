"use client";

import { useEffect, useState } from "react";
import FillImage from "./FillImage";

type AboutItem = {
  src: string;
  alt: string;
  title: string;
  imageClassName: string;
};

type AboutShowcaseProps = {
  items: AboutItem[];
  label: string;
};

export default function AboutShowcase({ items, label }: AboutShowcaseProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % items.length);
    }, 2200);

    return () => window.clearInterval(timer);
  }, [items.length]);

  const activeItem = items[activeIndex];

  return (
    <div className="rounded-[2rem] border border-slate-200 bg-white p-3 shadow-[0_28px_80px_-60px_rgba(37,99,235,0.28)] transition duration-300 hover:shadow-[0_34px_90px_-56px_rgba(37,99,235,0.34)] sm:p-4">
      <div className="relative aspect-[16/10] overflow-hidden rounded-[1.6rem] bg-slate-100">
        <div key={activeItem.src} className="absolute inset-0 animate-soft-fade">
          <FillImage
            src={activeItem.src}
            alt={activeItem.alt}
            sizes="(max-width: 1024px) 100vw, 50vw"
            className={activeItem.imageClassName}
          />
        </div>

        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/75 via-slate-950/10 to-transparent px-5 pb-5 pt-12 text-white">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-orange-200">{label}</p>
          <p className="mt-2 text-lg font-black sm:text-xl">{activeItem.title}</p>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-3">
        {items.map((item, index) => {
          const isActive = index === activeIndex;

          return (
            <button
              key={item.src}
              type="button"
              onClick={() => setActiveIndex(index)}
                className={`rounded-full border px-4 py-2.5 text-left text-sm font-semibold transition ${
                isActive
                  ? "border-orange-300 bg-orange-50 text-orange-600 shadow-lg shadow-orange-200/40"
                  : "border-slate-200 bg-white text-slate-600 hover:border-orange-200 hover:bg-slate-50"
              }`}
              aria-label={item.alt}
              aria-pressed={isActive}
            >
              {item.title}
            </button>
          );
        })}
      </div>
    </div>
  );
}
