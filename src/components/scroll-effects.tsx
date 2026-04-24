"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export function ScrollEffects() {
  const pathname = usePathname();

  useEffect(() => {
    let frame = 0;
    const root = document.documentElement;

    const update = () => {
      frame = 0;
      root.style.setProperty("--scroll-y", `${window.scrollY}px`);
    };

    const onScroll = () => {
      if (frame === 0) {
        frame = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });

    const revealElements = Array.from(document.querySelectorAll<HTMLElement>(".fade-up"));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.18,
        rootMargin: "0px 0px -10% 0px",
      },
    );

    revealElements.forEach((element) => {
      const top = element.getBoundingClientRect().top;
      if (top < window.innerHeight * 0.9) {
        element.classList.add("is-visible");
      } else {
        element.classList.remove("is-visible");
        observer.observe(element);
      }
    });

    return () => {
      if (frame !== 0) {
        window.cancelAnimationFrame(frame);
      }
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [pathname]);

  return null;
}
