"use client";

import { useEffect } from "react";

/** Starts the page at a section when its address is opened directly. */
export function ScrollToSection({ id }: { id: string }) {
  useEffect(() => {
    document.getElementById(id)?.scrollIntoView({ behavior: "instant" });
  }, [id]);
  return null;
}
