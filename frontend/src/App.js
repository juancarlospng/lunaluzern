import React from "react";
import "@/App.css";
import { LangProvider } from "@/context/LangContext";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Navbar } from "@/components/site/Navbar";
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
import { Footer } from "@/components/site/Footer";
import { StickyCTA } from "@/components/site/StickyCTA";

function App() {
  return (
    <LangProvider>
      <TooltipProvider delayDuration={120} skipDelayDuration={300}>
        <div className="bg-luna-black text-white antialiased" data-testid="app-root">
          <Navbar />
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
          <Footer />
          <StickyCTA />
        </div>
      </TooltipProvider>
    </LangProvider>
  );
}

export default App;
