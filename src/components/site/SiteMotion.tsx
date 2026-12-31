"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { MorphSVGPlugin } from "gsap/MorphSVGPlugin";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { BLOB_PATHS } from "./blobPaths";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText, MorphSVGPlugin);

const all = (selector: string) => gsap.utils.toArray<HTMLElement>(selector);
const once = (trigger: Element, start = "top 80%") => ({ trigger, start, once: true });

/**
 * Entrance and scroll motion for the homepage and the info pages. Sections stay plain markup and opt in with
 * `data-m`. Hidden states use opacity only, so everything stays reachable by keyboard.
 */
export function SiteMotion() {
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      hero();
      marquee();
      titles();
      products();
      ideas();
      faq();
      process();
      shared();
    });
  });
  return null;
}

function hero() {
  const section = document.querySelector<HTMLElement>("[data-m=hero]");
  if (!section) return;
  const pieces = all(".stage-drop");

  // Printed pieces drop onto the shelf, back row first, and squash as they land
  const drop = gsap.timeline({ delay: 0.15 });
  pieces.forEach((piece, i) => {
    const at = i * 0.085;
    drop
      .fromTo(
        piece,
        { autoAlpha: 0, y: -260, rotation: i % 2 ? 16 : -16, transformOrigin: "50% 100%" },
        { autoAlpha: 1, y: 0, rotation: 0, duration: 0.55, ease: "power2.in" },
        at,
      )
      .to(piece, { scaleY: 0.9, scaleX: 1.07, duration: 0.09, ease: "power1.out" }, at + 0.55)
      .to(piece, { scaleY: 1, scaleX: 1, duration: 0.75, ease: "elastic.out(1.1, 0.42)" }, at + 0.64);
  });

  // Blobs slowly change shape
  const morphs = all("[data-m=hero-blob] path").map((path, i) => {
    const morph = gsap.to(path, { morphSVG: BLOB_PATHS[[5, 6, 2][i % 3]], duration: 1, ease: "none", paused: true });
    return gsap.to(morph, { progress: 0.5, duration: 5 + i * 1.3, ease: "sine.inOut", yoyo: true, repeat: -1 });
  });

  ScrollTrigger.create({
    trigger: section,
    start: "top bottom",
    end: "bottom top",
    onToggle: ({ isActive }) => morphs.forEach((tween) => tween.paused(!isActive)),
  });

  all("[data-m=hero-blob]").forEach((blob, i) => {
    gsap.to(blob, {
      y: [150, 220, 90][i % 3],
      rotation: [14, -12, 24][i % 3],
      ease: "none",
      scrollTrigger: { trigger: section, start: "top top", end: "bottom top", scrub: 0.6 },
    });
  });
}

/** The tape runs faster while the page is being scrolled. */
function marquee() {
  const track = document.querySelector(".marquee-track");
  const run = track?.getAnimations()[0];
  if (!track || !run) return;
  const speed = { rate: 1 };
  const apply = () => run.updatePlaybackRate(speed.rate);
  ScrollTrigger.create({
    trigger: track,
    start: "top bottom",
    end: "bottom top",
    onUpdate: (self) => {
      speed.rate = Math.max(speed.rate, gsap.utils.clamp(1, 5, Math.abs(self.getVelocity()) / 450));
      gsap.to(speed, { rate: 1, duration: 1.2, ease: "power2.out", overwrite: true, onUpdate: apply });
    },
  });
}

function titles() {
  all(".section-title").forEach((title) => {
    const split = SplitText.create(title, { type: "words" });
    gsap.from(split.words, {
      yPercent: 70,
      rotation: 7,
      opacity: 0,
      transformOrigin: "0% 100%",
      duration: 0.8,
      stagger: 0.08,
      ease: "back.out(1.7)",
      scrollTrigger: once(title, "top 88%"),
      onComplete: () => split.revert(),
    });
  });
}

/** Each blob lands like a drop of colour, then its product pops out of it. */
function products() {
  const grid = document.querySelector("[data-m=products]");
  if (!grid) return;
  const stagger = { each: 0.07 };
  gsap
    .timeline({ scrollTrigger: once(grid, "top 78%") })
    .from(grid.querySelectorAll("[data-m=product-blob]"), { scale: 0, rotation: -70, duration: 0.8, ease: "back.out(1.5)", stagger })
    .from(grid.querySelectorAll("[data-m=product]"), { y: 46, scale: 0.4, opacity: 0, duration: 0.75, ease: "back.out(2)", stagger }, 0.2)
    .from(grid.querySelectorAll("[data-m=product-name]"), { y: 12, opacity: 0, duration: 0.45, ease: "power2.out", stagger }, 0.4);
}

/** Pictures are dealt onto the page like photos. */
function ideas() {
  all("[data-m=ideas]").forEach((grid) => {
    gsap.from(grid.children, {
      y: 110,
      rotation: (i) => (i % 2 ? 9 : -9),
      scale: 0.86,
      opacity: 0,
      duration: 0.85,
      ease: "back.out(1.35)",
      stagger: 0.08,
      scrollTrigger: once(grid, "top 78%"),
    });
  });
}

function faq() {
  const list = document.querySelector("[data-m=faq]");
  if (!list) return;
  gsap.from(list.children, {
    x: -70,
    opacity: 0,
    duration: 0.65,
    ease: "power3.out",
    stagger: 0.07,
    scrollTrigger: once(list),
  });
  const bear = document.querySelector("[data-m=bear]");
  if (bear) {
    gsap.from(bear, {
      yPercent: 45,
      scale: 0.5,
      rotation: -14,
      opacity: 0,
      transformOrigin: "50% 100%",
      duration: 1.1,
      delay: 0.15,
      ease: "elastic.out(1, 0.6)",
      scrollTrigger: once(bear, "top 88%"),
    });
  }
}

/** The string is drawn across, then the tags drop from it and swing to rest. */
function process() {
  const list = document.querySelector("[data-m=tags]");
  const string = document.querySelector("[data-m=string]");
  if (!list) return;
  const tl = gsap.timeline({ scrollTrigger: once(list, "top 78%") });
  if (string) {
    tl.fromTo(
      string,
      { strokeDasharray: 1, strokeDashoffset: 1 },
      { strokeDashoffset: 0, duration: 0.9, ease: "power2.inOut", clearProps: "strokeDasharray,strokeDashoffset" },
    );
  }
  tl.from(list.children, { opacity: 0, duration: 0.25, stagger: 0.13 }, 0.2).from(
    list.children,
    {
      y: -50,
      rotation: (i) => (i % 2 ? -13 : 13),
      transformOrigin: "50% 0%",
      duration: 1.7,
      ease: "elastic.out(1, 0.38)",
      stagger: 0.13,
    },
    0.2,
  );
}

/** Small moves used by several sections. */
function shared() {
  all("[data-m=blob]").forEach((blob) => {
    gsap.from(blob, { scale: 0.3, rotation: -50, opacity: 0, duration: 1.1, ease: "back.out(1.4)", scrollTrigger: once(blob, "top 85%") });
  });
  all("[data-m=rise]").forEach((el) => {
    gsap.from(el, { y: 44, opacity: 0, duration: 0.8, ease: "power3.out", scrollTrigger: once(el, "top 86%") });
  });
  all("[data-m=list]").forEach((list) => {
    gsap.from(list.children, { x: -40, opacity: 0, duration: 0.6, ease: "power3.out", stagger: 0.09, scrollTrigger: once(list, "top 86%") });
  });
  all("[data-m=toss]").forEach((el, i) => {
    gsap.from(el, {
      y: -120,
      rotation: i % 2 ? 28 : -28,
      opacity: 0,
      duration: 1,
      delay: 0.25 + i * 0.18,
      ease: "back.out(1.6)",
      scrollTrigger: once(el.parentElement ?? el, "top 75%"),
    });
  });
}
