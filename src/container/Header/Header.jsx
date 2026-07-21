import React from "react";

import { images } from "../../constants";

// The orbiting plates are painted as CSS backgrounds below, which means the
// browser only requests them once the styles resolve. Importing them here
// gives us their built URLs so the preloader can wait for the hero to be
// whole before uncovering it — an orbit of empty rings is the one thing the
// curtain exists to hide. Webpack hands back the same asset either way.
import orbitFindus from "./images/findus.png";
import orbitFood4 from "./images/food4.png";
import orbitFood5 from "./images/food5.png";
import orbitJapanese from "./images/Japanese.png";
import orbitSalad from "./images/salad.png";

export const heroAssets = [
  images.foody_moody_logo,
  orbitFindus,
  orbitFood4,
  orbitFood5,
  orbitJapanese,
  orbitSalad,
];

const planetBase =
  "absolute rounded-full border-solid [border-width:0.1em_0.1em_0_0] [border-color:rgb(212,103,103)_transparent_transparent_transparent] animate-orbit before:absolute before:right-[10em] before:top-[10em] before:h-[20em] before:w-[20em] before:rounded-full before:bg-cover before:content-[''] before:shadow-[0_0_2em_rgba(255,166,51,0.35)] motion-safe:before:transition-transform motion-safe:before:duration-500 motion-safe:hover:before:scale-110";

const Header = () => (<div className="app__wrapper section__padding relative h-[520px] overflow-hidden bg-richblack md:h-[650px] lg:h-[750px]" id="home">
{/* Warm haze behind the orbits, breathing slowly so the black never sits flat. */}
<div className="pointer-events-none absolute left-1/2 top-1/2 h-[80vh] w-[80vh] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,128,0,0.18)_0%,transparent_65%)] motion-safe:animate-pulse" />
<div className="app__wrapper_info">
  <div className="absolute left-1/2 top-1/2 h-[60em] w-[60em] -translate-x-1/2 -translate-y-1/2 text-[6px] motion-safe:animate-zoom-in-centered max-[767px]:w-[43em] max-[767px]:text-[3.6px] min-[768px]:max-[991px]:w-[43em] min-[768px]:max-[991px]:text-[7px] min-[992px]:max-[1199px]:left-[57%] min-[992px]:max-[1199px]:text-[9px] min-[1200px]:left-[55%] min-[1200px]:top-[44%] min-[1200px]:text-[5px]">
    <div className="absolute left-[15em] top-[15em] flex h-[10em] w-[10em] items-center justify-center rounded-full shadow-[0_0_3em_rgb(255,128,0)] motion-safe:animate-glow-pulse">
    <img src={images.foody_moody_logo} alt="sun" className="h-[90%] w-[90%] motion-safe:animate-float" />
      </div>
    <div className={`${planetBase} -left-[15em] -top-[15em] h-[70em] w-[70em] [animation-delay:20s] before:bg-[url('./container/Header/images/findus.png')]`}></div>
    <div className={`${planetBase} -left-[15em] -top-[15em] h-[70em] w-[70em] [animation-delay:12s] before:bg-[url('./container/Header/images/food4.png')]`}></div>
    <div className={`${planetBase} -left-[15em] -top-[15em] h-[70em] w-[70em] [animation-delay:4s] before:bg-[url('./container/Header/images/food5.png')]`}></div>
    <div className={`${planetBase} -left-[30em] -top-[30em] h-[100em] w-[100em] [animation-delay:16s] before:bg-[url('./container/Header/images/Japanese.png')]`}></div>
    <div className={`${planetBase} -left-[30em] -top-[30em] h-[100em] w-[100em] [animation-delay:8s] before:bg-[url('./container/Header/images/salad.png')]`}></div>
    <div className={`${planetBase} -left-[30em] -top-[30em] h-[100em] w-[100em] before:bg-[url('./container/Header/images/Japanese.png')]`}></div>
  </div>
</div>
</div>
);

export default Header;
