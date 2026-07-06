import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Calendar, MapPin } from "lucide-react";
import { events } from "@/data/events";

const upcomingEvents = events.filter((event) => event.status !== "past");
const pastEvents = events.filter((event) => event.status === "past");

export const EventsIndexPage = () => (
  <main className="event-index min-h-screen overflow-hidden bg-[#030303] px-5 pb-24 pt-32 text-white md:px-10">
    <div className="event-atmosphere" aria-hidden="true" />
    <section className="relative mx-auto max-w-[1400px]">
      <span className="section-eyebrow">LUNA Events</span>
      <div className="mt-5 grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-end">
        <h1 className="h-display max-w-4xl text-[clamp(3.2rem,10vw,8rem)]">
          Upcoming
          <br />
          Nights
        </h1>
        <p className="max-w-xl text-base leading-relaxed text-white/64 md:text-lg">
          The next LUNA night takes priority here. Past campaigns remain
          available as archive pages without competing with upcoming events.
        </p>
      </div>

      <EventGrid events={upcomingEvents} label="Upcoming" />

      {pastEvents.length > 0 && (
        <div className="mt-16">
          <span className="section-eyebrow">Past Events</span>
          <EventGrid events={pastEvents} label="Finished" compact />
        </div>
      )}
    </section>
  </main>
);

const EventGrid = ({ events: eventList, label, compact = false }) => (
  <div className={`grid gap-6 md:grid-cols-2 xl:grid-cols-3 ${compact ? "mt-8 opacity-70" : "mt-14"}`}>
    {eventList.map((event) => (
      <Link
        key={event.slug}
        to={`/events/${event.slug}`}
        className={`event-list-card event-list-card--${event.theme.texture} group`}
      >
        <div className="event-list-card__media">
          <img
            src={event.mobileArtwork}
            alt={`${event.title} event artwork`}
            loading={compact ? "lazy" : "eager"}
          />
        </div>
        <div className="event-list-card__body">
          <div className="flex flex-wrap gap-2">
            <span className="event-mini-pill">
              <Calendar className="h-3.5 w-3.5" />
              {event.displayDate}
            </span>
            <span className="event-mini-pill">{event.entryType}</span>
            <span className="event-mini-pill">{label}</span>
          </div>
          <h2>{event.title}</h2>
          <p>{event.featuredArtist}</p>
          <span className="event-card-link">
            View event <ArrowUpRight className="h-3.5 w-3.5" />
          </span>
          <span className="event-card-location">
            <MapPin className="h-3.5 w-3.5" />
            {event.address.street}
          </span>
        </div>
      </Link>
    ))}
  </div>
);
