import React from 'react';

import { SubHeading, MenuItem } from '../../components';
import { images,data } from '../../constants';
import { Link } from 'react-router-dom';

const customButton = "inline-block w-auto cursor-pointer rounded-[5px] border-2 border-[#1b1c1b] bg-[#202320] px-5 py-2.5 text-center text-base font-bold uppercase text-white transition-colors duration-300 hover:border-[#5e0404] hover:bg-[#981905]";

console.log(data.wines)
const SpecialMenu = () => (
  <div className="flex__center section__padding flex-col bg-richblack" id="menu">
    <div className="mb-8 text-center">
      <SubHeading title="Menu that fits your palatte" />
      <h1 className="headtext__cormorant">Today&apos;s Special</h1>
    </div>

    <div className="my-8 flex w-full flex-row items-start justify-center max-[1150px]:flex-col max-[1150px]:items-center">
      <div className="flex__center flex flex-1 w-full flex-col">
        <p className="font-cormorant text-[45px] font-semibold leading-[58.5px] tracking-[0.04em] text-white max-[650px]:text-[35px] max-[650px]:leading-[48.5px]">Wine & Beer</p>
        <div className="my-8 flex w-full flex-col">
          {data.wines.map((wine, index) => (
            <MenuItem key={wine.title + index} title={wine.title} price={wine.price} tags={wine.tags} />
          ))}
        </div>
      </div>

      <div className="mx-8 w-[410px] min-2000:w-[650px] max-[1150px]:mx-0 max-[1150px]:my-12 max-[650px]:w-full">
        <img src={images.menu} alt="menu__img" className="h-auto w-full min-2000:h-[920px]" />
      </div>

      <div className="flex__center flex flex-1 w-full flex-col">
        <p className="font-cormorant text-[45px] font-semibold leading-[58.5px] tracking-[0.04em] text-white max-[650px]:text-[35px] max-[650px]:leading-[48.5px]">Cocktails</p>
        <div className="my-8 flex w-full flex-col">
          {data.cocktails.map((cocktail, index) => (
            <MenuItem key={cocktail.title + index} title={cocktail.title} price={cocktail.price} tags={cocktail.tags} />
          ))}
        </div>
      </div>
    </div>

    <div style={{ marginTop: 15 }}>
      <Link to="/menu" >
      <button type="button" className={customButton}>View More</button>
      </Link>
    </div>
  </div>
);

export default SpecialMenu;
