import Image from "next/image";
import { BRAND } from "../../lib/brand";
import { Blob } from "./Blob";

export function WhoWeAre() {
  return (
    <section id="about" className="overflow-hidden bg-linen py-20 sm:py-24">
      <div className="mx-auto grid max-w-[1160px] items-center gap-14 px-5 sm:px-8 md:grid-cols-2 md:gap-16">
        <div>
          <h2 className="section-title">Who We Are</h2>
          <div data-m="rise" className="mt-6 max-w-[48ch] space-y-4 text-[17px] leading-relaxed text-graphite-soft">
            <p>We&apos;re a small family business in {BRAND.location}, making 3D‑printed gifts around the names, dates and people you love.</p>
            <p>
              There&apos;s no cart and no checkout here. Call or WhatsApp us and you&apos;ll talk to Mom, who looks after every order herself, from your first idea to the final
              details.
            </p>
          </div>
        </div>

        <div className="relative mx-auto aspect-square w-full max-w-[420px]">
          <Blob pop shape={8} color="#F3CDD2" className="absolute inset-0 h-full w-full" />
          <div data-m="toss" className="absolute left-[8%] top-[7%] w-[60%]">
            <Image
              src="/cutouts/topper-ishaan.webp"
              alt="Navy cake topper we made, reading Ishaan 25, Happy Birthday"
              width={669}
              height={853}
              sizes="(max-width: 767px) 60vw, 270px"
              className="h-auto w-full -rotate-4 drop-shadow-lg"
            />
          </div>
          <div data-m="toss" className="absolute bottom-[5%] right-[3%] w-[46%]">
            <Image
              src="/cutouts/emblem-anay.webp"
              alt="Letter A emblem we made, with the name Anay across it"
              width={715}
              height={728}
              sizes="(max-width: 767px) 45vw, 200px"
              className="h-auto w-full rotate-3 drop-shadow-lg"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
