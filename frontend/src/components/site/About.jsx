import React from "react";
import { useLang } from "@/context/LangContext";
import { useReveal } from "@/hooks/useReveal";
import { Gamepad2, Disc3, ArrowUpRight } from "lucide-react";

const IMG_GAME =
  "https://images.pexels.com/photos/19680649/pexels-photo-19680649.jpeg";
const IMG_CLUB =
  "https://images.pexels.com/photos/5192266/pexels-photo-5192266.jpeg";

export const About = () => {
  const { t } = useLang();
  const ref1 = useReveal();
  const ref2 = useReveal();

  return (
    <section
      id="concept"
      className="section section-grad-1 noise"
      data-testid="about-section"
    >
      <div className="mx-auto max-w-[1400px]">
        <div ref={ref1} className="reveal max-w-3xl">
          <span className="section-eyebrow">{t.about.eyebrow}</span>
          <h2 className="h2-display mt-4 text-[clamp(2.4rem,6.5vw,5rem)] text-white">
            {t.about.title}
          </h2>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-white/65 md:text-lg">
            {t.about.desc}
          </p>
        </div>

        <div
          ref={ref2}
          className="reveal mt-14 grid gap-5 md:grid-cols-5 md:gap-6"
        >
          <ConceptCard
            tag={t.about.cards[0].tag}
            title={t.about.cards[0].title}
            desc={t.about.cards[0].desc}
            img={IMG_GAME}
            icon={<Gamepad2 className="h-5 w-5" />}
            color="blue"
            className="md:col-span-2"
            testid="concept-card-game"
          />
          <ConceptCard
            tag={t.about.cards[1].tag}
            title={t.about.cards[1].title}
            desc={t.about.cards[1].desc}
            img={IMG_CLUB}
            icon={<Disc3 className="h-5 w-5" />}
            color="magenta"
            className="md:col-span-3"
            testid="concept-card-club"
          />
        </div>
      </div>
    </section>
  );
};

const ConceptCard = ({
  tag,
  title,
  desc,
  img,
  icon,
  color,
  className = "",
  testid,
}) => {
  const glow =
    color === "magenta"
      ? "hover:shadow-[0_30px_120px_-40px_rgba(255,0,127,0.7)]"
      : "hover:shadow-[0_30px_120px_-40px_rgba(0,240,255,0.55)]";
  const accent = color === "magenta" ? "text-luna-magenta" : "text-luna-blue";
  return (
    <div
      className={`group relative overflow-hidden rounded-3xl border border-white/10 bg-luna-ink ${className} ${glow} transition-shadow duration-700`}
      data-testid={testid}
    >
      <div className="relative h-72 overflow-hidden md:h-[440px]">
        <img
          src={img}
          alt={title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-black/10" />
      </div>
      <div className="relative -mt-32 flex flex-col gap-3 p-6 md:-mt-40 md:p-8">
        <div className="flex items-center gap-2">
          <span className={`pill ${accent}`}>{tag}</span>
          <span className={`${accent}`}>{icon}</span>
        </div>
        <h3 className="h2-display text-[clamp(2rem,4.5vw,3.4rem)] text-white">
          {title}
        </h3>
        <p className="max-w-md text-white/65">{desc}</p>
        <div className="mt-2 inline-flex items-center gap-1 font-display text-[11px] uppercase tracking-[0.22em] text-white/65 group-hover:text-white">
          <ArrowUpRight className="h-3.5 w-3.5" />
          LUNA
        </div>
      </div>
    </div>
  );
};
