"use client";

import { useEffect } from "react";

export default function OpeningMotion() {
  useEffect(() => {
    const opening = document.querySelector<HTMLElement>(".ex-opening");
    const hero = opening?.querySelector<HTMLElement>(".ex-hero");
    const collection = opening?.querySelector<HTMLElement>("#collections");
    const explore = opening?.querySelector<HTMLAnchorElement>(".ex-hero-collection-link");
    if (!opening || !hero || !collection || !explore) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let start = 0;
    let end = 1;
    let progress = -1;
    let frame = 0;
    let lastTime = 0;
    function paint(now: number) {
      frame = 0;
      if (motion.matches) return;
      const target = window.scrollY >= end - 2 ? 1 : Math.max(0, (window.scrollY - start) / (end - start));
      if (target === progress) return;
      const dt = Math.min(48, Math.max(8, now - lastTime));
      lastTime = now;
      const follow = target > 0 && target < 1 && progress >= 0 && Math.abs(target - progress) < .35;
      progress = follow && Math.abs(target - progress) > .0007
        ? progress + (target - progress) * (1 - Math.exp(-dt / 65)) : target;
      opening!.style.setProperty("--ex-turn", progress.toFixed(4));
      if (progress !== target) schedule();
    }
    function schedule() {
      if (!frame && !motion.matches) frame = requestAnimationFrame(paint);
    }
    function measure() {
      opening!.toggleAttribute("data-opening-motion", !motion.matches);
      if (motion.matches) {
        cancelAnimationFrame(frame);
        frame = 0;
        progress = -1;
        opening!.style.removeProperty("--ex-turn");
        return;
      }
      const margin = parseFloat(getComputedStyle(collection!).scrollMarginTop) || 0;
      start = hero!.getBoundingClientRect().top + scrollY - margin + Math.min(70, hero!.offsetHeight * .09);
      end = Math.max(start + 1, collection!.getBoundingClientRect().top + scrollY - margin);
      progress = -1;
      schedule();
    }

    function openCollection(event: MouseEvent) {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      if (location.hash !== "#collections") history.pushState(history.state, "", "#collections");
      collection!.focus({ preventScroll: true });
      collection!.scrollIntoView({ behavior: motion.matches ? "instant" : "smooth" });
    }
    const observer = new ResizeObserver(measure);
    observer.observe(hero);
    observer.observe(collection);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", measure);
    motion.addEventListener("change", measure);
    explore.addEventListener("click", openCollection);
    measure();
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", measure);
      motion.removeEventListener("change", measure);
      explore.removeEventListener("click", openCollection);
      opening.removeAttribute("data-opening-motion");
      opening.style.removeProperty("--ex-turn");
    };
  }, []);
  return null;
}
