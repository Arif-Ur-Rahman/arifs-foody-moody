import { useEffect, useState } from "react";

/**
 * Reports how far along the app is to being presentable, so the preloader can
 * cover exactly that and no longer.
 *
 * Three things are counted: the critical images handed in via `assets`, the
 * webfonts, and the window `load` event. Fonts are in there because this
 * layout is type-led — Cormorant Upright swapping in after the curtain has
 * already lifted is very visible.
 *
 * @param assets    Image URLs to have decoded before revealing the page.
 * @param minimumMs Floor on how long the screen stays up. Without it a warm
 *                  cache makes the preloader flash and vanish, which reads as
 *                  a glitch rather than an intro.
 * @param timeoutMs Ceiling. A hanging request must never hold the page
 *                  hostage, so past this the curtain lifts regardless.
 */
const useAssetsReady = (assets = [], { minimumMs = 1400, timeoutMs = 8000 } = {}) => {
  const [progress, setProgress] = useState(0);
  const [ready, setReady] = useState(false);

  // `assets` is typically a fresh array literal each render, so depend on its
  // contents rather than its identity or the effect re-runs forever.
  const assetsKey = assets.join("|");

  useEffect(() => {
    const sources = assetsKey ? assetsKey.split("|") : [];
    let cancelled = false;
    let settleTimer;
    const startedAt = Date.now();

    // The images, plus one step for fonts and one for `load`.
    const total = sources.length + 2;
    let loaded = 0;

    const settle = () => {
      const remaining = minimumMs - (Date.now() - startedAt);
      settleTimer = setTimeout(() => {
        if (!cancelled) setReady(true);
      }, Math.max(0, remaining));
    };

    const step = () => {
      if (cancelled) return;
      loaded += 1;
      setProgress(Math.min(1, loaded / total));
      if (loaded >= total) settle();
    };

    sources.forEach((src) => {
      const img = new Image();
      // A 404 counts as done too — a broken asset must not trap the curtain.
      img.onload = step;
      img.onerror = step;
      img.src = src;
    });

    if (document.fonts) {
      document.fonts.ready.then(step, step);
    } else {
      step();
    }

    if (document.readyState === "complete") {
      step();
    } else {
      window.addEventListener("load", step, { once: true });
    }

    const bailout = setTimeout(() => {
      if (cancelled) return;
      setProgress(1);
      setReady(true);
    }, timeoutMs);

    return () => {
      cancelled = true;
      clearTimeout(settleTimer);
      clearTimeout(bailout);
      window.removeEventListener("load", step);
    };
  }, [assetsKey, minimumMs, timeoutMs]);

  return { progress, ready };
};

export default useAssetsReady;
