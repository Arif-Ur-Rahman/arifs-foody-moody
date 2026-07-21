import React, { useEffect } from "react";
import { preLoaderAnim } from "../animations/Animations";
const PreLoader = ({ title1, title2, title3 }) => {
  useEffect(() => {
    preLoaderAnim();
  }, []);
  return (
    <div className="preloader fixed bottom-0 left-0 right-0 z-50 flex h-screen w-full items-center justify-center bg-black text-white !overflow-hidden">
      <div className="texts-container flex h-[60px] w-[280px] items-center justify-between overflow-hidden text-[20px] font-extrabold text-white opacity-0">
        <span>{title1}</span>
        <span>{title2}</span>
        <span>{title3}</span>
      </div>
    </div>
  );
};

export default PreLoader;
