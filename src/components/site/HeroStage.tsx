import Image from "next/image";
import type { CSSProperties } from "react";

export type StageItem = {
  src: string;
  alt: string;
  w: number;
  h: number;
  /** x and bottom offset, height in % of the stage, rotation. `m` overrides for phones. */
  x: string;
  b: string;
  size: number;
  r?: number;
  m?: { x: string; b: string; size: number };
};

/** The shelf of printed pieces. SiteMotion drops them in once, then they stay put. */
export function HeroStage({ items }: { items: StageItem[] }) {
  return (
    <div className="stage absolute inset-0 mx-auto max-w-[1640px]">
      {items.map((item) => (
        <Piece key={item.src} item={item} />
      ))}
    </div>
  );
}

function Piece({ item }: { item: StageItem }) {
  return (
    <span
      className="stage-item"
      style={
        {
          aspectRatio: `${item.w} / ${item.h}`,
          "--x": item.x,
          "--b": item.b,
          "--h": item.size,
          "--r": `${item.r ?? 0}deg`,
          "--mx": item.m?.x,
          "--mb": item.m?.b,
          "--mh": item.m?.size,
        } as CSSProperties
      }
    >
      <span className="stage-drop block h-full w-full">
        <Image
          src={`/cutouts/${item.src}.webp`}
          alt={item.alt}
          width={item.w}
          height={item.h}
          sizes="(max-width: 767px) 50vw, 340px"
          loading="eager"
          className="stage-img"
        />
      </span>
    </span>
  );
}
