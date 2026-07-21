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
          <div className="flex h-auto w-full flex-row items-center justify-center overflow-hidden bg-[#050303] pb-40 pt-8 leading-normal [font-family:Inter,sans-serif] min-[1440px]:pt-56 max-[1024px]:pt-36 max-[768px]:h-auto max-[768px]:flex-col max-[768px]:py-30 max-[430px]:!h-auto max-[430px]:py-22">
            <div className="flex-[50%]">
              <div className="text-center">
                <h1 className="fw-bold text-light mx-auto h-[300px] text-[2.5rem] max-[768px]:h-auto max-[768px]:text-[2rem]" data-aos="fade-right">
                  Our Features
                  <br />
                  <span style={{ opacity, transition: "opacity 0.5s ease" }} className="pt-4 text-[3rem] text-[#f97e8f]">
                    {texts[index]}
                  </span>{" "}
                </h1>
              </div>
              <hr />
              <div className="text-primary fw-medium mx-auto text-center">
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
            <div className="flex flex-[50%] max-[768px]:pt-12 max-[430px]:ml-[-20px]" data-aos="fade-left">
              <HeroSlider />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
