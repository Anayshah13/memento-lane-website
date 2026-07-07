import Link from "next/link";
import { Logo } from "./Logo";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-ink-700/60 bg-ink-950/85 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href="/" aria-label="Memento Lane home">
          <Logo />
        </Link>
        <Link
          href="/configure"
          className="rounded-full bg-pink-400 px-5 py-2.5 text-sm font-semibold text-ink-950 transition hover:bg-pink-300"
        >
          Design yours
        </Link>
      </div>
    </header>
  );
}
