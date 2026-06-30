import React from "react";
import { useLang } from "@/context/LangContext";
import { useReveal } from "@/hooks/useReveal";
import { ReservationDialog } from "@/components/site/ReservationDialog";
import { ArrowUpRight, Calendar } from "lucide-react";

const EVENTS = [
  {
    name: "Saturday Mainfloor",
    date: "Sat · 22:00",
    short: {
      en: "House, Tech-House & R&B with resident & guest DJs.",
      de: "House, Tech-House & R&B mit Residents & Guest-DJs.",
    },
    bg: "/photos/PL125355_md.jpg",
    tag: "Club",
    color: "magenta",
  },
  {
    name: "Friday Lounge Sessions",
    date: "Fri · 21:00",
    short: {
      en: "Smooth start to the weekend — lounge music & drinks.",
      de: "Smoother Start ins Wochenende — Lounge-Musik & Drinks.",
    },
    bg: "/photos/PL125147_md.jpg",
    tag: "Lounge",
    color: "gold",
  },
  {
    name: "Birthday Nights",
    date: "By request",
    short: {
      en: "Private rooms, tailored music, bottle packages.",
      de: "Private Räume, individuelle Musik, Flaschen-Pakete.",
    },
    bg: "/photos/PL125402_md.jpg",
    tag: "Private",
    color: "blue",
  },
];

const COLORS = {
  magenta: {
    border: "border-luna-magenta/30",
    text: "text-luna-magenta",
    glow: "rgba(255,0,127,0.5)",
  },
  gold: {
    border: "border-luna-gold/30",
    text: "text-luna-gold",
    glow: "rgba(212,175,55,0.5)",
  },
  blue: {
    border: "border-luna-blue/30",
    text: "text-luna-blue",
    glow: "rgba(0,240,255,0.5)",
  },
};

export const Events = () => {
  const { t, lang } = useLang();
  const r = useReveal();
  return (
    <section
      id="events"
      className="section relative overflow-hidden"
      data-testid="events-section"
    >
      <div className="mx-auto max-w-[1400px]">
        <div ref={r} className="reveal max-w-3xl">
          <span className="section-eyebrow">{t.events.eyebrow}</span>
          <h2 className="h2-display mt-4 text-[clamp(2.4rem,6.5vw,5rem)] text-white">
            {t.events.title}
          </h2>
          <p className="mt-5 max-w-xl text-white/65">{t.events.desc}</p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {EVENTS.map((e, i) => (
            <EventCard
              key={i}
              event={e}
              lang={lang}
              index={i}
              cta={t.events.cta}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

const EventCard = ({ event, lang, index, cta }) => {
  const ref = useReveal();
  const c = COLORS[event.color];
  return (
    <article
      ref={ref}
      data-testid={`event-card-${index}`}
      className="reveal group relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-luna-ink transition-all duration-500 hover:-translate-y-1"
      style={{
        transitionDelay: `${index * 100}ms`,
      }}
    >
      <div className="relative h-56 overflow-hidden">
        <img
          src={event.bg}
          alt={event.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-black/10" />
        <div className="absolute left-5 top-5">
          <span className={`pill ${c.text} ${c.border}`}>{event.tag}</span>
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-3 p-6">
        <div className="flex items-center gap-2 text-white/55">
          <Calendar className="h-3.5 w-3.5" />
          <span className="font-display text-[11px] uppercase tracking-[0.22em]">
            {event.date}
          </span>
        </div>
        <h3 className="font-display text-2xl uppercase tracking-tight text-white">
          {event.name}
        </h3>
        <p className="text-sm text-white/60">{event.short[lang] || event.short.en}</p>
        <ReservationDialog testId={`event-reservation-dialog-${index}`}>
          <button
            type="button"
            data-testid={`event-cta-${index}`}
            className="mt-auto inline-flex items-center gap-1 pt-4 font-display text-[11px] uppercase tracking-[0.22em] text-white/85 transition-colors hover:text-white bg-transparent border-0 p-0 self-start"
          >
            {cta}
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </ReservationDialog>
        <div
          aria-hidden
          className="pointer-events-none absolute -inset-px rounded-3xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{
            boxShadow: `0 30px 80px -30px ${c.glow}`,
          }}
        />
      </div>
    </article>
  );
};
