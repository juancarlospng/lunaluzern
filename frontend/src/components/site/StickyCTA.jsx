import React, { useEffect, useState } from "react";
import { useLang } from "@/context/LangContext";
import { Sparkles } from "lucide-react";

export const StickyCTA = () => {
  const { t } = useLang();
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <a
      href="#final-cta"
      data-testid="sticky-cta"
      className={`sticky-cta btn-gold transition-all duration-500 ${
        visible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-6 opacity-0"
      }`}
      style={{ boxShadow: "0 16px 50px -10px rgba(212,175,55,0.5)" }}
    >
      <Sparkles className="h-3.5 w-3.5" />
      {t.sticky}
    </a>
  );
};
