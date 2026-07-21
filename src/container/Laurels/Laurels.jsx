import React from 'react';
import { SubHeading} from '../../components';
import { images,data } from '../../constants';

const AwardCard = ({ award: { imgUrl, title, subtitle } }) => (
  <div className="m-4 flex flex-1 min-w-[230px] items-start justify-start min-[1900px]:min-w-[390px] max-[450px]:min-w-full max-[450px]:my-4 max-[450px]:mx-0">
    <img src={imgUrl} alt="awards" className="h-[50px] w-[50px]" />
    <div className="ml-4 flex flex-col">
      <p className="p__cormorant" style={{ color: '#DCCA87' }}>{title}</p>
      <p className="p__opensans">{subtitle}</p>
    </div>
  </div>
);

const Laurels = () => (
  <div className= "app__bg app__wrapper section__padding relative h-[750px] overflow-hidden" id= "awards">

    <div className="app__wrapper_info">
      <SubHeading title= "Awards $ recognition"/>
      <h1 className="headtext__cormorant">Our Laurels</h1>
      <div className="mt-12 flex flex-wrap items-center justify-start">
        {data.awards.map((award)=> <AwardCard award={award} key={award.title}/>)}
      </div>
    </div>
    <div className="app__wrapper_img">
    <img src={images.laurels} alt="laurels_img" />
    </div>
  </div>
);

export default Laurels;
