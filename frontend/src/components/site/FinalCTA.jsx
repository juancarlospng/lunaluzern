import React from "react";
import { useLang } from "@/context/LangContext";
import { useReveal } from "@/hooks/useReveal";
import { ReservationDialog } from "@/components/site/ReservationDialog";
import { Sparkles, Instagram } from "lucide-react";

export const FinalCTA = () => {
  const { t } = useLang();
  const r = useReveal();
  return (
    <section
      id="final-cta"
      className="section relative overflow-hidden"
      data-testid="final-cta-section"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(60% 50% at 50% 0%, rgba(255,0,127,0.18) 0%, transparent 60%), radial-gradient(60% 60% at 50% 100%, rgba(212,175,55,0.12) 0%, transparent 60%)",
        }}
      />
      <div className="relative mx-auto max-w-[1100px] text-center">
        <div ref={r} className="reveal">
          <span className="section-eyebrow">LUNA · Luzern</span>
          <h2 className="h2-display mt-5 text-[clamp(2.6rem,8vw,6.5rem)]">
            <span className="text-white">{t.finalCta.title}</span>
          </h2>
          <p className="mx-auto mt-6 max-w-xl font-display text-[clamp(1rem,2vw,1.4rem)] uppercase tracking-tight text-white/75">
            {t.finalCta.desc}
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <ReservationDialog testId="final-reservation-dialog">
              <button
                type="button"
                data-testid="final-cta-guestlist"
                className="btn-gold"
              >
                <Sparkles className="h-3.5 w-3.5" />
                {t.finalCta.btn1}
              </button>
            </ReservationDialog>
            <a
              href="https://www.instagram.com/lunaluzern/"
              target="_blank"
              rel="noreferrer"
              className="btn-secondary"
              data-testid="final-cta-instagram"
            >
              <Instagram className="h-3.5 w-3.5" />
              {t.finalCta.btn3}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
