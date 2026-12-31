"use client";

import Link from "next/link";
import type { MouseEvent, ReactNode } from "react";
import { INFO_PAGES, SECTIONS, type InfoSlug, type SectionSlug } from "../../lib/sections";

/** Scrolls to a homepage section and shows its clean address, or opens that address from another page. */
export function SectionLink({
  to,
  className,
  onClick,
  children,
}: {
  to: SectionSlug;
  className?: string;
  onClick?: () => void;
  children?: ReactNode;
}) {
  const href = `/${to}`;

  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    onClick?.();
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const section = document.getElementById(SECTIONS[to].id);
    if (!section) return;
    event.preventDefault();
    if (window.location.pathname !== href) window.history.pushState(null, "", href);
    section.scrollIntoView();
  }

  return (
    <Link href={href} prefetch={false} className={className} onClick={handleClick}>
      {children ?? SECTIONS[to].label}
    </Link>
  );
}

/** A menu link to a homepage section or to a page of its own. */
export function NavLink({ to, className, onClick }: { to: SectionSlug | InfoSlug; className?: string; onClick?: () => void }) {
  if (to in SECTIONS) return <SectionLink to={to as SectionSlug} className={className} onClick={onClick} />;
  return (
    <Link href={`/${to}`} className={className} onClick={onClick}>
      {INFO_PAGES[to as InfoSlug].label}
    </Link>
  );
}

/** Goes home. Already there, it scrolls up, since the address may be all that differs. */
export function HomeLink({ className, children }: { className?: string; children: ReactNode }) {
  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (!document.getElementById(SECTIONS["what-we-make"].id)) return;
    event.preventDefault();
    if (window.location.pathname !== "/") window.history.pushState(null, "", "/");
    window.scrollTo({ top: 0 });
  }

  return (
    <Link href="/" aria-label="Memento Lane home" className={className} onClick={handleClick}>
      {children}
    </Link>
  );
}
