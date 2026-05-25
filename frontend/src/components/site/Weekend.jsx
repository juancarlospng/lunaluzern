import React from "react";
import { useLang } from "@/context/LangContext";
import { useReveal } from "@/hooks/useReveal";
import { UnavailableCTA } from "@/components/site/UnavailableCTA";
import { Sparkles, ArrowUpRight } from "lucide-react";

const BG_TEXTURE =
  "https://static.prod-images.emergentagent.com/jobs/e366c1ba-75c7-406d-ad4c-6d4ed9f1ec23/images/894b47451146d382730d52eec9c88781c36149e4fbbfaeb84acebd7446e2251a.png";
const DJ = "/photos/PL125482_lg.jpg";

export const Weekend = () => {
  const { t } = useLang();
  const r1 = useReveal();
  const r2 = useReveal();

  return (
    <section
      id="weekend"
      className="relative overflow-hidden section"
      data-testid="weekend-section"
    >
      {/* Background aura */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-60"
      >
        <img
          src={BG_TEXTURE}
          alt=""
          className="h-full w-full object-cover"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black via-black/85 to-black" />
      </div>

      <div className="relative mx-auto max-w-[1400px]">
        <div className="grid gap-12 md:grid-cols-12">
          <div ref={r1} className="reveal md:col-span-7">
            <span className="section-eyebrow">{t.weekend.eyebrow}</span>
            <h2 className="h2-display mt-4 text-[clamp(2.6rem,7.5vw,6rem)]">
              <span className="text-white">{t.weekend.title.split(" LUNA")[0]} </span>
              <span className="gradient-text-luna">LUNA.</span>
            </h2>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-white/70 md:text-lg">
              {t.weekend.desc}
            </p>
            <UnavailableCTA
              testId="weekend-cta"
              className="btn-gold mt-8"
            >
              <Sparkles className="h-3.5 w-3.5" />
              {t.weekend.cta}
            </UnavailableCTA>
          </div>
          <div ref={r2} className="reveal md:col-span-5">
            <div className="relative overflow-hidden rounded-3xl border border-white/10">
              <img
                src={DJ}
                alt="DJ at LUNA"
                loading="lazy"
                className="h-[420px] w-full object-cover md:h-[520px]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6">
                <span className="pill text-luna-magenta">Live</span>
                <p className="mt-3 font-display text-2xl uppercase tracking-tight text-white">
                  Saturday Club Night
                </p>
                <p className="mt-1 text-sm text-white/60">
                  Doors 22:00 · Music till late
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {t.weekend.blocks.map((b, i) => (
            <Block key={i} block={b} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

const Block = ({ block, index }) => {
  const ref = useReveal();
  const colors = ["magenta", "blue", "gold", "magenta"];
  const c = colors[index % colors.length];
  const map = {
    magenta: { ring: "rgba(255,0,127,0.45)", text: "text-luna-magenta" },
    blue: { ring: "rgba(0,240,255,0.45)", text: "text-luna-blue" },
    gold: { ring: "rgba(212,175,55,0.45)", text: "text-luna-gold" },
  };
  return (
    <div
      ref={ref}
      data-testid={`weekend-block-${index}`}
      className="reveal group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.025] p-6 transition-all duration-500 hover:-translate-y-1 hover:border-white/25"
      style={{
        transitionDelay: `${index * 80}ms`,
      }}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background: `radial-gradient(circle, ${map[c].ring} 0%, transparent 70%)`,
        }}
      />
      <div className="flex items-center justify-between">
        <span className={`pill ${map[c].text}`}>{block.tag}</span>
        <span className="font-mono-display text-[10px] text-white/35">
          0{index + 1}
        </span>
      </div>
      <h3 className="mt-6 font-display text-2xl uppercase tracking-tight text-white">
        {block.title}
      </h3>
      <p className="mt-3 text-sm leading-relaxed text-white/60">{block.desc}</p>
      <ArrowUpRight className="mt-6 h-4 w-4 text-white/40 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
    </div>
  );
};
