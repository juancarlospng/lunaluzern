import React from "react";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { useLang } from "@/context/LangContext";

/**
 * Button rendered as visually identical to a CTA but with the click intercepted
 * and a tooltip "no disponible en este momento" shown on hover/tap.
 */
export const UnavailableCTA = ({
  children,
  className = "",
  testId,
  side = "top",
  ariaLabel,
}) => {
  const { t } = useLang();
  return (
    <Tooltip delayDuration={120}>
      <TooltipTrigger asChild>
        <button
          type="button"
          aria-label={ariaLabel}
          data-testid={testId}
          onClick={(e) => e.preventDefault()}
          className={`${className} cursor-not-allowed`}
        >
          {children}
        </button>
      </TooltipTrigger>
      <TooltipContent
        side={side}
        sideOffset={10}
        className="border border-white/15 bg-luna-ink/95 px-3 py-1.5 font-display text-[10px] uppercase tracking-[0.22em] text-white shadow-[0_10px_40px_-12px_rgba(255,0,127,0.5)] backdrop-blur-md"
      >
        {t.unavailable}
      </TooltipContent>
    </Tooltip>
  );
};
