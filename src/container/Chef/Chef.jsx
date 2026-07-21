import React from 'react';
import { images } from '../../constants';
import { SubHeading, Reveal } from '../../components';

const Chef = () => (
  <div className= "app__bg app__wrapper section__padding relative h-auto overflow-visible min-[1151px]:h-[750px] min-[1151px]:overflow-hidden">

    <Reveal variant="right" className="app__wrapper_img">
      <img src= {images.chef} alt="chef" />
    </Reveal>

    <div className="app__wrapper_info">
      <Reveal variant="blur">
        <SubHeading title= "Chef's word"/>
        <h1 className="headtext__cormorant">What we believe in</h1>
      </Reveal>

      <div className="mt-10 flex w-full flex-col md:mt-20">
        <Reveal variant="up" delay={150}>
          <img src= {images.quote} alt="quote" />

          <p className="p__opensans">
          At Foody Moody, we believe in crafting culinary experiences that tantalize the senses
          and nourish the soul. Our chef's passion for fresh, locally sourced ingredients and
          innovative techniques drives every dish. We're committed to fostering a
          dining atmosphere where guests feel welcomed, valued, and inspired with each bite.
          </p>
        </Reveal>

        <Reveal variant="up" delay={300} className="mt-8 w-full md:mt-12">
          <p className="font-cormorant font-normal capitalize leading-[41px] tracking-[0.04em] text-golden">Arif Ur Rahman</p>
          <p className="p__opensans"> Chef & founder</p>
          <img src= {images.sign} alt="sign" className="mt-8 w-[250px] max-w-full bg-[#363333] md:mt-12 max-[2000px]:w-[370px] max-[650px]:w-[80%]" />
        </Reveal>
      </div>
    </div>
  </div>
);

export default Chef;
