import React from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import "@/App.css";
import { LangProvider } from "@/context/LangContext";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { StickyCTA } from "@/components/site/StickyCTA";
import { HomePage } from "@/pages/HomePage";
import { EventsIndexPage } from "@/pages/EventsIndexPage";
import { EventDetailPage } from "@/pages/EventDetailPage";

function App() {
  return (
    <LangProvider>
      <TooltipProvider delayDuration={120} skipDelayDuration={300}>
        <BrowserRouter>
          <AppShell />
        </BrowserRouter>
      </TooltipProvider>
    </LangProvider>
  );
}

const AppShell = () => {
  const location = useLocation();
  const isHome = location.pathname === "/";

  React.useEffect(() => {
    if (location.hash) {
      window.setTimeout(() => {
        document.querySelector(location.hash)?.scrollIntoView({ block: "start" });
      }, 0);
      return;
    }

    window.scrollTo({ top: 0, left: 0 });
  }, [location.pathname, location.hash]);

  return (
    <div className="bg-luna-black text-white antialiased" data-testid="app-root">
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/events" element={<EventsIndexPage />} />
        <Route path="/events/:slug" element={<EventDetailPage />} />
      </Routes>
      <Footer />
      {isHome && <StickyCTA />}
    </div>
  );
};

export default App;
