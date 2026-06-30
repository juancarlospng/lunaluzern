import React, { useEffect, useState } from "react";
import { useLang } from "@/context/LangContext";
import { ReservationDialog } from "@/components/site/ReservationDialog";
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
    <div
      className={`sticky-cta transition-all duration-500 ${
        visible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-6 opacity-0"
      }`}
    >
      <ReservationDialog testId="sticky-reservation-dialog">
        <button type="button" data-testid="sticky-cta" className="btn-gold">
          <Sparkles className="h-3.5 w-3.5" />
          {t.sticky}
        </button>
      </ReservationDialog>
    </div>
  );
};
