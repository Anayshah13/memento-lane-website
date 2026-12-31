import { GiftMark } from "./GiftMark";
import { OrderButton } from "./OrderPanel";
import { SectionLink } from "./SectionLink";
import { Blob } from "./Blob";
import { HeroStage, type StageItem } from "./HeroStage";

/** Real pieces we have printed, back row first. */
const STAGE: StageItem[] = [
  { src: "topper-ishaan", alt: "Navy cake topper reading Ishaan 25, Happy Birthday", w: 669, h: 853, x: "32%", b: "9%", size: 55, r: -4, m: { x: "16%", b: "62%", size: 28 } },
  { src: "sagittarius", alt: "Purple Sagittarius medallion", w: 323, h: 448, x: "71%", b: "21%", size: 38, r: 6, m: { x: "85%", b: "65%", size: 23 } },
  { src: "topper-rupal", alt: "Round blue cake topper with a ballerina, reading Happy 50th Rupal", w: 574, h: 940, x: "91.5%", b: "5%", size: 68, r: 3, m: { x: "90%", b: "20%", size: 22 } },
  { src: "taurus", alt: "Slate Taurus medallion with a yellow bull", w: 384, h: 427, x: "78%", b: "9%", size: 34, r: -6, m: { x: "86%", b: "42%", size: 21 } },
  { src: "topper-ijia", alt: "Cake topper reading Happy 16th Birthday, Dear Ijia", w: 900, h: 883, x: "50%", b: "4%", size: 68, m: { x: "52%", b: "42%", size: 45 } },
  { src: "emblem-anay", alt: "Letter A emblem with the name Anay across it", w: 715, h: 728, x: "10%", b: "3%", size: 51, r: -2, m: { x: "17%", b: "26%", size: 28 } },
  { src: "sweater-anay", alt: "Red Christmas sweater ornament with the name Anay", w: 616, h: 616, x: "21.5%", b: "2%", size: 34, r: 4, m: { x: "39%", b: "5%", size: 22 } },
  { src: "octopus", alt: "Green jointed octopus toy", w: 865, h: 669, x: "65%", b: "2%", size: 37, m: { x: "64%", b: "21%", size: 21 } },
  { src: "cube", alt: "Yellow folding fidget cube", w: 534, h: 541, x: "73.5%", b: "2%", size: 19, m: { x: "41%", b: "29%", size: 11 } },
  { src: "keychain-ishaan", alt: "Orange name keychain reading Ishaan", w: 690, h: 203, x: "39%", b: "2%", size: 12, r: 3, m: { x: "15%", b: "10%", size: 6 } },
  { src: "bear", alt: "Orange knit-look bear with a white scarf", w: 332, h: 375, x: "84.5%", b: "2%", size: 32, m: { x: "65%", b: "3%", size: 17 } },
];

export function Hero() {
  return (
    <section data-m="hero" className="graffiti graffiti-hero relative flex h-svh max-h-[1180px] min-h-[660px] md:min-h-[540px] flex-col overflow-hidden bg-blush-bg">
      <div data-m="hero-blob" className="absolute -left-28 top-[16%] w-64 sm:-left-20 sm:w-[23vw] sm:max-w-[380px]">
        <Blob shape={3} color="#E9BDC3" className="blob-in w-full" />
      </div>
      <div data-m="hero-blob" className="absolute -right-24 -top-10 w-64 sm:-right-14 sm:-top-14 sm:w-[25vw] sm:max-w-[420px]">
        <Blob shape={1} color="#B5DBD0" className="blob-in w-full" />
      </div>
      <div data-m="hero-blob" className="absolute right-[5%] top-[41%] hidden w-[12vw] max-w-[200px] md:block">
        <Blob shape={6} color="#EADCD1" className="blob-in w-full" />
      </div>

      <div className="relative z-10 mx-auto flex flex-col items-center px-5 pt-[clamp(120px,20.5svh,250px)] text-center lg:pt-[calc(clamp(120px,20.5svh,250px)+20px)]">
        <h1 aria-label="Memento Lane" className="flex items-center gap-2 sm:gap-4">
          <GiftMark className="mark-in h-[clamp(2.6rem,min(15.2vw,13svh),8.3rem)] w-auto shrink-0" />
          <span aria-hidden="true" className="font-display text-[clamp(1.8rem,min(10vw,12svh),7.5rem)] font-semibold leading-none tracking-[-0.035em]">
            <Letters text="Memento" className="text-graphite" />
            <Letters text="Lane" from={7} className="text-terracotta" />
          </span>
        </h1>
        <p className="hero-rise hero-rise-2 mt-4 max-w-[30ch] text-balance text-[1.3rem] font-medium leading-snug text-graphite sm:max-w-none sm:text-[1.7rem]">
          Your names, dates and faces, 3D‑printed into gifts.
        </p>
        <div className="hero-rise hero-rise-3 mt-6 flex items-center gap-2.5">
          <OrderButton className="btn-press inline-flex h-13 items-center rounded-full bg-dusty-rose-dark px-6 text-[15px] font-semibold text-white hover:bg-[#8f4c56] sm:px-8 sm:text-[16px]">
            Start an order
          </OrderButton>
          <SectionLink
            to="gift-ideas"
            className="btn-press inline-flex h-13 items-center rounded-full border-2 border-dusty-rose-dark bg-linen px-6 text-[15px] font-semibold text-graphite hover:bg-white sm:px-8 sm:text-[16px]"
          >
            What We Make
          </SectionLink>
        </div>
      </div>

      <div className="relative mt-3 min-h-0 flex-1">
        <HeroStage items={STAGE} />
      </div>
    </section>
  );
}

/** Letters hop in one after another. Plain CSS, so the name shows before any script loads. */
function Letters({ text, from = 0, className }: { text: string; from?: number; className: string }) {
  return (
    <span className={className}>
      {[...text].map((letter, i) => (
        <span key={i} className="letter-in" style={{ animationDelay: `${120 + (from + i) * 38}ms` }}>
          {letter}
        </span>
      ))}
    </span>
  );
}
