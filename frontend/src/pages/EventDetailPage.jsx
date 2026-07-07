import React, { useEffect, useMemo, useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowUpRight,
  Calendar,
  CalendarPlus,
  Clock,
  Instagram,
  MapPin,
  Moon,
  Music2,
  Sparkles,
} from "lucide-react";
import { events, getEventBySlug } from "@/data/events";

const SITE_URL = "https://lunaluzern.ch";

export const EventDetailPage = () => {
  const { slug } = useParams();
  const event = getEventBySlug(slug);

  useEventMetadata(event);

  if (!event) {
    return <Navigate to="/events" replace />;
  }

  return (
    <main
      className={`event-page event-page--${event.theme.texture} min-h-screen overflow-hidden text-white`}
      style={{
        "--event-bg": event.theme.backgroundColor,
        "--event-accent": event.theme.accentColor,
        "--event-accent-soft": event.theme.secondaryAccentColor,
        "--event-glow": event.theme.glowColor,
        "--event-chrome": event.theme.chromeColor,
      }}
    >
      <EventAtmosphere />
      <EventHero event={event} />
      <EventInfo event={event} />
      <MusicAtmosphere event={event} />
      <EventLocation event={event} />
      <SocialCta event={event} />
      <EventCredits event={event} />
      <ClosingCta event={event} />
      <MoreUpcomingEvents currentSlug={event.slug} />
      <MobileEventBar event={event} />
    </main>
  );
};

const EventHero = ({ event }) => {
  const isPast = event.status === "past";

  return (
    <section className="event-hero relative min-h-[100svh] px-5 pb-16 pt-28 md:px-10 md:pb-20 md:pt-32">
      <div className="relative mx-auto grid min-h-[calc(100svh-7rem)] max-w-[1500px] gap-10 lg:grid-cols-[0.88fr_1.12fr] lg:items-center">
        <div className="relative z-10 max-w-2xl">
          <Link to="/" className="event-back-link">
            <ArrowLeft className="h-3.5 w-3.5" />
            LUNA Luzern
          </Link>
          <div className="mt-8 inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-3 py-1.5 backdrop-blur-xl">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--event-accent)] shadow-[0_0_18px_var(--event-accent)]" />
            <span className="font-display text-[10px] uppercase tracking-[0.32em] text-white/78">
              {isPast ? "LUNA archive" : "LUNA Luzern presents"}
            </span>
          </div>

          <h1 className="event-title mt-6 text-[clamp(3.4rem,11vw,9.5rem)]">
            {["gold-atlas", "molten-finale"].includes(event.theme.titleTreatment)
              ? event.title.split(" ").map((word) => <span key={word}>{word}</span>)
              : event.title}
          </h1>
          <p className="event-artist-line mt-3">
            {event.featuredArtist}
          </p>
          {event.tagline && <p className="event-tagline mt-3">{event.tagline}</p>}

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <span className="event-date-lockup">{event.displayDate}</span>
            <span className="event-free-badge">{isPast ? "Event Finished" : event.entryType}</span>
            <span className="event-doorline">Doors open {event.doorsOpen}</span>
          </div>

          <p className="mt-7 max-w-lg text-base leading-relaxed text-white/68 md:text-lg">
            {event.description}
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            <a href={event.mapsLink} target="_blank" rel="noreferrer" className="btn-primary">
              <MapPin className="h-4 w-4" />
              Get directions
            </a>
            {!isPast && <AddToCalendarButton event={event} className="btn-secondary" />}
          </div>

          {!isPast && <Countdown event={event} />}

          <div className="mt-8 flex max-w-md items-start gap-3 border-l border-white/15 pl-4 text-sm text-white/58">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[var(--event-accent-soft)]" />
            <span>
              {event.venue}, {event.address.street}, {event.address.postalCity}
            </span>
          </div>
        </div>

        <div className="event-hero-art-wrap event-visual-stage">
          <div className="event-visual-orbit" aria-hidden="true" />
          <div className="event-hero-halo" aria-hidden="true" />
          <picture className="event-hero-art">
            <source media="(min-width: 768px)" srcSet={event.desktopArtwork} />
            <img
              src={event.mobileArtwork}
              alt={`${event.title} with ${event.featuredArtist} at LUNA Luzern`}
              loading="eager"
              fetchPriority="high"
            />
          </picture>
          <div className="event-liquid-reflection" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
};

const EventInfo = ({ event }) => (
  <section className="event-section px-5 py-20 md:px-10 md:py-28">
    <div className="mx-auto grid max-w-[1200px] gap-12 lg:grid-cols-[0.85fr_1.15fr]">
      <div>
        <span className="section-eyebrow">Event Details</span>
        <h2 className="mt-5 font-display text-[clamp(2.4rem,6vw,5rem)] uppercase leading-[0.95] tracking-normal">
          {event.title}
          <br />
          <span className="text-[var(--event-accent-soft)]">{event.featuredArtist}</span>
        </h2>
      </div>
      <dl className="event-detail-grid">
        <EventFact icon={Calendar} label="Date" value={event.displayDateLong} />
        <EventFact icon={Clock} label="Doors" value={`Doors open ${event.doorsOpen}`} />
        <EventFact icon={Sparkles} label="Entry" value={event.entryType} />
        <EventFact
          icon={MapPin}
          label="Address"
          value={`${event.address.street}, ${event.address.postalCity}`}
        />
      </dl>
    </div>
  </section>
);

const EventFact = ({ icon: Icon, label, value }) => (
  <div className="event-fact">
    <dt>
      <Icon className="h-4 w-4" />
      {label}
    </dt>
    <dd>{value}</dd>
  </div>
);

const MusicAtmosphere = ({ event }) => {
  if (!event.genres?.length) return null;

  return (
    <section className="event-section px-5 py-20 md:px-10 md:py-28">
      <div className="event-music-panel mx-auto max-w-[1200px]">
        <div className="event-music-halo" aria-hidden="true" />
        <span className="section-eyebrow inline-flex items-center gap-2">
          <Music2 className="h-3.5 w-3.5" />
          Music / Atmosphere
        </span>
        <h2>{event.genres.join(" · ")}</h2>
        <p>
          Celestial nightlife energy, Latin rhythm and a polished LUNA atmosphere
          built for a full dance floor.
        </p>
      </div>
    </section>
  );
};

const EventLocation = ({ event }) => (
  <section className="event-section px-5 py-20 md:px-10 md:py-28">
    <div className="mx-auto max-w-[1200px]">
      <div className="event-location-panel">
        <div>
          <span className="section-eyebrow">Location</span>
          <h2 className="mt-4 font-display text-[clamp(2.2rem,5vw,4.6rem)] uppercase leading-none tracking-normal">
            LUNA Luzern
          </h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/65">
            {event.address.street}
            <br />
            {event.address.postalCity}, {event.address.country}
          </p>
        </div>
        <a href={event.mapsLink} target="_blank" rel="noreferrer" className="btn-primary">
          <MapPin className="h-4 w-4" />
          Get directions
        </a>
      </div>
    </div>
  </section>
);

const SocialCta = ({ event }) => (
  <section className="event-section px-5 py-20 md:px-10 md:py-28">
    <div className="event-social-panel mx-auto max-w-[1200px] text-center">
      <Moon className="mx-auto h-7 w-7 text-[var(--event-accent-soft)]" />
      <h2>Follow the night.</h2>
      <p>{event.instagramHandle}</p>
      <a href={event.instagramUrl} target="_blank" rel="noreferrer" className="btn-secondary">
        <Instagram className="h-4 w-4" />
        Follow {event.instagramHandle}
      </a>
    </div>
  </section>
);

const EventCredits = ({ event }) => (
  <section className="event-section px-5 py-14 md:px-10 md:py-20">
    <div className="mx-auto max-w-[1200px]">
      <div className="event-credits">
        <div>
          <p>Organized by</p>
          <h2>{event.partners.join(" · ")}</h2>
        </div>
        <div>
          <p>Event</p>
          <h2>{event.presentedBy}</h2>
        </div>
      </div>
    </div>
  </section>
);

const ClosingCta = ({ event }) => (
  <section className="event-section px-5 py-20 md:px-10 md:py-28">
    <div className="mx-auto max-w-[1200px] text-center">
      <p className="section-eyebrow">{event.closingSubtitle}</p>
      <h2 className="mt-5 font-display text-[clamp(3rem,8vw,7rem)] uppercase leading-[0.9] tracking-normal">
        {event.closingTitle}
      </h2>
      <div className="mt-9 flex flex-wrap justify-center gap-3">
        <a href={event.mapsLink} target="_blank" rel="noreferrer" className="btn-primary">
          Get directions
        </a>
        {event.status !== "past" && <AddToCalendarButton event={event} className="btn-secondary" />}
      </div>
    </div>
  </section>
);

const MoreUpcomingEvents = ({ currentSlug }) => {
  const list = events.filter((event) => event.status !== "past" && event.slug !== currentSlug);

  if (list.length === 0) {
    return null;
  }

  return (
    <section className="event-section px-5 pb-28 pt-12 md:px-10 md:pb-32">
      <div className="mx-auto max-w-[1200px]">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="section-eyebrow">More at LUNA</span>
            <h2 className="mt-3 font-display text-4xl uppercase tracking-normal text-white md:text-5xl">
              Upcoming events
            </h2>
          </div>
          <Link to="/events" className="event-text-link">
            View all <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
        <div className="grid gap-5 md:grid-cols-2">
          {list.map((event) => (
            <Link key={event.slug} to={`/events/${event.slug}`} className={`event-more-card event-more-card--${event.theme.texture}`}>
              <img src={event.mobileArtwork} alt="" loading="lazy" />
              <div>
                <p>{event.displayDate} · {event.entryType}</p>
                <h3>{event.title}</h3>
                <span>{event.featuredArtist}</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

const MobileEventBar = ({ event }) => (
  <div className={`event-mobile-bar ${event.status === "past" ? "" : "event-mobile-bar--triple"}`}>
    <a href={event.mapsLink} target="_blank" rel="noreferrer">
      <MapPin className="h-4 w-4" />
      Maps
    </a>
    {event.status !== "past" && <AddToCalendarButton event={event} className="event-mobile-calendar" compact />}
    <a href={event.instagramUrl} target="_blank" rel="noreferrer">
      <Instagram className="h-4 w-4" />
      Instagram
    </a>
  </div>
);

const Countdown = ({ event }) => {
  const target = useMemo(() => new Date(event.startDateTime).getTime(), [event]);
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const remaining = Math.max(0, target - now);
  const totalSeconds = Math.floor(remaining / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return (
    <div className="event-countdown" aria-label={`Countdown to ${event.title}`}>
      <p>Countdown to the night</p>
      <div>
        <CountdownUnit label="Days" value={days} />
        <CountdownUnit label="Hours" value={hours} />
        <CountdownUnit label="Min" value={minutes} />
        <CountdownUnit label="Sec" value={seconds} />
      </div>
    </div>
  );
};

const CountdownUnit = ({ label, value }) => (
  <span>
    <strong>{String(value).padStart(2, "0")}</strong>
    {label}
  </span>
);

const AddToCalendarButton = ({ event, className = "", compact = false }) => (
  <button
    type="button"
    className={className}
    onClick={() => downloadIcs(event)}
    aria-label={`Add ${event.title} to calendar`}
  >
    <CalendarPlus className="h-4 w-4" />
    {compact ? "Calendar" : "Add to Calendar"}
  </button>
);

const EventAtmosphere = () => (
  <div className="event-atmosphere" aria-hidden="true">
    <span className="event-sphere event-sphere--left" />
    <span className="event-sphere event-sphere--right" />
    <span className="event-particles" />
  </div>
);

const useEventMetadata = (event) => {
  useEffect(() => {
    if (!event) return undefined;

    const title = `${event.fullTitle} | LUNA Luzern`;
    const url = `${SITE_URL}/events/${event.slug}`;
    const image = `${SITE_URL}${event.socialImage}`;

    document.title = title;
    setMeta("name", "description", event.description);
    setMeta("property", "og:title", title);
    setMeta("property", "og:description", event.description);
    setMeta("property", "og:image", image);
    setMeta("property", "og:type", "website");
    setMeta("property", "og:url", url);
    setMeta("name", "twitter:card", "summary_large_image");
    setCanonical(url);

    const jsonLd = {
      "@context": "https://schema.org",
      "@type": "Event",
      name: event.fullTitle,
      startDate: event.startDateTime,
      eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
      eventStatus: "https://schema.org/EventScheduled",
      image: [image],
      description: event.description,
      location: {
        "@type": "Place",
        name: event.venue,
        address: {
          "@type": "PostalAddress",
          streetAddress: event.address.street,
          postalCode: "6020",
          addressLocality: "Emmenbrücke",
          addressCountry: "CH",
        },
      },
      performer: {
        "@type": "Person",
        name: event.featuredArtist,
      },
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "CHF",
        availability: "https://schema.org/InStock",
        url,
      },
    };

    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.dataset.eventSchema = event.slug;
    script.text = JSON.stringify(jsonLd);
    document.head.appendChild(script);

    return () => {
      script.remove();
    };
  }, [event]);
};

const downloadIcs = (event) => {
  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//LUNA Luzern//Events//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:${event.slug}@lunaluzern.ch`,
    `DTSTAMP:${formatUtcDate(new Date())}`,
    `DTSTART;TZID=${event.timezone}:${event.calendarStart}`,
    `SUMMARY:${escapeIcs(event.fullTitle)}`,
    `LOCATION:${escapeIcs(event.address.full)}`,
    `DESCRIPTION:${escapeIcs(event.calendarDescription)}`,
    `URL:${SITE_URL}/events/${event.slug}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");

  const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `${event.slug}.ics`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
};

const formatUtcDate = (date) =>
  date.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "Z");

const escapeIcs = (value) =>
  String(value)
    .replace(/\\/g, "\\\\")
    .replace(/\n/g, "\\n")
    .replace(/,/g, "\\,")
    .replace(/;/g, "\\;");

const setMeta = (attribute, key, content) => {
  let tag = document.head.querySelector(`meta[${attribute}="${key}"]`);
  if (!tag) {
    tag = document.createElement("meta");
    tag.setAttribute(attribute, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute("content", content);
};

const setCanonical = (href) => {
  let tag = document.head.querySelector('link[rel="canonical"]');
  if (!tag) {
    tag = document.createElement("link");
    tag.setAttribute("rel", "canonical");
    document.head.appendChild(tag);
  }
  tag.setAttribute("href", href);
};
