import React, { useState, useEffect } from "react";
import HeroSlider from "./HeroCard";
import { Link } from "react-router-dom";

const Hero = () => {
  // ---------> event animation  <-------------
  const texts = [
    "Subscription",
    "200% Cashback",
    "Special day gift",
    "7 days Order",
  ];
  const [index, setIndex] = useState(0);
  const [opacity, setOpacity] = useState(1);
  useEffect(() => {
    const interval = setInterval(() => {
      setOpacity(0);
      setTimeout(() => {
        setIndex((prevIndex) => (prevIndex + 1) % texts.length);
        setOpacity(1);
      }, 500);
    }, 3000);

    return () => clearInterval(interval);
  }, [index, texts.length]);
  return (
    <div className="bg-dark">
      <div className="container-fluid ">
        <div className="row">
          <div className="flex h-auto w-full flex-col items-center justify-center overflow-hidden bg-[#050303] px-4 py-12 leading-normal [font-family:Inter,sans-serif] md:flex-row md:px-8 md:pb-40 md:pt-24 min-[1440px]:pt-56">
            <div className="w-full md:flex-[50%]">
              <div className="text-center">
                <h1 className="mx-auto text-[1.75rem] font-bold text-light sm:text-[2.5rem] md:h-[300px]" data-aos="fade-right">
                  Our Features
                  <br />
                  <span style={{ opacity, transition: "opacity 0.5s ease" }} className="pt-4 text-[2rem] text-[#f97e8f] sm:text-[3rem]">
                    {texts[index]}
                  </span>{" "}
                </h1>
              </div>
              <hr />
              <div className="mx-auto text-center">
                <Link
                  to="/feature"
                  className="inline-block w-auto cursor-pointer rounded-[5px] border-2 border-[#1b1c1b] bg-[#202320] px-5 py-2.5 text-center text-base font-bold uppercase text-white transition-colors duration-300 hover:border-[#5e0404] hover:bg-[#981905]"
                  style={{ marginTop: "2rem" }}
                >
                  Buy Now
                </Link>
                {/* <button
                  type="button"
                  className="custom__button"
                  style={{ marginTop: "2rem" }}
                >
                  Buy Now
                </button> */}
                <p></p>
              </div>
            </div>
            <div className="flex w-full justify-center pt-12 md:flex-[50%] md:pt-0" data-aos="fade-left">
              <HeroSlider />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
