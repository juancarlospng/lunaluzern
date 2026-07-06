import React from "react";
import { Link } from "react-router-dom";
import { useLang } from "@/context/LangContext";
import { ReservationDialog } from "@/components/site/ReservationDialog";
import { featuredEvent } from "@/data/events";
import { ArrowDown, ArrowUpRight, Calendar, Clock, Sparkles } from "lucide-react";

const HERO_BG = "/photos/PL125302_lg.jpg";

export const Hero = () => {
  const { t } = useLang();
  const event = featuredEvent;

  return (
    <section
      id="top"
      className="relative min-h-[100svh] w-full overflow-hidden"
      data-testid="hero-section"
    >
      <div className="absolute inset-0">
        <img
          src={HERO_BG}
          alt="LUNA Luzern nightlife"
          className="h-full w-full object-cover"
          loading="eager"
        />
        <div className="absolute inset-0 hero-grad" />
        <div className="absolute inset-0 bg-[radial-gradient(80%_60%_at_50%_120%,rgba(255,0,127,0.18)_0%,transparent_60%)]" />
      </div>

      <div
        aria-hidden
        className="pointer-events-none absolute -right-32 top-10 hidden h-[520px] w-[520px] rounded-full opacity-60 blur-3xl md:block"
        style={{
          background:
            "radial-gradient(circle at 35% 35%, rgba(255,255,255,0.35) 0%, rgba(255,0,127,0.18) 35%, transparent 70%)",
        }}
      />

      <div className="relative mx-auto flex min-h-[100svh] max-w-[1400px] flex-col justify-end px-5 pb-16 pt-28 md:px-10 md:pb-24 md:pt-32">
        <div className="grid items-end gap-10 lg:grid-cols-[minmax(0,0.92fr)_minmax(24rem,0.72fr)] xl:gap-14">
          <div className="max-w-3xl">
            <div
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 backdrop-blur-md"
              data-testid="hero-eyebrow"
            >
              <span className="h-1.5 w-1.5 animate-pulse-glow rounded-full bg-luna-magenta" />
              <span className="font-display text-[10px] uppercase tracking-[0.32em] text-white/85">
                {t.hero.eyebrow}
              </span>
            </div>

            <h1
              className="h-display gradient-text-luna text-[clamp(3.4rem,11vw,9rem)]"
              data-testid="hero-title"
            >
              LUNA
              <br />
              <span className="text-white">LUZERN</span>
            </h1>

            <div className="mt-6 max-w-2xl">
              <p
                className="font-display text-[clamp(1.1rem,2.2vw,1.7rem)] uppercase tracking-normal text-white/90"
                data-testid="hero-subtitle"
              >
                {t.hero.subtitle}
              </p>
              <p
                className="mt-4 max-w-xl text-base leading-relaxed text-white/65 md:text-lg"
                data-testid="hero-desc"
              >
                {t.hero.desc}
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                to={`/events/${event.slug}`}
                className="btn-gold hero-feature-cta"
                data-testid="hero-cta-event"
              >
                <Sparkles className="h-3.5 w-3.5" />
                {event.title}
              </Link>
              <ReservationDialog testId="hero-reservation-dialog">
                <button
                  type="button"
                  data-testid="hero-cta-guestlist"
                  className="btn-secondary"
                >
                  {t.hero.cta1}
                </button>
              </ReservationDialog>
              <a
                href="#game-center"
                className="btn-secondary"
                data-testid="hero-cta-game"
              >
                {t.hero.cta2}
              </a>
            </div>

            <ul className="mt-10 flex flex-wrap gap-2" data-testid="hero-pills">
              {t.hero.pills.map((p) => (
                <li key={p} className="pill">
                  {p}
                </li>
              ))}
            </ul>
          </div>

          <Link
            to={`/events/${event.slug}`}
            className="hero-event-feature group"
            data-testid="hero-featured-event"
            aria-label={`${event.title} with ${event.featuredArtist}`}
          >
            <div className="hero-event-feature__glow" aria-hidden="true" />
            <picture className="hero-event-feature__art">
              <source media="(min-width: 768px)" srcSet={event.desktopArtwork} />
              <img
                src={event.mobileArtwork}
                alt={`${event.title} with ${event.featuredArtist}`}
                loading="eager"
                fetchPriority="high"
              />
            </picture>
            <div className="hero-event-feature__body">
              <div className="flex flex-wrap gap-2">
                <span>
                  <Calendar className="h-3.5 w-3.5" />
                  {event.displayDate}
                </span>
                <span>
                  <Clock className="h-3.5 w-3.5" />
                  {event.doorsOpen}
                </span>
              </div>
              <h2>{event.title}</h2>
              <p>
                {event.featuredArtist} - {event.entryType}
              </p>
              <div className="hero-event-feature__link">
                {t.events.cta}
                <ArrowUpRight className="h-4 w-4" />
              </div>
            </div>
          </Link>
        </div>

        <div className="mt-12 flex items-center gap-3 text-white/40 md:absolute md:bottom-8 md:right-10 md:mt-0">
          <span className="font-display text-[10px] uppercase tracking-[0.32em]">
            {t.hero.scroll}
          </span>
          <ArrowDown className="h-3.5 w-3.5 animate-bounce" />
        </div>
      </div>
    </section>
  );
};
