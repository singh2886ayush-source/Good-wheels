"use client";

import React from "react";

export function Logo({
  size = "md",
  animated = false,
}: {
  size?: "sm" | "md" | "lg";
  animated?: boolean;
}) {
  const iconSize = size === "sm" ? 26 : size === "lg" ? 44 : 32;
  const textSize =
    size === "sm"
      ? "text-[13px] tracking-[0.26em]"
      : size === "lg"
      ? "text-[22px] tracking-[0.34em]"
      : "text-[15px] tracking-[0.28em]";

  return (
    <div className="inline-flex items-center gap-3 select-none">
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={animated ? "transition-transform duration-700 hover:rotate-90" : ""}
        aria-hidden="true"
      >
        <circle
          cx="20"
          cy="20"
          r="18"
          stroke="url(#gwSilver)"
          strokeWidth="1.5"
        />
        <path
          d="M20 5 A15 15 0 0 1 35 20"
          stroke="#d5001c"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <circle cx="20" cy="20" r="10.5" stroke="rgba(255,255,255,0.28)" strokeWidth="1" />
        <path
          d="M20 9.5 L20 20 L27.5 25"
          stroke="#f2f4f7"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path
          d="M20 20 L12.5 25"
          stroke="#f2f4f7"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <circle cx="20" cy="20" r="2.6" fill="#d5001c" />
        <defs>
          <linearGradient id="gwSilver" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
            <stop stopColor="#ffffff" />
            <stop offset="0.55" stopColor="#8e94a0" />
            <stop offset="1" stopColor="#262830" />
          </linearGradient>
        </defs>
      </svg>
      <div className="flex flex-col leading-none">
        <span className={`font-display font-semibold uppercase text-[#f2f4f7] ${textSize}`}>
          GOOD WHEELS
        </span>
        {size !== "sm" && (
          <span className="mt-1 text-[8px] font-medium uppercase tracking-[0.42em] text-[#8a8f9b]">
            Stuttgart Gallery
          </span>
        )}
      </div>
    </div>
  );
}
