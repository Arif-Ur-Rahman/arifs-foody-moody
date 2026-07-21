import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { preLoaderIntro, preLoaderExit } from "../animations/Animations";
import useAssetsReady from "./useAssetsReady";
import Logo from "../Logo/Logo";

/**
 * The curtain that covers the app while it gets ready.
 *
 * It stays up until the assets in `assets` (plus the webfonts and window
 * `load`) have actually arrived, and reports honest progress while it waits —
 * so the wait means something instead of running out a fixed timer.
 *
 * @param assets Critical image URLs for the page behind this screen. Omit it
 *               and the screen still waits on fonts and `load`.
 */
const PreLoader = ({ title1, title2, title3, assets }) => {
  const rootRef = useRef(null);
  const [dismissed, setDismissed] = useState(false);
  const { progress, ready } = useAssetsReady(assets);
  const percent = Math.round(progress * 100);

  // Hold the page still underneath, and always hand scrolling back — the old
  // version drove `body { overflow }` from inside the GSAP timeline, so an
  // interrupted timeline could leave the page locked.
  useEffect(() => {
    if (dismissed) return undefined;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [dismissed]);

  // Layout effect, not effect: GSAP `from()` tweens apply their start values
  // the moment they are built, and `useEffect` runs after paint — which would
  // show one frame of the finished screen before it animates in.
  useLayoutEffect(() => {
    const timeline = preLoaderIntro(rootRef.current);
    return () => timeline && timeline.kill();
  }, []);

  useEffect(() => {
    if (!ready) return undefined;
    const timeline = preLoaderExit(rootRef.current, () => setDismissed(true));
    return () => timeline && timeline.kill();
  }, [ready]);

  if (dismissed) return null;

  return (
    <div
      ref={rootRef}
      className="preloader fixed bottom-0 left-0 right-0 z-50 flex h-screen w-full flex-col items-center justify-center gap-8 bg-richblack text-white !overflow-hidden"
      role="status"
      aria-busy={!ready}
      aria-label="Loading Foody-Moody"
    >
      <div className="pl-mark">
        <Logo className="w-[280px] max-w-[70vw]" />
      </div>

      <div className="texts-container flex h-[60px] w-[280px] max-w-[80vw] items-center justify-between overflow-hidden text-[20px] font-extrabold text-white">
        <span className="pl-word">{title1}</span>
        <span className="pl-word">{title2}</span>
        <span className="pl-word">{title3}</span>
      </div>

      <div className="pl-meta flex w-[280px] max-w-[80vw] flex-col items-center gap-3">
        <div className="h-[3px] w-full overflow-hidden rounded-full bg-white/10">
          {/* Width tracks real progress; the gold travels along it so a slow
              step still looks alive rather than stalled. */}
          <div
            className="h-full rounded-full bg-[linear-gradient(90deg,#8C7434,#DCCA87,#FFF6DA,#DCCA87)] bg-[length:200%_auto] transition-[width] duration-500 ease-out motion-safe:animate-shimmer"
            style={{ width: `${Math.max(percent, 4)}%` }}
          />
        </div>
        {/* Hidden from assistive tech: a counter ticking to 100 under a live
            region would be announced on every change. `aria-busy` above already
            says the page is loading. */}
        <p
          className="font-opensans text-[11px] uppercase tracking-[0.35em] text-golden"
          aria-hidden="true"
        >
          {percent}%
        </p>
      </div>
    </div>
  );
};

export default PreLoader;
