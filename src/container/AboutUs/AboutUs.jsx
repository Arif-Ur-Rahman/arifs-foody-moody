import React from 'react';
import { images } from '../../constants';
import { Link } from 'react-router-dom';

const customButton = "inline-block w-auto cursor-pointer rounded-[5px] border-2 border-[#1b1c1b] bg-[#202320] px-5 py-2.5 text-center text-base font-bold uppercase text-white transition-colors duration-300 hover:border-[#5e0404] hover:bg-[#981905]";

const AboutUs = () => (
  <div className= "app__bg flex__center section__padding relative" id="about">
    <div className="flex__center absolute inset-0">
      <img src= {images.G} alt="g letter" className="z-0 h-[415px] w-[391px] max-[650px]:h-[320px] max-[650px]:w-[80%]" />
    </div>

    <div className="flex__center w-full z-[2] max-[900px]:flex-col">
      <div className="flex flex-1 flex-col items-end justify-end text-right">
        <h1 className="headtext__cormorant">About Us</h1>
          <img src= {images.spoon} alt="about_spoon" className="spoon__img" />
          <p className="p__opensans my-8 text-graymuted min-2000:my-16">Welcome to Foody Moody, where culinary delights meet cozy ambiance.
          Indulge in our diverse menu crafted with passion for unforgettable dining experiences.</p>
          {/* <button type= "button" className= "custom__button">Know More</button> */}
          <Link to="/About">
          <button type= "button" className={customButton}>Know More</button>
          </Link>
      </div>

      <div className="flex__center mx-16 my-8 max-[900px]:mx-0 max-[900px]:my-16">
        <img src= {images.knife} alt="about_knife" className="h-[910px] min-2000:h-[1110px]" />
      </div>

      <div className="flex flex-1 flex-col items-start justify-start text-left">
        <h1 className="headtext__cormorant">Our History</h1>
          <img src= {images.spoon} alt="about_spoon" className="spoon__img" />
          <p className="p__opensans my-8 text-graymuted min-2000:my-16">From the establishment, Foody Moody began as a family-owned venture,
          driven by a love for great food and warm hospitality,
          evolving into a beloved culinary destination.</p>
          <Link to="/Feature">
          <button type= "button" className={customButton}>Know More</button>
          </Link>
      </div>
    </div>
  </div>
);

export default AboutUs;
