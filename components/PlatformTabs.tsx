"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import FillImage from "./FillImage";

type PlatformItem = {
  title: string;
  description: string;
  image: string;
  badge: string;
  visual: "screen" | "portrait" | "icon";
  frameClassName: string;
  imageClassName: string;
};

type PlatformTabsProps = {
  items: PlatformItem[];
  helper: string;
};

export default function PlatformTabs({ items, helper }: PlatformTabsProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeTool = items[activeIndex];

  return (
    <div className="grid gap-10 lg:grid-cols-[0.92fr_1.08fr]">
      <div>
        <div className="mt-8 space-y-3">
          {items.map((item, index) => (
            <button
              key={item.title}
              type="button"
              onClick={() => setActiveIndex(index)}
              className={`w-full rounded-[1.7rem] border px-5 py-5 text-left transition ${
                index === activeIndex
                  ? "border-blue-600 bg-blue-600 text-white shadow-lg shadow-blue-500/25"
                  : "border-slate-200 bg-white text-slate-900 hover:-translate-y-0.5 hover:border-blue-200 hover:bg-blue-50/50"
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-lg font-bold">{item.title}</h3>
                  <p
                    className={`mt-2 text-sm leading-6 ${
                      index === activeIndex ? "text-blue-100" : "text-slate-600"
                    }`}
                  >
                    {item.description}
                  </p>
                </div>
                <ArrowRight className="mt-1 h-5 w-5 flex-none" />
              </div>
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-5">
        <div className="rounded-[2rem] border border-slate-200 bg-white p-4 shadow-[0_30px_90px_-60px_rgba(37,99,235,0.45)] transition duration-300 hover:shadow-[0_36px_95px_-56px_rgba(37,99,235,0.5)] sm:p-5">
          <div
            className={`relative overflow-hidden rounded-[1.5rem] ${activeTool.frameClassName} ${
              activeTool.visual === "portrait" ? "aspect-[16/11] sm:aspect-[16/10]" : "aspect-[16/10]"
            }`}
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(255,255,255,0.75),_transparent_32%),radial-gradient(circle_at_bottom_left,_rgba(59,130,246,0.12),_transparent_28%)]" />
            <div key={activeTool.image} className="absolute inset-0 animate-soft-fade">
              <FillImage
                src={activeTool.image}
                alt={activeTool.title}
                sizes="(max-width: 1024px) 100vw, 54vw"
                className={activeTool.imageClassName}
              />
            </div>

            <div className="absolute left-4 top-4 rounded-full border border-white/70 bg-white/85 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-slate-700 backdrop-blur">
              {activeTool.badge}
            </div>

            {activeTool.visual === "icon" ? (
              <div className="absolute inset-x-4 bottom-4 rounded-[1.4rem] border border-white/70 bg-white/85 px-4 py-3 text-sm font-semibold text-slate-700 shadow-lg shadow-blue-100/40 backdrop-blur">
                {helper}
              </div>
            ) : null}
          </div>
        </div>

        <div className="rounded-[2rem] border border-slate-200 bg-slate-950 p-6 text-white">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-200">
            {activeTool.badge}
          </p>
          <h3 className="mt-3 text-2xl font-black">{activeTool.title}</h3>
          <p className="mt-3 text-sm leading-7 text-slate-300">{activeTool.description}</p>
        </div>
      </div>
    </div>
  );
}
