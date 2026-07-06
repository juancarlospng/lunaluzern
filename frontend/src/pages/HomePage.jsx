import React from "react";
import { Hero } from "@/components/site/Hero";
import { About } from "@/components/site/About";
import { Marquee } from "@/components/site/Marquee";
import { Weekend } from "@/components/site/Weekend";
import { GameCenter } from "@/components/site/GameCenter";
import { VIP } from "@/components/site/VIP";
import { Gallery } from "@/components/site/Gallery";
import { Events } from "@/components/site/Events";
import { Location } from "@/components/site/Location";
import { FinalCTA } from "@/components/site/FinalCTA";

export const HomePage = () => (
  <main>
    <Hero />
    <About />
    <Marquee
      items={[
        "Game Center",
        "Lounge",
        "Nightclub",
        "Private Rooms",
        "Friday · Saturday",
        "Luzern · Emmenbrücke",
      ]}
    />
    <Weekend />
    <GameCenter />
    <VIP />
    <Gallery />
    <Events />
    <Location />
    <FinalCTA />
  </main>
);
