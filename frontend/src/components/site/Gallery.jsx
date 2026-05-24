import React from "react";
import { useLang } from "@/context/LangContext";
import { useReveal } from "@/hooks/useReveal";

const IMAGES = [
  {
    src: "https://images.pexels.com/photos/5192266/pexels-photo-5192266.jpeg",
    alt: "Nightclub crowd",
    h: "tall",
  },
  {
    src: "https://images.pexels.com/photos/9005458/pexels-photo-9005458.jpeg",
    alt: "DJ performing",
    h: "short",
  },
  {
    src: "https://images.unsplash.com/photo-1683744129482-2cdd6645ed29?crop=entropy&cs=srgb&fm=jpg&q=85&w=1200",
    alt: "Luxury cocktails",
    h: "short",
  },
  {
    src: "https://images.pexels.com/photos/19680649/pexels-photo-19680649.jpeg",
    alt: "Billiards table",
    h: "tall",
  },
  {
    src: "https://images.unsplash.com/photo-1511512578047-dfb367046420?crop=entropy&cs=srgb&fm=jpg&q=85&w=1200",
    alt: "Arcade neon",
    h: "short",
  },
  {
    src: "https://images.unsplash.com/photo-1571266028243-d220c6a55c7f?crop=entropy&cs=srgb&fm=jpg&q=85&w=1200",
    alt: "Lounge bar",
    h: "tall",
  },
  {
    src: "https://images.unsplash.com/photo-1574391884720-bbc049ec09ad?crop=entropy&cs=srgb&fm=jpg&q=85&w=1200",
    alt: "Smoke lights",
    h: "short",
  },
  {
    src: "https://images.unsplash.com/photo-1545128485-c400e7702796?crop=entropy&cs=srgb&fm=jpg&q=85&w=1200",
    alt: "Friends cheers",
    h: "tall",
  },
];

export const Gallery = () => {
  const { t } = useLang();
  const r = useReveal();

  return (
    <section
      id="gallery"
      className="section relative"
      data-testid="gallery-section"
    >
      <div className="mx-auto max-w-[1400px]">
        <div ref={r} className="reveal flex items-end justify-between gap-6">
          <div>
            <span className="section-eyebrow">{t.gallery.eyebrow}</span>
            <h2 className="h2-display mt-4 text-[clamp(2.4rem,6.5vw,5rem)] text-white">
              {t.gallery.title}
            </h2>
          </div>
          <p className="hidden max-w-sm text-white/60 md:block">
            {t.gallery.desc}
          </p>
        </div>

        <div className="mt-10 columns-1 gap-4 sm:columns-2 lg:columns-3 [column-fill:_balance]">
          {IMAGES.map((img, i) => (
            <GalleryItem key={i} item={img} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

const GalleryItem = ({ item, index }) => {
  const ref = useReveal();
  return (
    <figure
      ref={ref}
      data-testid={`gallery-item-${index}`}
      className="reveal group relative mb-4 break-inside-avoid overflow-hidden rounded-2xl border border-white/10"
      style={{ transitionDelay: `${(index % 4) * 80}ms` }}
    >
      <img
        src={item.src}
        alt={item.alt}
        loading="lazy"
        className={`w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-110 ${
          item.h === "tall" ? "h-[440px]" : "h-[300px]"
        }`}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-80" />
      <figcaption className="absolute inset-x-0 bottom-0 p-4">
        <span className="font-mono-display text-[10px] text-white/55">
          LUNA · 0{index + 1}
        </span>
      </figcaption>
    </figure>
  );
};
