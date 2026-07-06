import React from "react";
import { useLocation } from "react-router-dom";
import { useLang } from "@/context/LangContext";
import { LunaWordmark } from "@/components/site/MoonGlyph";
import { Instagram } from "lucide-react";

export const Footer = () => {
  const { t } = useLang();
  const location = useLocation();
  const sectionHref = (hash) => (location.pathname === "/" ? hash : `/${hash}`);

  return (
    <footer
      className="relative border-t border-white/10 bg-luna-black px-5 pb-10 pt-16 md:px-10"
      data-testid="footer"
    >
      <div className="mx-auto max-w-[1400px]">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <LunaWordmark />
            <p className="mt-5 max-w-md font-display text-2xl uppercase tracking-tight text-white/85">
              {t.footer.tagline}
            </p>
            <p className="mt-4 max-w-sm text-sm text-white/55">
              Emmenweidstrasse 16, 6020 Emmenbrücke (Luzern). At Viscose, 3rd
              floor, next to Pasha.
            </p>
          </div>

          <FooterCol
            title={t.footer.sections.explore}
            links={[
              { href: sectionHref("#concept"), label: t.nav.concept },
              { href: sectionHref("#weekend"), label: t.nav.weekend },
              { href: sectionHref("#game-center"), label: t.nav.gameCenter },
              { href: sectionHref("#vip"), label: t.nav.vip },
              { href: sectionHref("#gallery"), label: t.nav.gallery },
              { href: "/events", label: t.nav.events },
            ]}
            className="md:col-span-3"
          />

          <FooterCol
            title={t.footer.sections.visit}
            links={[
              { href: sectionHref("#location"), label: t.nav.location },
              {
                href: "https://www.google.com/maps/search/?api=1&query=Emmenweidstrasse+16+6020+Emmenbr%C3%BCcke",
                label: "Google Maps",
                external: true,
              },
            ]}
            className="md:col-span-2"
          />

          <div className="md:col-span-2">
            <p className="font-display text-[11px] uppercase tracking-[0.32em] text-white/45">
              {t.footer.sections.social}
            </p>
            <a
              href="https://www.instagram.com/lunaluzern/"
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-sm text-white/85 transition-all hover:border-white/30"
              data-testid="footer-instagram"
            >
              <Instagram className="h-4 w-4" />
              @lunaluzern
            </a>
          </div>
        </div>

        <div className="divider-line mt-14" />
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <p className="font-display text-[10px] uppercase tracking-[0.32em] text-white/40">
            © {new Date().getFullYear()} LUNA Luzern · {t.footer.rights}
          </p>
          <p className="font-display text-[10px] uppercase tracking-[0.32em] text-white/30">
            Powered by Blueether
          </p>
        </div>
      </div>
    </footer>
  );
};

const FooterCol = ({ title, links, className = "" }) => (
  <div className={className}>
    <p className="font-display text-[11px] uppercase tracking-[0.32em] text-white/45">
      {title}
    </p>
    <ul className="mt-5 space-y-2.5">
      {links.map((l) => (
        <li key={l.label}>
          <a
            href={l.href}
            target={l.external ? "_blank" : undefined}
            rel={l.external ? "noreferrer" : undefined}
            className="text-sm text-white/75 transition-colors hover:text-white"
          >
            {l.label}
          </a>
        </li>
      ))}
    </ul>
  </div>
);
