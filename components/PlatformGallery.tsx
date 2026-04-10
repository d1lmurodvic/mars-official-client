import Link from "next/link";
import { ArrowRight } from "lucide-react";
import FillImage from "./FillImage";

type PlatformCard = {
  src: string;
  alt: string;
};

type PlatformGalleryProps = {
  items: readonly PlatformCard[];
  banner: PlatformCard;
  ctaHref: string;
  bannerLabel: string;
  buttonLabel: string;
};

export default function PlatformGallery({
  items,
  banner,
  ctaHref,
  bannerLabel,
  buttonLabel,
}: PlatformGalleryProps) {
  return (
    <div>
      <div className="grid grid-cols-1 gap-3 sm:gap-5 xl:grid-cols-3">
        {items.map((item, index) => (
          <article
            key={item.src}
            className="group rounded-[1.4rem] border border-slate-200 bg-white p-2 shadow-[0_22px_70px_-56px_rgba(15,23,42,0.2)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_40px_110px_-58px_rgba(37,99,235,0.24)] sm:rounded-[2rem] sm:p-3"
            style={{ animationDelay: `${index * 90}ms` }}
          >
            <div className="relative aspect-[0.9] overflow-hidden rounded-[1.1rem] bg-[linear-gradient(180deg,_#ffffff_0%,_#fff7ed_50%,_#eff6ff_100%)] sm:rounded-[1.55rem]">
              <FillImage
                src={item.src}
                alt={item.alt}
                sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                className="object-contain object-center transition duration-700 group-hover:scale-[1.012]"
              />
            </div>
          </article>
        ))}
      </div>

      <Link
        href={ctaHref}
        className="group mx-auto mt-6 block w-full max-w-[62rem] rounded-[1.7rem] border border-slate-200 bg-white p-2 sm:rounded-[2rem] sm:p-3 shadow-[0_28px_90px_-62px_rgba(15,23,42,0.2)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_40px_110px_-58px_rgba(249,115,22,0.25)]"
      >
        <div className="relative aspect-[9/2] overflow-hidden rounded-[1.2rem] bg-[linear-gradient(135deg,_#fff7ed_0%,_#ffffff_60%,_#eff6ff_100%)] sm:aspect-[11/2] sm:rounded-[1.55rem]">
          <FillImage
            src={banner.src}
            alt={banner.alt}
            sizes="100vw"
            className="object-contain object-center transition duration-700 group-hover:scale-[1.01]"
          />
        </div>

        <div className="mt-3 flex items-center justify-between gap-3 px-2 pb-1">
          <p className="text-xs font-semibold text-slate-600 sm:text-sm">{bannerLabel}</p>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-950 px-3 py-1.5 text-xs font-semibold text-white transition group-hover:bg-orange-500 sm:px-3.5 sm:py-1.5">
            <span>{buttonLabel}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </span>
        </div>
      </Link>
    </div>
  );
}
