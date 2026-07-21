import React, { useEffect, useRef, useState } from "react";

/**
 * Scroll-triggered entrance wrapper.
 *
 * Renders as any element (`as`) and merges its own classes into whatever the
 * caller passes, so it can replace an existing element in place rather than
 * adding a wrapper div that would break the surrounding flex/grid layout:
 *
 *   <div className="app__wrapper_info">      becomes
 *   <Reveal className="app__wrapper_info" variant="left">
 *
 * The element sits at `opacity-0` until it scrolls into view, then plays its
 * keyframes once. Everything is gated behind `motion-safe:`, so with
 * "reduce motion" on, the content is simply visible from the start.
 *
 * Caveat: every variant except `fade` animates `transform`, which does three
 * things besides the motion — it overrides transform utilities on the same
 * node, creates a stacking context, and becomes the containing block for any
 * `position: fixed` descendant. Use `fade` on layout-critical elements. The
 * full rule is documented over the keyframes in `tailwind.config.js`.
 */

const VARIANTS = {
  up: "motion-safe:animate-fade-up",
  down: "motion-safe:animate-fade-down",
  left: "motion-safe:animate-slide-in-left",
  right: "motion-safe:animate-slide-in-right",
  zoom: "motion-safe:animate-zoom-in",
  blur: "motion-safe:animate-blur-in",
  fade: "motion-safe:animate-fade-in",
};

const Reveal = ({
  as: Tag = "div",
  variant = "up",
  delay = 0,
  threshold = 0.15,
  className = "",
  style,
  children,
  ...rest
}) => {
  const ref = useRef(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;

    // Older browsers and jsdom have no observer — show the content rather
    // than leaving it stuck at opacity 0.
    if (typeof IntersectionObserver === "undefined") {
      setRevealed(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setRevealed(true);
        // Reveals play once; re-animating on every scroll-by is noise.
        observer.disconnect();
      },
      // The bottom inset holds the reveal back until the element is properly
      // on screen instead of firing on the first stray pixel.
      { threshold, rootMargin: "0px 0px -8% 0px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold]);

  const motion = revealed
    ? VARIANTS[variant] || VARIANTS.up
    : "motion-safe:opacity-0";

  return (
    <Tag
      ref={ref}
      className={`${motion} ${className}`}
      style={delay ? { ...style, animationDelay: `${delay}ms` } : style}
      {...rest}
    >
      {children}
    </Tag>
  );
};

export default Reveal;
