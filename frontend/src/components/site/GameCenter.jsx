import React from "react";
import { useLang } from "@/context/LangContext";
import { useReveal } from "@/hooks/useReveal";
import {
  Gamepad2,
  CircleDot,
  Target,
  DoorOpen,
  Martini,
  Users,
} from "lucide-react";

const ICONS = [Gamepad2, CircleDot, Target, DoorOpen, Martini, Users];

export const GameCenter = () => {
  const { t } = useLang();
  const r1 = useReveal();

  return (
    <section
      id="game-center"
      className="section relative overflow-hidden"
      data-testid="game-section"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          background:
            "radial-gradient(60% 50% at 80% 10%, rgba(0,240,255,0.08) 0%, transparent 60%)",
        }}
      />

      <div className="relative mx-auto max-w-[1400px]">
        <div ref={r1} className="reveal grid gap-6 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8">
            <span className="section-eyebrow text-luna-blue">
              {t.game.eyebrow}
            </span>
            <h2 className="h2-display mt-4 text-[clamp(2.4rem,6.5vw,5rem)] text-white">
              {t.game.title}
            </h2>
          </div>
          <p className="md:col-span-4 text-white/65">{t.game.desc}</p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] sm:grid-cols-2 lg:grid-cols-3">
          {t.game.features.map((f, i) => {
            const Icon = ICONS[i % ICONS.length];
            return (
              <Feature key={i} feature={f} Icon={Icon} index={i} />
            );
          })}
        </div>
      </div>
    </section>
  );
};

const Feature = ({ feature, Icon, index }) => {
  const ref = useReveal();
  return (
    <div
      ref={ref}
      data-testid={`game-feature-${index}`}
      className="reveal group relative flex flex-col gap-4 bg-luna-ink p-7 transition-colors duration-500 hover:bg-[#131214] md:p-10"
      style={{ transitionDelay: `${index * 50}ms` }}
    >
      <div className="flex items-center justify-between">
        <div className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/85 transition-all group-hover:border-luna-blue/60 group-hover:text-luna-blue">
          <Icon className="h-5 w-5" />
        </div>
        <span className="font-mono-display text-[10px] text-white/30">
          0{index + 1}
        </span>
      </div>
      <h3 className="font-display text-xl uppercase tracking-tight text-white md:text-2xl">
        {feature.title}
      </h3>
      <p className="text-sm leading-relaxed text-white/60">{feature.desc}</p>
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
    </div>
  );
};
