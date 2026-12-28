import type { CSSProperties, ReactNode } from "react";
import { PROCESS_STEPS } from "../../lib/brand";
import { GiftMark } from "./GiftMark";

const ART: ReactNode[] = [
  // A message with a heart
  <svg key="idea" viewBox="0 0 120 100" className="h-full" aria-hidden="true">
    <path d="M18 8h84a12 12 0 0 1 12 12v42a12 12 0 0 1-12 12H56L34 94V74H18A12 12 0 0 1 6 62V20A12 12 0 0 1 18 8Z" fill="#81B9A6" />
    <path d="M60 62C38 48 33 38 37 29c5-9 18-9 23 2 5-11 18-11 23-2 4 9-1 19-23 33Z" fill="#FFFAF8" />
  </svg>,
  // A sketch of a letter, with a pencil
  <svg key="design" viewBox="0 0 120 100" className="h-full" aria-hidden="true">
    <rect x="12" y="6" width="80" height="88" rx="8" fill="#FFF3EA" stroke="#E3BAC0" strokeWidth="4" />
    <text x="51" y="74" textAnchor="middle" fontSize="68" fontWeight="700" fill="none" stroke="#C97E87" strokeWidth="3" strokeDasharray="6 5" style={{ fontFamily: "var(--font-display)" }}>
      A
    </text>
    <g transform="rotate(38 92 56)">
      <rect x="84" y="14" width="17" height="54" fill="#E8A26B" />
      <rect x="84" y="4" width="17" height="12" rx="5" fill="#C97E87" />
      <path d="M84 68h17l-8.500 19Z" fill="#F6E3D6" />
      <path d="M89 79h7l-3.500 8Z" fill="#2c2c2c" />
    </g>
  </svg>,
  // The printer, part way through a letter
  <svg key="print" viewBox="0 0 120 100" className="h-full" aria-hidden="true">
    <path d="M16 6h88a8 8 0 0 1 8 8v72a8 8 0 0 1-8 8H16a8 8 0 0 1-8-8V14a8 8 0 0 1 8-8Z" fill="#5E8F80" />
    <rect x="20" y="18" width="80" height="60" rx="4" fill="#E4F1EC" />
    <rect x="20" y="27" width="80" height="6" fill="#9FB8AF" />
    <path d="M52 22h20v14l-7 9h-6l-7-9Z" fill="#2c2c2c" />
    <path d="M42 74h12V60h16v14h12V48H42Z" fill="#C9694D" />
    <path d="M42 67h12M70 67h12M42 60h40M42 54h40" stroke="#8A412C" strokeWidth="1.5" opacity="0.5" />
    <rect x="28" y="74" width="64" height="5" rx="2" fill="#2c2c2c" />
  </svg>,
  <GiftMark key="gift" className="h-full w-auto" />,
];

const TILT = [-2.5, 1.8, -1.4, 2.6];

export function HowItWorks() {
  return (
    <section id="process" className="gingham pb-14 pt-20">
      <div className="mx-auto max-w-[1560px] px-5 sm:px-8">
        <h2 className="section-title text-center">How It Works</h2>

        <div className="relative mt-8 lg:mt-6">
          {/* The string the tags hang from */}
          <svg viewBox="0 0 1160 60" preserveAspectRatio="none" className="absolute -inset-x-8 top-0 hidden h-[60px] w-[calc(100%+4rem)] lg:block" aria-hidden="true">
            <path data-m="string" pathLength={1} d="M-10 4C250 58 910 58 1170 4" fill="none" stroke="#B85D43" strokeWidth="3.5" />
          </svg>

          <ol data-m="tags" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8 xl:gap-10">
            {PROCESS_STEPS.map((step, i) => (
              <li key={step.title} className={i === 1 || i === 2 ? "lg:pt-[68px]" : "lg:pt-[58px]"}>
                  <div
                    className="gift-tag relative flex h-full items-center gap-5 rounded-3xl bg-linen p-5 shadow-[0_16px_30px_-18px_rgba(120,60,70,0.5)] lg:flex-col lg:gap-0 lg:rounded-t-[56px] lg:px-7 lg:pb-10 lg:pt-16 lg:text-center"
                    style={{ "--r": `${TILT[i]}deg` } as CSSProperties}
                  >
                    <span aria-hidden="true" className="absolute left-1/2 top-4 hidden h-5 w-5 -translate-x-1/2 rounded-full border-[4px] border-terracotta bg-[#fdf3ee] lg:block" />
                    <span aria-hidden="true" className={`absolute left-1/2 hidden w-[3.5px] -translate-x-1/2 bg-terracotta lg:block ${i === 1 || i === 2 ? "-top-[27px] h-[45px]" : "-top-[36px] h-[54px]"}`} />
                    <div className="flex h-20 w-24 shrink-0 items-center justify-center lg:h-36 lg:w-full">{ART[i]}</div>
                    <div>
                      <h3 className="font-display text-[1.3rem] font-semibold leading-tight lg:mt-7 lg:text-[1.75rem]">{step.title}</h3>
                      <p className="mt-1.5 text-[15px] leading-normal text-graphite-soft lg:text-[17px]">{step.description}</p>
                    </div>
                  </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
