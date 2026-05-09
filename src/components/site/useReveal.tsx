import { useEffect } from "react";
import { useRouterState } from "@tanstack/react-router";

export function useReveal() {
  const location = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    if (typeof window === "undefined") return;
    const reveals = document.querySelectorAll<HTMLElement>(".reveal");
    const vh = window.innerHeight || 800;
    const inView = new Set<Element>();
    reveals.forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.top < vh && r.bottom > 0) {
        el.classList.add("is-in");
        inView.add(el);
      }
    });
    document.body.classList.add("js-ready");

    if (typeof IntersectionObserver === "undefined") {
      reveals.forEach((el) => el.classList.add("is-in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0, rootMargin: "0px" },
    );
    reveals.forEach((el) => {
      if (!inView.has(el)) io.observe(el);
    });
    return () => io.disconnect();
  }, [location]);
}
