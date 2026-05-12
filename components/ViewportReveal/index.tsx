"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

const revealSelector = ".motion-enter, .motion-enter-scale";

const revealVisibleElements = () => {
  if (typeof window === "undefined") return;

  const elements = Array.from(
    document.querySelectorAll<HTMLElement>(revealSelector),
  );

  if (!("IntersectionObserver" in window)) {
    elements.forEach((element) => element.classList.add("motion-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        entry.target.classList.add("motion-visible");
        observer.unobserve(entry.target);
      });
    },
    {
      rootMargin: "0px 0px -8% 0px",
      threshold: 0.12,
    },
  );

  elements.forEach((element) => {
    if (element.classList.contains("motion-visible")) return;
    observer.observe(element);
  });

  return observer;
};

export default function ViewportReveal() {
  const pathname = usePathname();

  useEffect(() => {
    let observer: IntersectionObserver | undefined;
    let frame = 0;

    const connect = () => {
      observer?.disconnect();
      observer = revealVisibleElements() || undefined;
    };

    frame = window.requestAnimationFrame(connect);

    const mutationObserver = new MutationObserver(() => {
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(connect);
    });

    mutationObserver.observe(document.body, {
      childList: true,
      subtree: true,
    });

    return () => {
      window.cancelAnimationFrame(frame);
      observer?.disconnect();
      mutationObserver.disconnect();
    };
  }, [pathname]);

  return null;
}
