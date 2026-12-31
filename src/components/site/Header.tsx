"use client";

import { useEffect, useState } from "react";
import type { InfoSlug, SectionSlug } from "../../lib/sections";
import { CloseIcon, MenuIcon } from "./Icons";
import { Logo } from "./Logo";
import { OrderButton } from "./OrderPanel";
import { HomeLink, NavLink } from "./SectionLink";

const NAV_LINKS: (SectionSlug | InfoSlug)[] = ["what-we-make", "faqs", "how-it-works", "who-we-are", "contact"];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-3">
      <div className="pointer-events-auto w-full max-w-[960px] rounded-[30px] bg-linen shadow-[0_10px_28px_-14px_rgba(120,60,70,0.4)]">
        <div className="flex items-center justify-between gap-4 py-1.5 pl-4 pr-2">
          <HomeLink className="shrink-0 rounded-full">
            <Logo />
          </HomeLink>

          <nav aria-label="Primary" className="hidden items-center gap-6 lg:flex">
            {NAV_LINKS.map((item) => (
              <NavLink key={item} to={item} className="link-draw text-[14px] font-medium text-graphite" />
            ))}
          </nav>

          <OrderButton className="btn-press hidden h-11 items-center rounded-full bg-graphite px-5 text-[14px] font-semibold text-white hover:bg-graphite-soft lg:inline-flex">
            Start an order
          </OrderButton>

          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            className="btn-press inline-flex h-11 w-11 items-center justify-center rounded-full bg-blush-deep text-graphite lg:hidden"
          >
            {menuOpen ? <CloseIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
          </button>
        </div>

        <div id="mobile-menu" className="accordion-panel lg:hidden" data-open={menuOpen ? "true" : "false"} inert={!menuOpen}>
          <nav aria-label="Mobile" className="accordion-inner flex flex-col">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item}
                to={item}
                onClick={() => setMenuOpen(false)}
                className="px-5 py-3 font-display text-[1.4rem] font-semibold text-graphite last:pb-6"
              />
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
}
