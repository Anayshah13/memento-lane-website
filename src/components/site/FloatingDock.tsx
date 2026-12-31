"use client";

import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { useEffect, useState } from "react";
import { BRAND, buildWhatsAppUrl } from "../../lib/brand";
import { WhatsAppIcon } from "./Icons";

const SPRING = { type: "spring", stiffness: 420, damping: 22 } as const;
const POP = { initial: { scale: 0 }, animate: { scale: 1 }, exit: { scale: 0 } };

/** WhatsApp, bottom right. Steps aside at the contact form and footer. */
export function FloatingDock() {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const inView = new Set<Element>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) inView.add(entry.target);
          else inView.delete(entry.target);
        }
        setHidden(inView.size > 0);
      },
      { rootMargin: "0px 0px -120px 0px" },
    );
    document.querySelectorAll("#contact, footer").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="pointer-events-none fixed bottom-4 right-4 z-40 sm:bottom-6 sm:right-6">
      <AnimatePresence>
        {!hidden && (
          <m.div key="whatsapp" {...POP} transition={SPRING}>
            <a
              href={buildWhatsAppUrl("Hi Memento Lane! I'd like to order something custom.")}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Chat on WhatsApp, ${BRAND.phones[0].display}`}
              className="btn-press pointer-events-auto inline-flex h-17.5 w-17.5 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_0_0_3px_#fffaf8,0_12px_26px_-6px_rgba(44,44,44,0.55)] sm:h-20 sm:w-20"
            >
              <WhatsAppIcon className="h-10 w-10" />
            </a>
          </m.div>
        )}
      </AnimatePresence>
    </div>
  );
}
