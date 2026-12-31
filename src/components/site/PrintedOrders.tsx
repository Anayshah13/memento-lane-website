"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { Flip } from "gsap/Flip";
import Image from "next/image";
import { useRef, useState } from "react";
import { PRINTED } from "../../lib/printed";
import { OrderButton } from "./OrderPanel";
import css from "./PrintedOrders.module.css";

gsap.registerPlugin(useGSAP, Flip);

const FILTERS = [
  { id: "all", label: "All" },
  { id: "toppers", label: "Cake Toppers" },
  { id: "others", label: "Others" },
] as const;

type Filter = (typeof FILTERS)[number]["id"];

/** Every real piece on one screen. Picking a group makes its tiles fly together and grow. */
export function PrintedOrders() {
  const [filter, setFilter] = useState<Filter>("all");
  const wall = useRef<HTMLUListElement>(null);
  const before = useRef<Flip.FlipState | null>(null);

  function pick(next: Filter) {
    if (next === filter || !wall.current) return;
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const tiles = wall.current.children;
      Flip.killFlipsOf(tiles);
      gsap.killTweensOf(tiles);
      gsap.set(tiles, { clearProps: "all" });
      before.current = Flip.getState(tiles);
    }
    setFilter(next);
  }

  useGSAP(
    () => {
      if (!before.current) return;
      Flip.from(before.current, {
        duration: 0.7,
        ease: "power3.inOut",
        stagger: 0.015,
        scale: true,
        onEnter: (tiles) => gsap.fromTo(tiles, { opacity: 0, scale: 0.5 }, { opacity: 1, scale: 1, duration: 0.5, delay: 0.25, ease: "back.out(1.5)", clearProps: "all" }),
        onComplete: () => {
          if (wall.current) gsap.set(wall.current.children, { clearProps: "all" });
        },
      });
      before.current = null;
    },
    { dependencies: [filter] },
  );

  const layout = filter === "all" ? css.all : `${css.group} ${filter === "toppers" ? css.toppers : ""}`;

  return (
    <section id="orders" className={`${css.section} bg-blush-deep`}>
      <h2 className="section-title text-center">Fresh Off The Printer</h2>

      <div role="group" aria-label="Show" className="mt-4 flex gap-2">
        {FILTERS.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            aria-pressed={filter === id}
            onClick={() => pick(id)}
            className={`btn-press h-11 whitespace-nowrap rounded-full px-5 text-[0.9375rem] font-semibold ${
              filter === id ? "bg-dusty-rose-dark text-white" : "bg-linen text-graphite hover:bg-white"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className={css.space}>
        <ul ref={wall} data-m="ideas" className={`${css.wall} ${layout}`}>
          {PRINTED.map((item) => (
            <li
              key={item.src}
              hidden={filter !== "all" && filter !== item.group}
              className={`${css.tile} ${item.tint ? "" : css.photo} ${item.long ? css.long : ""} ${item.stretch ? css.stretch : ""}`}
            >
              <OrderButton idea={item.idea} label={`Order something like this: ${item.title}. ${item.alt}`} className={`group ${css.button}`}>
                <span className={css.picture} style={item.tint ? { backgroundColor: item.tint } : undefined}>
                  <Image
                    src={item.src}
                    alt=""
                    fill
                    sizes="(max-width: 767px) 46vw, 300px"
                    className={`media-zoom ${item.tint ? "object-contain p-[9%]" : "object-cover"}`}
                  />
                </span>
                <span className={css.caption}>{item.title}</span>
              </OrderButton>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
