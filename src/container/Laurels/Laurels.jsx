import React from 'react';
import { SubHeading, Reveal } from '../../components';
import { images,data } from '../../constants';

// Awards land one after another; the medal tips and brightens on hover.
// The hover shift lives on an inner element on purpose: the reveal keyframes
// fill forwards, and a filling animation's transform beats a hover class on
// the same node.
const AwardCard = ({ award: { imgUrl, title, subtitle }, delay }) => (
  <Reveal
    variant="up"
    delay={delay}
    className="m-4 flex flex-1 min-w-[230px] min-[1900px]:min-w-[390px] max-[450px]:min-w-full max-[450px]:my-4 max-[450px]:mx-0"
  >
    <div className="group flex w-full items-start justify-start transition-transform duration-300 ease-out hover:translate-x-1.5">
      <img
        src={imgUrl}
        alt="awards"
        className="h-[50px] w-[50px] transition-transform duration-500 ease-out group-hover:-rotate-12 group-hover:scale-110"
      />
      <div className="ml-4 flex flex-col">
        <p className="p__cormorant transition-colors duration-300 group-hover:text-white" style={{ color: '#DCCA87' }}>{title}</p>
        <p className="p__opensans">{subtitle}</p>
      </div>
    </div>
  </Reveal>
);

const Laurels = () => (
  <div className= "app__bg app__wrapper section__padding relative h-auto overflow-visible min-[1151px]:h-[750px] min-[1151px]:overflow-hidden" id= "awards">

    <div className="app__wrapper_info">
      <Reveal variant="blur">
        <SubHeading title= "Awards $ recognition"/>
        <h1 className="headtext__cormorant">Our Laurels</h1>
      </Reveal>
      <div className="mt-12 flex flex-wrap items-center justify-start">
        {data.awards.map((award, index)=> <AwardCard award={award} delay={index * 120} key={award.title}/>)}
      </div>
    </div>
    <Reveal variant="left" className="app__wrapper_img">
    <img src={images.laurels} alt="laurels_img" className="motion-safe:animate-float" />
    </Reveal>
  </div>
);

export default Laurels;
