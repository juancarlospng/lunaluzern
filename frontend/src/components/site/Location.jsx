import React from "react";
import { useLang } from "@/context/LangContext";
import { useReveal } from "@/hooks/useReveal";
import { MapPin, Train, Car, ArrowUpRight } from "lucide-react";

const MAP_LINK =
  "https://www.google.com/maps/search/?api=1&query=Emmenweidstrasse+16+6020+Emmenbr%C3%BCcke";
const MAP_EMBED =
  "https://www.google.com/maps?q=Emmenweidstrasse+16,+6020+Emmenbr%C3%BCcke&z=15&output=embed";

export const Location = () => {
  const { t } = useLang();
  const r = useReveal();

  return (
    <section
      id="location"
      className="section relative"
      data-testid="location-section"
    >
      <div className="mx-auto max-w-[1400px]">
        <div ref={r} className="reveal grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <span className="section-eyebrow">{t.location.eyebrow}</span>
            <h2 className="h2-display mt-4 text-[clamp(2.4rem,6vw,4.6rem)] text-white">
              {t.location.title}
            </h2>

            <div className="mt-8 space-y-4 text-white/70">
              <div className="flex items-start gap-3">
                <MapPin className="mt-1 h-5 w-5 text-luna-gold" />
                <div>
                  <p className="font-display uppercase tracking-tight text-white">
                    {t.location.address}
                  </p>
                  <p className="text-sm text-white/55">{t.location.note}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Train className="mt-1 h-5 w-5 text-luna-blue" />
                <p className="text-sm text-white/65">{t.location.arrival}</p>
              </div>
              <div className="flex items-start gap-3">
                <Car className="mt-1 h-5 w-5 text-luna-magenta" />
                <p className="text-sm text-white/65">
                  Emmenbrücke Bahnhof · ~6 min walking
                </p>
              </div>
            </div>

            <a
              href={MAP_LINK}
              target="_blank"
              rel="noreferrer"
              data-testid="location-cta"
              className="btn-secondary mt-10"
            >
              {t.location.cta}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="lg:col-span-7">
            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-luna-ink">
              <iframe
                title="LUNA Luzern Map"
                src={MAP_EMBED}
                className="h-[440px] w-full md:h-[520px]"
                style={{
                  border: 0,
                  filter: "invert(0.92) hue-rotate(180deg) saturate(0.7) contrast(1.05)",
                }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                data-testid="location-map"
              />
              <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/5" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
