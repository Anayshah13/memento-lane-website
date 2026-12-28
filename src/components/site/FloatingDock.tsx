"use client";

import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { useEffect, useState } from "react";
import { BRAND, buildWhatsAppUrl } from "../../lib/brand";
import { GiftIcon, WhatsAppIcon } from "./Icons";
import { OrderButton } from "./OrderPanel";

const SPRING = { type: "spring", stiffness: 420, damping: 22 } as const;
const POP = { initial: { scale: 0 }, animate: { scale: 1 }, exit: { scale: 0 } };

/** Order form and WhatsApp, side by side bottom right. Steps aside at the contact form and footer. */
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
    <div className="pointer-events-none fixed bottom-4 right-4 z-40 flex items-center gap-3 sm:bottom-6 sm:right-6 sm:gap-4">
      <AnimatePresence>
        {!hidden && (
          <m.div key="order" {...POP} transition={{ ...SPRING, delay: 0.08 }}>
            <OrderButton
              label="Share your idea"
              className="btn-press pointer-events-auto inline-flex h-17.5 w-17.5 items-center justify-center rounded-full bg-dusty-rose-dark text-white shadow-[0_0_0_3px_#fffaf8,0_12px_26px_-6px_rgba(44,44,44,0.55)] hover:bg-[#8f4c56] sm:h-20 sm:w-20"
            >
              {/* A rare little shake, as if something is inside */}
              <m.span className="block" animate={{ rotate: [0, -14, 12, -8, 5, 0] }} transition={{ duration: 0.7, ease: "easeInOut", delay: 5, repeat: Infinity, repeatDelay: 9 }}>
                <GiftIcon className="h-8 w-8 sm:h-9 sm:w-9" />
              </m.span>
            </OrderButton>
          </m.div>
        )}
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
