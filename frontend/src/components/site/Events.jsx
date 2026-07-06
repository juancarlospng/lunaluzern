import React from "react";
import { Link } from "react-router-dom";
import { useLang } from "@/context/LangContext";
import { useReveal } from "@/hooks/useReveal";
import { featuredEvent } from "@/data/events";
import { ArrowUpRight, Calendar, Clock, MapPin, Sparkles } from "lucide-react";

export const Events = () => {
  const { t } = useLang();
  const r = useReveal();
  const event = featuredEvent;

  return (
    <section
      id="events"
      className="section relative overflow-hidden"
      data-testid="events-section"
    >
      <div className="pointer-events-none absolute inset-x-0 top-10 h-72 bg-[radial-gradient(circle_at_50%_50%,rgba(255,0,127,0.16),transparent_62%)]" />
      <div className="mx-auto max-w-[1400px]">
        <div ref={r} className="reveal max-w-3xl">
          <span className="section-eyebrow">{t.events.eyebrow}</span>
          <h2 className="h2-display mt-4 text-[clamp(2.4rem,6.5vw,5rem)] text-white">
            {t.events.title}
          </h2>
          <p className="mt-5 max-w-xl text-white/65">{t.events.desc}</p>
        </div>

        <article className={`homepage-event-card homepage-event-card--${event.theme.texture} mt-12`}>
          <div className="homepage-event-card__media">
            <img
              src={event.mobileArtwork}
              alt={`${event.title} event artwork`}
              loading="lazy"
            />
          </div>

          <div className="homepage-event-card__content">
            <span className="pill text-luna-magenta">Upcoming Event</span>
            <h3>{event.title}</h3>
            <p className="homepage-event-artist">{event.featuredArtist}</p>

            <div className="homepage-event-meta">
              <span>
                <Calendar className="h-4 w-4" />
                {event.displayDate}
              </span>
              <span>
                <Clock className="h-4 w-4" />
                Doors {event.doorsOpen}
              </span>
              <span>
                <Sparkles className="h-4 w-4" />
                {event.entryType}
              </span>
            </div>

            <p className="mt-5 max-w-xl text-sm leading-relaxed text-white/62 md:text-base">
              {event.description}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link to={`/events/${event.slug}`} className="btn-primary">
                View event
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <a
                href={event.mapsLink}
                target="_blank"
                rel="noreferrer"
                className="btn-secondary"
              >
                <MapPin className="h-4 w-4" />
                Directions
              </a>
            </div>
          </div>
        </article>

        <div className="mt-8 flex justify-end">
          <Link to="/events" className="event-text-link">
            All events <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
};
