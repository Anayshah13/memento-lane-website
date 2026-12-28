"use client";

import { useReducedMotion } from "motion/react";
import * as m from "motion/react-m";
import { useState } from "react";
import { FAQS } from "../../lib/brand";
import { ChevronDownIcon } from "./Icons";
import { Bear } from "./ProductArt";
import { Blob } from "./Blob";

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const reduced = useReducedMotion();

  return (
    <section id="faq" className="flex items-center overflow-hidden bg-[#DCEDE7] py-8 md:min-h-[80svh] md:py-8">
      <div className="mx-auto grid w-full max-w-[1160px] items-center 2xl:max-w-[1380px] gap-5 px-5 sm:px-8 md:grid-cols-12 md:gap-12">
        <div className="flex items-center justify-between md:order-2 md:col-span-5 md:flex-col md:justify-center">
          <h2 className="section-title">FAQs</h2>
          <div className="relative w-24 md:mt-[3svh] md:w-[clamp(200px,41svh,400px)]">
            <Blob pop shape={5} color="#F3CDD2" className="absolute -inset-[24%] w-[148%] max-w-none" />
            <div data-m="bear" className="relative">
              <Bear className="w-full" />
            </div>
          </div>
        </div>

        <div data-m="faq" className="space-y-2.5 md:order-1 md:space-y-[1.4svh] md:col-span-7">
          {FAQS.map((item, i) => {
            const isOpen = openIndex === i;
            return (
              <div key={item.question} className="rounded-3xl bg-linen">
                <h3>
                  <button
                    type="button"
                    id={`faq-q-${i}`}
                    onClick={() => setOpenIndex(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-a-${i}`}
                    className="flex min-h-[60px] w-full md:min-h-[clamp(56px,8.8svh,96px)] items-center justify-between gap-4 rounded-3xl px-5 py-3 text-left font-display text-[1.15rem] font-semibold leading-snug sm:px-6 sm:text-[1.25rem] 2xl:text-[1.5rem]"
                  >
                    {item.question}
                    <ChevronDownIcon className={`h-5 w-5 shrink-0 transition-transform duration-250 ${isOpen ? "rotate-180" : ""}`} />
                  </button>
                </h3>
                <m.div
                  id={`faq-a-${i}`}
                  role="region"
                  aria-labelledby={`faq-q-${i}`}
                  inert={!isOpen}
                  initial={false}
                  animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
                  transition={reduced ? { duration: 0 } : { type: "spring", duration: 0.45, bounce: 0.12 }}
                  className="overflow-hidden"
                >
                  <p className="max-w-[58ch] px-5 pb-5 text-[15.5px] leading-relaxed text-graphite-soft sm:px-6 2xl:text-[1.1rem]">{item.answer}</p>
                </m.div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
