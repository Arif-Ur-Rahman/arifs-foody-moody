import gsap from "gsap";

/**
 * Preloader.
 *
 * This screen exists to cover the app while it gets ready, so its length is
 * driven by real readiness (see `useAssetsReady`) rather than by a fixed
 * timeline: the intro plays and holds while assets load, and the exit is
 * fired only once they are in. The previous version ran a ~9s scripted
 * sequence against selectors from the template it was lifted from
 * (`.landing`, `.shapes .shape`, `.main-circle`, …) that do not exist in this
 * project — so most of that time was a black screen animating nothing, and
 * the curtain lifted on a timer that knew nothing about the page underneath.
 */

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  typeof window.matchMedia === "function" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Plays once on mount and holds; `root` is the preloader element, so the
// selectors stay scoped to it instead of reaching across the document.
export const preLoaderIntro = (root) => {
  if (!root) return null;
  const q = gsap.utils.selector(root);

  if (prefersReducedMotion()) {
    gsap.set(q(".pl-mark, .pl-word, .pl-meta"), { opacity: 1, y: 0, skewY: 0 });
    return null;
  }

  return gsap
    .timeline()
    .from(q(".pl-mark"), {
      duration: 0.9,
      scale: 0.7,
      opacity: 0,
      ease: "back.out(1.6)",
    })
    .from(
      q(".pl-word"),
      {
        duration: 1.1,
        y: 70,
        skewY: 8,
        opacity: 0,
        stagger: 0.18,
        ease: "power3.out",
      },
      "-=0.45"
    )
    .from(
      q(".pl-meta"),
      { duration: 0.6, y: 16, opacity: 0, ease: "power2.out" },
      "-=0.6"
    );
};

// Fired when the app is ready. `onDone` is passed as a reference — the old
// code wrote `onComplete: someFn()`, which called the callbacks while the
// timeline was still being built instead of when it finished.
export const preLoaderExit = (root, onDone) => {
  if (!root) {
    if (onDone) onDone();
    return null;
  }

  if (prefersReducedMotion()) {
    if (onDone) onDone();
    return null;
  }

  const q = gsap.utils.selector(root);

  return gsap
    .timeline({ onComplete: onDone })
    .to(q(".pl-word"), {
      duration: 0.5,
      y: -50,
      skewY: -8,
      opacity: 0,
      stagger: 0.08,
      ease: "power3.in",
    })
    .to(
      q(".pl-mark, .pl-meta"),
      { duration: 0.4, y: -20, opacity: 0, ease: "power2.in" },
      "-=0.45"
    )
    // Anchored at the bottom, so collapsing the height wipes the curtain
    // downward and hands the page over from the top.
    .to(root, { duration: 1, height: "0vh", ease: "power3.inOut" }, "-=0.1");
};

export const openMenu = () => {};

export const closeMenu = () => {};

// recurrent animations
export const fadeUp = (el, delay = 0) => {};

// `mobileLanding`, `animateShapes` and `animateMainShape` lived here. They
// were called only by the old preloader timeline and drove `.landing__main2`,
// `.shapes .shape` and `.main-circle` — none of which exist in this project.
// The last of them also referenced the module-level timeline that went with
// the old preloader, so they no longer compiled.

export const boxHover = (e) => {
  const tl = gsap.timeline();
  window.innerWidth >= 986 &&
    tl
      .to(e.target.querySelector(".link"), {
        duration: 0,
        opacity: 1,
      })
      .from(e.target.querySelectorAll(".box-anim"), {
        duration: 0.3,
        opacity: 0,
        y: 30,
        stagger: 0.1,
        ease: "Power3.easeOut",
      });
};

export const boxExit = (e) => {
  window.innerWidth >= 986 &&
    gsap.to(e.target.querySelector(".link"), {
      duration: 0,
      opacity: 0,
    });
};

export const fadeIn = (el) => {
  gsap.to(el, {
    duration: 2,
    opacity: 1,
    y: -60,
    ease: "power4.out",
  });
};

export const fadeOut = (el) => {
  gsap.to(el, {
    duration: 1,
    opacity: 0,
    y: -20,
    ease: "power4.out",
  });
};
