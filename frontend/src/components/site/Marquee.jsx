import React from "react";

export const Marquee = ({ items = [] }) => {
  const list = [...items, ...items];
  return (
    <div
      className="marquee border-y border-white/10 bg-black/40 py-5"
      data-testid="marquee"
    >
      <div className="marquee-track">
        {list.map((item, i) => (
          <div key={i} className="flex shrink-0 items-center px-8">
            <span className="font-display text-[clamp(1.4rem,3.5vw,2.6rem)] uppercase tracking-tight text-white/85">
              {item}
            </span>
            <span
              className="mx-8 inline-block h-1.5 w-1.5 rounded-full"
              style={{
                background:
                  "radial-gradient(circle at 30% 30%, #FF007F 0%, rgba(255,0,127,0.2) 70%)",
              }}
            />
          </div>
        ))}
      </div>
    </div>
  );
};
