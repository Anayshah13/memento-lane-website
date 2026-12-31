"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type MouseEvent, type PointerEvent } from "react";
import type { Piece } from "../../lib/printed";
import { CloseIcon } from "./Icons";
import { OrderButton } from "./OrderPanel";
import css from "./PhotoPopup.module.css";

const MAX = 4;
/** How far one tap zooms in. */
const TAP = 2.5;
const REST = { scale: 1, x: 0, y: 0 };

/** The photo in the popup. Tap, pinch, use the buttons or Ctrl + wheel to zoom, then drag to move around. */
function ZoomPhoto({ piece, onOrder }: { piece: Piece; onOrder: () => void }) {
  const frame = useRef<HTMLDivElement>(null);
  const fingers = useRef(new Map<number, { x: number; y: number }>());
  const dragged = useRef(false);
  const [view, setView] = useState(REST);
  const [moving, setMoving] = useState(false);

  /** Scales by `factor` around a point on screen, and slides by dx, dy. The photo always covers its frame. */
  function change(factor: number, point?: { x: number; y: number }, dx = 0, dy = 0) {
    const box = frame.current?.getBoundingClientRect();
    if (!box) return;
    const px = point ? point.x - box.left - box.width / 2 : 0;
    const py = point ? point.y - box.top - box.height / 2 : 0;
    setView((v) => {
      const scale = Math.min(MAX, Math.max(1, v.scale * factor));
      const ratio = scale / v.scale;
      const limit = (value: number, size: number) => {
        const most = ((scale - 1) * size) / 2;
        return Math.min(most, Math.max(-most, value));
      };
      return {
        scale,
        x: limit(px - (px - v.x) * ratio + dx, box.width),
        y: limit(py - (py - v.y) * ratio + dy, box.height),
      };
    });
  }

  // React's own wheel listener is passive, and Ctrl + wheel would zoom the whole page. A plain wheel still scrolls it.
  useEffect(() => {
    const el = frame.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      if (!e.ctrlKey) return;
      e.preventDefault();
      change(Math.exp(-Math.max(-50, Math.min(50, e.deltaY)) * 0.01), { x: e.clientX, y: e.clientY });
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, []);

  function onPointerDown(e: PointerEvent<HTMLDivElement>) {
    if (e.button !== 0) return;
    if (!fingers.current.size) dragged.current = false;
    fingers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    e.currentTarget.setPointerCapture(e.pointerId);
  }

  function onPointerMove(e: PointerEvent<HTMLDivElement>) {
    const last = fingers.current.get(e.pointerId);
    if (!last) return;
    const now = { x: e.clientX, y: e.clientY };
    const other = [...fingers.current].find(([id]) => id !== e.pointerId)?.[1];
    // Ignore the tiny wobble of a tap
    if (!other && !dragged.current && Math.hypot(now.x - last.x, now.y - last.y) < 5) return;
    dragged.current = true;
    setMoving(true);
    fingers.current.set(e.pointerId, now);
    if (other) {
      const factor = Math.hypot(now.x - other.x, now.y - other.y) / Math.max(1, Math.hypot(last.x - other.x, last.y - other.y));
      change(factor, { x: (now.x + other.x) / 2, y: (now.y + other.y) / 2 }, (now.x - last.x) / 2, (now.y - last.y) / 2);
    } else {
      change(1, undefined, now.x - last.x, now.y - last.y);
    }
  }

  function onPointerEnd(e: PointerEvent<HTMLDivElement>) {
    fingers.current.delete(e.pointerId);
    if (!fingers.current.size) setMoving(false);
  }

  function onClick(e: MouseEvent) {
    if (dragged.current) return;
    if (view.scale > 1) setView(REST);
    else change(TAP, { x: e.clientX, y: e.clientY });
  }

  const zoomed = view.scale > 1;
  const round = "btn-press inline-flex h-11 w-11 items-center justify-center rounded-full bg-white text-[1.5rem] leading-none text-graphite disabled:opacity-45";

  return (
    <>
      <div
        ref={frame}
        className={css.frame}
        data-long={piece.long}
        data-zoomed={zoomed}
        style={piece.tint ? { backgroundColor: piece.tint } : undefined}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerEnd}
        onPointerCancel={onPointerEnd}
        onClick={onClick}
      >
        <Image
          src={piece.src}
          alt={piece.alt}
          fill
          unoptimized
          draggable={false}
          className={piece.tint ? "object-contain p-[7%]" : "object-cover"}
          style={{
            transform: `translate(${view.x}px, ${view.y}px) scale(${view.scale})`,
            transition: moving ? "none" : undefined,
          }}
        />
      </div>
      <div className="mt-3 flex items-center justify-between gap-3">
        <OrderButton
          idea={piece.idea}
          onClick={onOrder}
          className="btn-press inline-flex h-11 items-center whitespace-nowrap rounded-full bg-dusty-rose-dark px-5 text-[15px] font-semibold text-white hover:bg-[#8f4c56]"
        >
          Order one like this
        </OrderButton>
        <div className="flex gap-2">
          <button type="button" aria-label="Zoom out" disabled={!zoomed} onClick={() => change(1 / 1.5)} className={round}>
            &minus;
          </button>
          <button type="button" aria-label="Zoom in" disabled={view.scale >= MAX} onClick={() => change(1.5)} className={round}>
            +
          </button>
        </div>
      </div>
    </>
  );
}

/** A photo over the blurred page. The page behind still scrolls, on purpose. */
export function PhotoPopup({ request, onClose }: { request: { piece: Piece; count: number } | null; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const close = () => dialog.current?.close();

  useEffect(() => {
    if (request && !dialog.current?.open) dialog.current?.showModal();
  }, [request]);

  return (
    <dialog
      ref={dialog}
      aria-labelledby="photo-popup-title"
      className={css.popup}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      {request && (
        <div>
          <div className="mb-3 flex items-center justify-between gap-4">
            <h3 id="photo-popup-title" className="font-display text-[1.5rem] font-semibold leading-tight">
              {request.piece.title}
            </h3>
            <button
              type="button"
              onClick={close}
              aria-label="Close photo"
              className="btn-press inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-graphite"
            >
              <CloseIcon className="h-5 w-5" />
            </button>
          </div>
          <ZoomPhoto key={request.count} piece={request.piece} onOrder={close} />
        </div>
      )}
    </dialog>
  );
}
