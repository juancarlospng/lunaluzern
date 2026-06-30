import React from "react";

export const MoonGlyph = ({ className = "" }) => (
  <img
    src="/logo-luna-header.png"
    alt=""
    aria-hidden="true"
    className={`h-8 w-auto object-contain ${className}`}
  />
);

export const LunaWordmark = ({ className = "" }) => (
  <img
    src="/logo-luna-header.png"
    alt="LUNA Luzern"
    data-testid="luna-wordmark"
    className={`h-10 w-auto object-contain md:h-12 ${className}`}
  />
);
