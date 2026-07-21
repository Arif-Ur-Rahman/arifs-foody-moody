import React from "react";

import { images } from "../../constants";

const planetBase =
  "absolute rounded-full border-solid [border-width:0.1em_0.1em_0_0] [border-color:rgb(212,103,103)_transparent_transparent_transparent] animate-orbit before:absolute before:right-[10em] before:top-[10em] before:h-[20em] before:w-[20em] before:rounded-full before:bg-cover before:content-['']";

const Header = () => (<div className="app__wrapper section__padding relative h-[750px] overflow-hidden bg-richblack" id="home">
<div className="app__wrapper_info">
  <div className="absolute left-1/2 top-1/2 h-[60em] w-[60em] -translate-x-1/2 -translate-y-1/2 text-[6px] max-[767px]:w-[43em] max-[767px]:text-[3.6px] min-[768px]:max-[991px]:w-[43em] min-[768px]:max-[991px]:text-[7px] min-[992px]:max-[1199px]:left-[57%] min-[992px]:max-[1199px]:text-[9px] min-[1200px]:left-[55%] min-[1200px]:top-[44%] min-[1200px]:text-[5px]">
    <div className="absolute left-[15em] top-[15em] flex h-[10em] w-[10em] items-center justify-center rounded-full shadow-[0_0_3em_rgb(255,128,0)]">
    <img src={images.foody_moody_logo} alt="sun" className="h-[90%] w-[90%]" />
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
