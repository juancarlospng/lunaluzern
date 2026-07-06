import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { useLang } from "@/context/LangContext";
import { LunaWordmark } from "@/components/site/MoonGlyph";
import { ReservationDialog } from "@/components/site/ReservationDialog";
import { Menu, X, Instagram } from "lucide-react";

export const Navbar = () => {
  const { lang, setLang, t } = useLang();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const sectionHref = (hash) => (location.pathname === "/" ? hash : `/${hash}`);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { href: sectionHref("#concept"), id: "concept", label: t.nav.concept },
    { href: sectionHref("#weekend"), id: "weekend", label: t.nav.weekend },
    { href: sectionHref("#game-center"), id: "game-center", label: t.nav.gameCenter },
    { href: sectionHref("#vip"), id: "vip", label: t.nav.vip },
    { href: sectionHref("#gallery"), id: "gallery", label: t.nav.gallery },
    { href: "/events", id: "events", label: t.nav.events },
    { href: sectionHref("#location"), id: "location", label: t.nav.location },
  ];

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "border-b border-white/10 bg-black/65 backdrop-blur-xl"
          : "bg-transparent"
      }`}
      data-testid="navbar"
    >
      <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between px-5 md:px-10">
        <a
          href={location.pathname === "/" ? "#top" : "/"}
          className="flex min-w-[132px] items-center justify-center"
          data-testid="nav-logo"
        >
          <LunaWordmark className="h-9 md:h-11" />
        </a>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              data-testid={`nav-link-${l.id}`}
              className="font-display text-[11px] uppercase tracking-[0.22em] text-white/75 transition-colors hover:text-white"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <div
            className="hidden items-center rounded-full border border-white/10 bg-white/5 p-0.5 text-[11px] backdrop-blur md:flex"
            data-testid="lang-switcher"
          >
            {["en", "de"].map((code) => (
              <button
                key={code}
                onClick={() => setLang(code)}
                data-testid={`lang-${code}`}
                className={`rounded-full px-3 py-1 font-display tracking-[0.22em] uppercase transition-colors ${
                  lang === code
                    ? "bg-white text-black"
                    : "text-white/65 hover:text-white"
                }`}
              >
                {code}
              </button>
            ))}
          </div>

          <a
            href="https://www.instagram.com/lunaluzern/"
            target="_blank"
            rel="noreferrer"
            data-testid="nav-instagram"
            className="hidden h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/80 transition-all hover:border-white/40 hover:text-white md:inline-flex"
            aria-label="Instagram"
          >
            <Instagram className="h-4 w-4" />
          </a>

          <ReservationDialog testId="nav-reservation-dialog">
            <button
              type="button"
              data-testid="nav-guestlist"
              className="nav-reservation-btn hidden md:inline-flex btn-primary"
            >
              {t.nav.guestList}
            </button>
          </ReservationDialog>

          <button
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 lg:hidden"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            data-testid="nav-open-mobile"
          >
            <Menu className="h-5 w-5 text-white" />
          </button>
        </div>
      </div>

      {/* Mobile fullscreen menu */}
      {open && (
        <div
          className="fixed inset-0 z-40 bg-[#050505]/95 backdrop-blur-2xl lg:hidden"
          data-testid="mobile-menu"
        >
          <div className="flex items-center justify-between px-5 py-4">
            <LunaWordmark className="h-10" />
            <button
              onClick={() => setOpen(false)}
              aria-label="Close menu"
              data-testid="nav-close-mobile"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5"
            >
              <X className="h-5 w-5 text-white" />
            </button>
          </div>
          <nav className="mt-8 flex flex-col gap-1 px-5">
            {links.map((l, i) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                data-testid={`mobile-link-${l.id}`}
                className="group flex items-center justify-between border-b border-white/8 py-5"
              >
                <span className="font-display text-2xl uppercase tracking-tight text-white">
                  {l.label}
                </span>
                <span className="font-mono-display text-[10px] text-white/40">
                  0{i + 1}
                </span>
              </a>
            ))}
            <div className="mt-8 flex items-center justify-between">
              <div
                className="flex items-center rounded-full border border-white/10 bg-white/5 p-0.5 text-[11px]"
                data-testid="mobile-lang"
              >
                {["en", "de"].map((code) => (
                  <button
                    key={code}
                    onClick={() => setLang(code)}
                    className={`rounded-full px-3 py-1 font-display uppercase tracking-[0.22em] ${
                      lang === code
                        ? "bg-white text-black"
                        : "text-white/65"
                    }`}
                    data-testid={`mobile-lang-${code}`}
                  >
                    {code}
                  </button>
                ))}
              </div>
              <a
                href="https://www.instagram.com/lunaluzern/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5"
                aria-label="Instagram"
                data-testid="mobile-instagram"
              >
                <Instagram className="h-4 w-4 text-white" />
              </a>
            </div>
            <ReservationDialog testId="mobile-reservation-dialog">
              <button
                type="button"
                data-testid="mobile-guestlist"
                className="btn-primary mt-6"
              >
                {t.nav.guestList}
              </button>
            </ReservationDialog>
          </nav>
        </div>
      )}
    </header>
  );
};
