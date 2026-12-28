"use client";

import * as m from "motion/react-m";
import { createContext, useCallback, useContext, useRef, useState, type ReactNode } from "react";
import { EnquiryForm } from "./EnquiryForm";
import { CloseIcon } from "./Icons";
import { Blob } from "./Blob";

const OrderContext = createContext<(idea?: string) => void>(() => {});

/** Holds the slide-in order form and lets any button on the page open it. */
export function OrderProvider({ children }: { children: ReactNode }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [request, setRequest] = useState({ idea: "", count: 0 });

  const open = useCallback((idea = "") => {
    setRequest((prev) => ({ idea, count: prev.count + 1 }));
    dialogRef.current?.showModal();
  }, []);

  const close = () => dialogRef.current?.close();

  return (
    <OrderContext value={open}>
      {children}
      <dialog
        ref={dialogRef}
        aria-labelledby="order-panel-title"
        className="order-panel"
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
      >
        <div className="relative flex min-h-full flex-col overflow-hidden px-6 pb-8 pt-6 sm:px-9">
          <Blob shape={4} color="#E9BDC3" className="absolute -right-24 -top-28 w-80" />
          <Blob shape={1} color="#B5DBD0" className="absolute -bottom-28 -left-24 w-72" />
          <div className="relative flex justify-end">
            <button
              type="button"
              onClick={close}
              aria-label="Close order form"
              className="btn-press inline-flex h-11 w-11 items-center justify-center rounded-full bg-white text-graphite"
            >
              <CloseIcon className="h-5 w-5" />
            </button>
          </div>
          <div className="relative my-auto py-6">
            <h2 id="order-panel-title" className="font-display text-[2.4rem] font-semibold leading-[1.05] tracking-[-0.02em]">
              What Should We Make?
            </h2>
            <p className="mb-6 mt-3 text-[15px] leading-relaxed text-graphite-soft">
              Leave your number and a rough idea. We&apos;ll take it from there.
            </p>
            <EnquiryForm key={request.count} initialIdea={request.idea} />
          </div>
        </div>
      </dialog>
    </OrderContext>
  );
}

export function OrderButton({
  idea,
  className = "",
  children,
  onClick,
  label,
}: {
  idea?: string;
  className?: string;
  children: ReactNode;
  onClick?: () => void;
  label?: string;
}) {
  const open = useContext(OrderContext);
  return (
    <m.button
      type="button"
      initial="rest"
      whileHover="hover"
      whileTap="tap"
      aria-haspopup="dialog"
      aria-label={label}
      className={className}
      onClick={() => {
        onClick?.();
        open(idea);
      }}
    >
      {children}
    </m.button>
  );
}
