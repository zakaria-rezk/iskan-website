"use client";
import { useEffect } from "react";

function revealInView() {
  const vh = window.innerHeight || document.documentElement.clientHeight;
  document.querySelectorAll("[data-reveal]:not(.is-in)").forEach((el) => {
    const r = el.getBoundingClientRect();
    if (r.top < vh * 0.96 && r.bottom > 0) el.classList.add("is-in");
  });
}

function revealAll() {
  document.querySelectorAll("[data-reveal]").forEach((el) => el.classList.add("is-in"));
}

export default function RevealInit() {
  useEffect(() => {
    const root = document.documentElement;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!("IntersectionObserver" in window) || reduce) {
      revealAll();
      root.classList.remove("reveal");
      return;
    }

    root.classList.add("reveal");

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        });
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.08 }
    );

    const bindAll = () => {
      document.querySelectorAll("[data-reveal]:not(.is-in)").forEach((el) => {
        if (el.dataset.revealBound) return;
        el.dataset.revealBound = "1";
        io.observe(el);
      });
      revealInView();
    };

    bindAll();

    // New content from client-side navigation, route changes or restored state
    const mo = new MutationObserver(bindAll);
    mo.observe(document.body, { childList: true, subtree: true });

    const onPageShow = (e) => {
      if (e.persisted) {
        // restored from bfcache: show everything, skip animations entirely
        root.classList.add("no-anim");
        revealAll();
      } else {
        bindAll();
      }
    };
    const onVisible = () => {
      if (document.visibilityState === "visible") bindAll();
    };

    window.addEventListener("pageshow", onPageShow);
    window.addEventListener("popstate", bindAll);
    window.addEventListener("load", bindAll);
    document.addEventListener("visibilitychange", onVisible);

    // safety net for anything the observer missed (anchor jumps, restored scroll)
    const timers = [250, 1200, 3000].map((ms) => setTimeout(revealInView, ms));

    return () => {
      io.disconnect();
      mo.disconnect();
      timers.forEach(clearTimeout);
      window.removeEventListener("pageshow", onPageShow);
      window.removeEventListener("popstate", bindAll);
      window.removeEventListener("load", bindAll);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, []);
  return null;
}
