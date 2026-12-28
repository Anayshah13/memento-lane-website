"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { readableOn, type Swatch } from "../../lib/palette";

type CopySwatchProps = {
  swatch: Swatch;
  className?: string;
  style?: CSSProperties;
};

/** A block of colour that copies its hex code when pressed. */
export function CopySwatch({ swatch, className = "", style }: CopySwatchProps) {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  async function copy() {
    let next: "copied" | "failed" = "copied";
    try {
      await navigator.clipboard.writeText(swatch.hex);
    } catch {
      next = "failed";
    }
    setStatus(next);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setStatus("idle"), 1600);
  }

  const message = status === "copied" ? "Copied" : status === "failed" ? "Couldn't copy" : "";

  return (
    <button
      type="button"
      onClick={copy}
      aria-label={`Copy ${swatch.name}, ${swatch.hex}`}
      className={`cursor-pointer ${className}`}
      style={{ ...style, backgroundColor: swatch.hex, color: readableOn(swatch.hex) }}
    >
      <span className="block">
        <span className="block font-display text-[1.3rem] font-semibold leading-tight">{swatch.name}</span>
        <span className="mt-1 block text-[14px] leading-snug">{swatch.use}</span>
      </span>
      <span role="status" className="block text-[15px] font-semibold tabular-nums">
        {message || swatch.hex}
      </span>
    </button>
  );
}
