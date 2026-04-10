import FillImage from "./FillImage";

type ParentStoryCard = {
  src: string;
  alt: string;
};

type ParentsGalleryProps = {
  items: readonly ParentStoryCard[];
};

export default function ParentsGallery({ items }: ParentsGalleryProps) {
  return (
    <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
      {items.map((item, index) => (
        <article
          key={item.src}
          className="group rounded-[2rem] border border-slate-200 bg-white/95 p-3 shadow-[0_28px_90px_-62px_rgba(15,23,42,0.22)] transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_36px_96px_-58px_rgba(249,115,22,0.28)]"
          style={{ animationDelay: `${index * 110}ms` }}
        >
          <div className="relative aspect-[0.82] overflow-hidden rounded-[1.55rem] bg-[linear-gradient(180deg,_#fff7ed_0%,_#ffffff_34%,_#eff6ff_100%)]">
            <FillImage
              src={item.src}
              alt={item.alt}
              sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
              className="object-contain object-center transition duration-700 group-hover:scale-[1.015]"
            />
          </div>
        </article>
      ))}
    </div>
  );
}
