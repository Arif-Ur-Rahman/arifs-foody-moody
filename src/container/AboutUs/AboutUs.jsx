import React from 'react';
import { images } from '../../constants';
import { Link } from 'react-router-dom';
import { Reveal } from '../../components';

const AboutUs = () => (
  <div className= "app__bg flex__center section__padding relative overflow-hidden" id="about">
    <div className="flex__center absolute inset-0">
      {/* The watermark drifts in slowly, well behind the two columns. */}
      <img src= {images.G} alt="g letter" className="z-0 h-[415px] w-[391px] motion-safe:animate-fade-in motion-safe:[animation-duration:2.5s] max-[650px]:h-[320px] max-[650px]:w-[80%]" />
    </div>

    {/* Below 900px the three columns stack, so both blocks centre-align and the
        knife — a purely vertical divider — is dropped. */}
    <div className="flex__center w-full z-[2] max-[900px]:flex-col">
      <Reveal variant="right" className="flex flex-1 flex-col items-end justify-end text-right max-[900px]:items-center max-[900px]:text-center">
        <h1 className="headtext__cormorant">About Us</h1>
          <img src= {images.spoon} alt="about_spoon" className="spoon__img motion-safe:animate-float" />
          <p className="p__opensans my-8 text-graymuted min-2000:my-16">Welcome to Foody Moody, where culinary delights meet cozy ambiance.
          Indulge in our diverse menu crafted with passion for unforgettable dining experiences.</p>
          <Link to="/About">
          <button type= "button" className="btn__foody">Know More</button>
          </Link>
      </Reveal>

      {/* The knife wipes down between the two columns once they have landed. */}
      <Reveal variant="down" delay={250} className="flex__center mx-16 my-8 max-[900px]:hidden">
        <img src= {images.knife} alt="about_knife" className="h-[600px] w-auto lg:h-[910px] min-2000:h-[1110px]" />
      </Reveal>

      <Reveal variant="left" className="flex flex-1 flex-col items-start justify-start text-left max-[900px]:mt-16 max-[900px]:items-center max-[900px]:text-center">
        <h1 className="headtext__cormorant">Our History</h1>
          <img src= {images.spoon} alt="about_spoon" className="spoon__img motion-safe:animate-float motion-safe:[animation-delay:1.5s]" />
          <p className="p__opensans my-8 text-graymuted min-2000:my-16">From the establishment, Foody Moody began as a family-owned venture,
          driven by a love for great food and warm hospitality,
          evolving into a beloved culinary destination.</p>
          <Link to="/Feature">
          <button type= "button" className="btn__foody">Know More</button>
          </Link>
      </Reveal>
    </div>
  </div>
);

export default AboutUs;
