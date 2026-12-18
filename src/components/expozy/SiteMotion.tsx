"use client";

import { useEffect } from "react";

// Animate individual transform properties so a print keeps its authored angle.
const entrances: Record<string, Keyframe[]> = {
  ink: [{ opacity: .35, translate: "0 9px" }, { opacity: 1, translate: "0 0" }],
  print: [
    { opacity: .68, translate: "0 17px", clipPath: "inset(0 0 9% 0)" },
    { opacity: 1, translate: "0 0", clipPath: "inset(0)" },
  ],
  paper: [
    { opacity: .76, translate: "0 18px", rotate: "x 4deg" },
    { opacity: 1, translate: "0 0", rotate: "x 0deg" },
  ],
  label: [
    { translate: "0 14px", rotate: "2deg" },
    { translate: "0 0", rotate: "0deg" },
  ],
};

export default function SiteMotion() {
  useEffect(() => {
    const scope = document.querySelector<HTMLElement>(".expozy");
    if (!scope || !("IntersectionObserver" in window)) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const moving = new Set<Animation>();
    const observer = new IntersectionObserver((items) => {
      let stagger = 0;
      for (const item of items) {
        if (!item.isIntersecting) continue;
        observer.unobserve(item.target);
        if (reduce.matches) continue;
        const preset = (item.target as HTMLElement).dataset.reveal || "ink";
        const animation = item.target.animate(entrances[preset] ?? entrances.ink, {
          duration: preset === "ink" ? 510 : 850,
          delay: Math.min(stagger++, 3) * 55,
          easing: "cubic-bezier(.19,.79,.22,1)",
          fill: "backwards",
        });
        moving.add(animation);
        animation.onfinish = () => moving.delete(animation);
      }
    }, { threshold: .04 });

    for (const element of scope.querySelectorAll<HTMLElement>("[data-reveal]")) {
      const rect = element.getBoundingClientRect();
      if (rect.top >= window.innerHeight || rect.bottom <= 0 || rect.left >= window.innerWidth) observer.observe(element);
    }
    function cancelMotion() {
      if (reduce.matches) {
        for (const animation of moving) animation.cancel();
        moving.clear();
      }
    }
    reduce.addEventListener("change", cancelMotion);
    return () => {
      observer.disconnect();
      for (const animation of moving) animation.cancel();
      reduce.removeEventListener("change", cancelMotion);
    };
  }, []);

  return null;
}
