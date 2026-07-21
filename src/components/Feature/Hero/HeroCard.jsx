import React, { useState, useEffect, useCallback } from "react";
import slide1 from "../../../assets/Food_Image/food2.jpg";
import slide2 from "../../../assets/food1.png";
import slide3 from "../../../assets/food3.png";
import slide4 from "../../../assets/food4.png";
import slide5 from "../../../assets/award01.png";
import slide6 from "../../../assets/award02.png";
import sports1 from "../../../assets/award03.png";
import sports2 from "../../../assets/biryani5.png";
import sports3 from "../../../assets/award05.png";
import sports4 from "../../../assets/chef.png";
import sports5 from "../../../assets/gallery02.png";
import sports6 from "../../../assets/food1.png";
import sports7 from "../../../assets/biryani3.png";
import sports8 from "../../../assets/biryani2.png";
import poll1 from "../../../assets/biryani.png";
import { Link } from "react-router-dom";

const HeroSlider = () => {
  // Define image arrays for each stack
  const stack1Images = [slide1, slide2, slide3, slide4, slide5, slide6];
  const stack2Images = [slide2, slide3, slide4, slide1];
  const stack3Images = [
    sports1,
    sports2,
    sports3,
    sports4,
    sports5,
    sports6,
    sports7,
    sports8,
    poll1,
  ];

  // State to track the current image index for each stack
  const [currentStack1Index, setCurrentStack1Index] = useState(0);
  const [currentStack2Index, setCurrentStack2Index] = useState(0);
  const [currentStack3Index, setCurrentStack3Index] = useState(0);

  // Function to change the image for each stack
  const changeStack1Image = useCallback(() => {
    setCurrentStack1Index((prevIndex) => (prevIndex + 1) % stack1Images.length);
  }, [stack1Images.length]);

  const changeStack2Image = useCallback(() => {
    setCurrentStack2Index((prevIndex) => (prevIndex + 1) % stack2Images.length);
  }, [stack2Images.length]);

  const changeStack3Image = useCallback(() => {
    setCurrentStack3Index((prevIndex) => (prevIndex + 1) % stack3Images.length);
  }, [stack3Images.length]);

  // useEffect to change the image for each stack at different intervals
  useEffect(() => {
    const interval1 = setInterval(changeStack1Image, 5000);
    const interval2 = setInterval(changeStack2Image, 4000);
    const interval3 = setInterval(changeStack3Image, 3000);

    // Clear intervals on component unmount
    return () => {
      clearInterval(interval1);
      clearInterval(interval2);
      clearInterval(interval3);
    };
  }, [changeStack1Image, changeStack2Image, changeStack3Image]);

  // Each polaroid is sized from the viewport so the three-card cluster always
  // fits its half of the hero, instead of being pulled back with negative margins.
  const card =
    // Stacked layout below `md` gives the cluster the full width; from `md` up
    // it shares the hero with the copy, so each card takes half as much.
    "relative aspect-[3/4] w-[28vw] max-w-[260px] shrink-0 overflow-hidden shadow-[2px_3px_6px_1px_rgba(0,0,0,0.2),inset_1px_4px_10px_10px_rgba(0,0,0,0.19)] md:w-[13vw] lg:max-w-[300px]";
  const frame =
    "relative h-full w-full cursor-pointer bg-white p-[5%] before:absolute before:left-0 before:top-0 before:z-[-1] before:h-full before:w-full before:origin-center before:border-4 before:border-solid before:border-current before:bg-white before:content-[''] after:absolute after:left-0 after:top-0 after:z-[-1] after:h-full after:w-full after:origin-center after:border-4 after:border-solid after:border-current after:bg-white after:content-['']";
  const photo =
    "relative h-full w-full bg-[#eee] transition-opacity duration-1000 ease-in-out";

  return (
    <div className="flex h-full w-full items-center justify-center gap-2 sm:gap-4">
      {/* Stack 1 */}
      <div className={`${card} -top-[6%] [transform:rotate(352deg)]`}>
        <div className={frame}>
          <Link to="/Cashback">
            <div className={photo}>
              <img
                src={stack1Images[currentStack1Index]}
                alt=""
                className="h-full w-full object-cover opacity-100 hover:opacity-70"
              />
            </div>
          </Link>
        </div>
      </div>

      {/* Stack 2 */}
      <div className={`${card} mt-8 [transform:rotate(1deg)]`}>
        <div className={frame}>
          <Link to="/Gift">
            <div className={photo}>
              <img
                src={stack2Images[currentStack2Index]}
                alt=""
                className="h-full w-full object-cover opacity-100 hover:opacity-70"
              />
            </div>
          </Link>
        </div>
      </div>

      {/* Stack 3 */}
      <div className={`${card} [transform:rotate(11deg)]`}>
        <div className={frame}>
          <Link to="/SevenOrder">
            <div className={photo}>
              <img
                src={stack3Images[currentStack3Index]}
                alt=""
                className="h-full w-full object-cover opacity-100 hover:opacity-70"
              />
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default HeroSlider;
