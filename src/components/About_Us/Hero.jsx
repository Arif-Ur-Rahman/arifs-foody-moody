import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import heroImage from "../../assets/About/about-item.png";

const Hero = () => {
  return (
    <div className="m-0 h-auto w-full bg-white max-[768px]:mb-[8%] max-[768px]:mt-[1%] max-[768px]:h-auto max-[768px]:px-[3%]">
      <div className="grid [grid-template-columns:repeat(auto-fit,minmax(50%,50%))] max-[768px]:grid-cols-1">
        <div className="max-[768px]:order-2">
          <div className="mt-12 w-full text-white max-[768px]:mt-[-3rem] min-[768px]:max-[1000px]:mt-16 min-[1001px]:max-[1092px]:mt-16">
            <h1 className="ml-8 mr-24 mb-0 text-[4rem] text-white max-[768px]:mr-8 max-[768px]:text-[2rem] min-[768px]:max-[1000px]:text-[2.5rem] min-[768px]:max-[1000px]:mr-8 min-[1001px]:max-[1092px]:text-[2.7rem] min-[1001px]:max-[1092px]:mr-8 min-[1525px]:text-[4.3rem]">
              Foody Moody: Every Bite Tell A Story!
            </h1>
            <p className="ml-14 mr-40 mb-10 text-[1rem] text-[rgb(228,175,52)] max-[768px]:mr-4 min-[768px]:max-[1000px]:mr-16 min-[1001px]:max-[1092px]:mr-16">
              Foody Moody is a vibrant and trendy restaurant known for its
              eclectic menu featuring a fusion of international cuisines. With a
              cozy ambiance and top-notch service.
            </p>
            <a href="../Feature" className="rounded-[2rem] bg-[#FFC727] px-8 py-4 text-white">
              Our Features <FontAwesomeIcon icon={faArrowRight} />
            </a>
          </div>
        </div>
        {/* The image spins, so its bounding box is wider than its layout box —
            clip it here or it pushes a horizontal scrollbar onto the page. */}
        <div className="overflow-hidden max-[768px]:order-1">
          <img src={heroImage} className="animate-[spin_60s_linear_infinite] object-contain object-center max-[768px]:w-full min-[768px]:max-[1000px]:h-[80%] min-[1001px]:max-[1092px]:h-[80%]" alt="" />
        </div>
      </div>
    </div>
  );
};

export default Hero;
