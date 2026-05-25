import React from "react";
import { useLang } from "@/context/LangContext";
import { useReveal } from "@/hooks/useReveal";

const IMAGES = [
  { src: "/photos/PL125379_md.jpg", alt: "At the billiards table", h: "tall" },
  { src: "/photos/PL125164_md.jpg", alt: "Style detail", h: "tall" },
  { src: "/photos/PL125402_md.jpg", alt: "Friends night out", h: "short" },
  { src: "/photos/PL125438_md.jpg", alt: "Gaming sessions", h: "tall" },
  { src: "/photos/PL125355_md.jpg", alt: "Backlit lounge", h: "tall" },
  { src: "/photos/PL125420_md.jpg", alt: "Amour", h: "short" },
  { src: "/photos/PL125339_md.jpg", alt: "Side profile lounge", h: "short" },
  { src: "/photos/PL125482_md.jpg", alt: "LUNA crowd", h: "tall" },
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
