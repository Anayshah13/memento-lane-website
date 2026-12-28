import Image from "next/image";
import { GIFT_IDEAS } from "../../lib/brand";
import { OrderButton } from "./OrderPanel";

const SHOWN = GIFT_IDEAS.slice(0, 6);
const MORE = GIFT_IDEAS.slice(6);

/**
 * Concept pictures of pieces we can personalise. Swap in real photos as they get printed.
 * Wide screens: title and "+ more" on the left, cards on the right. Smaller screens stack.
 */
export function GiftIdeas() {
  return (
    <section id="ideas" className="bg-linen pb-7 pt-[84px] lg:flex lg:min-h-[min(100svh,calc(51vw+164px),1124px)] lg:items-center lg:pb-10">
      <div className="mx-auto max-w-[1800px] px-5 sm:px-8 lg:grid lg:w-fit lg:grid-cols-[minmax(0,25rem)_auto] lg:gap-x-[clamp(40px,7vw,120px)]">
        <div className="lg:col-start-1 lg:row-start-1 lg:self-end">
          <h2 className="section-title text-center text-balance max-md:text-[2.1rem]! lg:text-left lg:text-[clamp(2.3rem,3.9vw,4rem)]!">
            Change The Name, Face Or Size
          </h2>
          <p className="mt-2 text-center text-[15px] leading-snug text-graphite-soft md:text-[1.05rem] lg:mt-4 lg:text-left lg:text-[1.05rem]">
            Design previews, made with your own details.
          </p>
        </div>

        <ul data-m="ideas" className="fit-grid fit-ideas mt-4 md:mt-6 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:mt-0">
          {SHOWN.map((item) => (
            <li key={item.src}>
                <OrderButton
                  idea={item.idea}
                  label={`Order ${item.title.toLowerCase()}: ${item.change}`}
                  className="group flex w-full flex-col items-center rounded-3xl text-center lg:flex-row lg:gap-4 lg:text-left"
                >
                  <span className="block h-[var(--cell)] w-[var(--cell)] shrink-0 overflow-hidden rounded-3xl">
                    <Image
                      src={`/ideas/${item.src}.webp`}
                      alt=""
                      width={900}
                      height={900}
                      sizes="(max-width: 767px) 210px, 400px"
                      className="media-zoom h-auto w-full"
                    />
                  </span>
                  <span className="mt-1.5 block lg:mt-0">
                    <span className="block font-display text-[1.05rem] font-semibold leading-tight md:text-[1.3rem] lg:text-[1.15rem]">
                      {item.title}
                    </span>
                    <span className="hidden text-balance text-[14px] leading-snug text-graphite-soft md:block lg:mt-1 lg:text-[13.5px]">{item.change}</span>
                  </span>
                </OrderButton>
            </li>
          ))}
        </ul>

        <OrderButton
          idea="I'd like "
          label="More: whatever you like, just ask"
          className="btn-press mx-auto mt-5 flex w-fit items-center gap-3 rounded-full bg-blush-deep p-1.5 pr-6 text-left md:mt-7 lg:col-start-1 lg:row-start-2 lg:mx-0 lg:mt-8 lg:self-start"
        >
          <span className="flex shrink-0 items-center">
            <span
              aria-hidden="true"
              className="relative z-10 inline-flex h-12 w-12 items-center justify-center rounded-full border-2 border-linen bg-dusty-rose-dark text-white"
            >
              <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                <path d="M12 5v14M5 12h14" />
              </svg>
            </span>
            {MORE.map((item) => (
              <Image
                key={item.src}
                src={`/ideas/${item.src}.webp`}
                alt=""
                width={96}
                height={96}
                className="-ml-2.5 h-12 w-12 rounded-full border-2 border-linen object-cover"
              />
            ))}
          </span>
          <span>
            <span className="block font-display text-[1.1rem] font-semibold leading-tight md:text-[1.25rem]">More</span>
            <span className="block text-balance text-[14px] leading-snug text-graphite-soft">Whatever you like, just ask</span>
          </span>
        </OrderButton>
      </div>
    </section>
  );
}
