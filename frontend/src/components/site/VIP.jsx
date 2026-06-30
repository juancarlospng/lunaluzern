import React from "react";
import { useLang } from "@/context/LangContext";
import { useReveal } from "@/hooks/useReveal";
import { ReservationDialog } from "@/components/site/ReservationDialog";
import { Check, Sparkles } from "lucide-react";

const IMG = "/photos/PL125147_lg.jpg";

export const VIP = () => {
  const { t } = useLang();
  const r = useReveal();

  return (
    <section
      id="vip"
      className="section relative overflow-hidden"
      data-testid="vip-section"
    >
      <div className="mx-auto max-w-[1400px]">
        <div ref={r} className="reveal grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="relative order-2 overflow-hidden rounded-3xl border border-white/10 lg:order-1">
            <img
              src={IMG}
              alt="LUNA Private Lounge"
              loading="lazy"
              className="h-[440px] w-full object-cover md:h-[600px]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20" />
            <div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
              <span className="pill text-luna-gold">VIP</span>
              <p className="mt-3 font-display text-xl uppercase tracking-tight text-white md:text-2xl">
                Private Lounge · Up to 30 guests
              </p>
            </div>
          </div>

          <div className="order-1 flex flex-col justify-center lg:order-2">
            <span className="section-eyebrow">{t.vip.eyebrow}</span>
            <h2 className="h2-display mt-4 text-[clamp(2.4rem,6vw,5rem)] text-white">
              {t.vip.title}
            </h2>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-white/65 md:text-lg">
              {t.vip.desc}
            </p>

            <ul className="mt-8 space-y-3">
              {t.vip.points.map((p) => (
                <li
                  key={p}
                  className="flex items-start gap-3 text-white/80"
                  data-testid={`vip-point`}
                >
                  <span className="mt-1 inline-flex h-5 w-5 items-center justify-center rounded-full border border-luna-gold/50 bg-luna-gold/10 text-luna-gold">
                    <Check className="h-3 w-3" />
                  </span>
                  <span>{p}</span>
                </li>
              ))}
            </ul>

            <ReservationDialog testId="vip-reservation-dialog">
              <button
                type="button"
                className="btn-gold mt-10 w-fit"
                data-testid="vip-cta"
              >
                <Sparkles className="h-3.5 w-3.5" />
                {t.vip.cta}
              </button>
            </ReservationDialog>
          </div>
        </div>
      </div>
    </section>
  );
};
