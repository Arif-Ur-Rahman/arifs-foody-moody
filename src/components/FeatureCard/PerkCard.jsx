import React, { useRef } from "react";
import { Link } from "react-router-dom";

/**
 * One perk on the features page.
 *
 * The card is a plain dark tile until a pointer lands on it, at which point the
 * clip plays behind the copy. That replaces the old hover-flip, which hid the
 * "View details" link behind a rotating face on every touch device — the flip
 * had to be disabled below `lg` for exactly that reason. Here the layout is the
 * same everywhere and only the video is pointer-only.
 */
const PerkCard = ({
  index,
  title,
  description,
  icon,
  to,
  video,
  highlight,
}) => {
  const videoRef = useRef(null);

  // Six autoplaying clips would fetch and decode on load whether or not anyone
  // looks at them, so nothing starts until the pointer arrives.
  const play = () => {
    const node = videoRef.current;
    if (!node) return;
    const started = node.play();
    // Safari rejects the promise if the element is torn down mid-play.
    if (started && typeof started.catch === "function") started.catch(() => {});
  };

  const pause = () => {
    const node = videoRef.current;
    if (!node) return;
    node.pause();
    node.currentTime = 0;
  };

  return (
    <Link
      to={to}
      onMouseEnter={play}
      onMouseLeave={pause}
      onFocus={play}
      onBlur={pause}
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.07] to-white/[0.01] p-7 transition-all duration-500 ease-out hover:-translate-y-2 hover:border-golden/50 hover:shadow-[0_28px_55px_-18px_rgba(0,0,0,0.95)] focus-visible:-translate-y-2 focus-visible:border-golden/50 focus-visible:outline-none"
    >
      {/* Clip and scrim, both dormant until hover. `hidden lg:block` keeps the
          download off phones entirely. */}
      <video
        ref={videoRef}
        className="pointer-events-none absolute inset-0 hidden h-full w-full object-cover opacity-0 transition-opacity duration-700 ease-out group-hover:opacity-30 group-focus-visible:opacity-30 lg:block"
        loop
        muted
        playsInline
        preload="none"
        aria-hidden="true"
      >
        <source src={video} type="video/mp4" />
      </video>
      <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-richblack via-richblack/85 to-richblack/60 opacity-0 transition-opacity duration-700 group-hover:opacity-100 group-focus-visible:opacity-100" />

      <div className="relative flex items-start justify-between gap-4">
        <span className="flex h-14 w-14 items-center justify-center rounded-full border border-golden/30 bg-golden/10 text-[26px] text-golden transition-all duration-500 ease-out group-hover:border-golden/70 group-hover:bg-golden/20">
          {icon}
        </span>
        <span className="font-opensans text-[11px] uppercase tracking-[0.25em] text-graymuted">
          {index}
        </span>
      </div>

      <h3 className="relative mt-6 font-cormorant text-[26px] font-bold capitalize leading-tight tracking-[0.04em] text-golden">
        {title}
      </h3>

      {highlight && (
        <span className="relative mt-3 inline-flex w-fit rounded-full border border-golden/30 px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-crimson">
          {highlight}
        </span>
      )}

      <p className="relative mt-4 flex-1 font-opensans text-sm leading-relaxed text-graymuted">
        {description}
      </p>

      <span className="relative mt-7 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.25em] text-white transition-colors duration-300 group-hover:text-golden">
        View details
        <span
          aria-hidden="true"
          className="transition-transform duration-300 ease-out group-hover:translate-x-1.5"
        >
          &rarr;
        </span>
      </span>

      {/* Gold rule that draws across the foot of the card on hover. */}
      <span className="pointer-events-none absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 bg-gradient-to-r from-transparent via-golden to-transparent transition-transform duration-500 ease-out group-hover:scale-x-100 group-focus-visible:scale-x-100" />
    </Link>
  );
};

export default PerkCard;
