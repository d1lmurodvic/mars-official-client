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
    <div className="glass-panel rounded-[2rem] p-3 transition duration-300 hover:-translate-y-1 sm:p-4">
      <div className="mars-grid relative aspect-[16/10] overflow-hidden rounded-[1.6rem] bg-[var(--page-bg-strong)]">
        <div key={activeItem.src} className="absolute inset-0 animate-soft-fade">
          <FillImage
            src={activeItem.src}
            alt={activeItem.alt}
            sizes="(max-width: 1024px) 100vw, 50vw"
            className={activeItem.imageClassName}
          />
        </div>

        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#130902]/85 via-[#130902]/12 to-transparent px-5 pb-5 pt-12 text-white">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#ffcf9f]">{label}</p>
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
                  ? "border-[var(--border-strong)] bg-[var(--accent-soft)] text-[var(--accent-strong)] shadow-[var(--shadow-soft)]"
                  : "border-[var(--border-soft)] bg-[var(--surface-strong)] text-[var(--text-secondary)] hover:bg-[var(--surface-muted)]"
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
