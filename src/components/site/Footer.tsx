import Link from "next/link";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="border-t border-ink-700/60 bg-ink-900">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="space-y-2">
          <Logo className="h-7" />
          <p className="text-sm text-cream/60">Keepsakes worth keeping — printed to order.</p>
        </div>
        <nav className="flex gap-6 text-sm text-cream/70">
          <Link href="/configure" className="hover:text-cream">
            Design yours
          </Link>
          <Link href="/#faq" className="hover:text-cream">
            FAQ
          </Link>
        </nav>
      </div>
      <div className="flex h-1.5" aria-hidden="true">
        <span className="flex-1 bg-pink-400" />
        <span className="flex-1 bg-green-600" />
        <span className="flex-1 bg-plum-500" />
        <span className="flex-1 bg-chartreuse-400" />
      </div>
      <div className="mx-auto max-w-6xl px-4 py-4 text-xs text-cream/40 sm:px-6">
        © {new Date().getFullYear()} Memento Lane. All rights reserved.
      </div>
    </footer>
  );
}
