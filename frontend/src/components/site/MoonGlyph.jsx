import React from "react";

export const MoonGlyph = ({ className = "" }) => (
  <svg
    className={className}
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <defs>
      <radialGradient id="lg" cx="0.35" cy="0.35" r="0.7">
        <stop offset="0%" stopColor="#fff" stopOpacity="0.95" />
        <stop offset="60%" stopColor="#E8E8ED" stopOpacity="0.6" />
        <stop offset="100%" stopColor="#0B0B0C" stopOpacity="0" />
      </radialGradient>
    </defs>
    <circle cx="32" cy="32" r="22" fill="url(#lg)" />
    <circle
      cx="32"
      cy="32"
      r="22"
      stroke="rgba(255,255,255,0.18)"
      strokeWidth="0.6"
    />
    <circle
      cx="40"
      cy="26"
      r="20"
      fill="#050505"
      style={{ mixBlendMode: "destination-out" }}
    />
  </svg>
);

export const LunaWordmark = ({ className = "" }) => (
  <div
    className={`flex items-center gap-2 ${className}`}
    data-testid="luna-wordmark"
  >
    <MoonGlyph className="h-6 w-6" />
    <span
      className="font-display text-lg tracking-[0.32em] text-white"
      style={{ fontWeight: 600 }}
    >
      LUNA
    </span>
  </div>
);
