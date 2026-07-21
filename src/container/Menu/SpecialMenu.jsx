import React from 'react';

import { SubHeading, MenuItem, Reveal } from '../../components';
import { images,data } from '../../constants';
import { Link } from 'react-router-dom';

// Each dish in a column enters just after the one above it.
const STAGGER_MS = 90;

const columnTitle = "font-cormorant text-[45px] font-semibold leading-[58.5px] tracking-[0.04em] text-white max-[650px]:text-[35px] max-[650px]:leading-[48.5px]";

const SpecialMenu = () => (
  <div className="flex__center section__padding flex-col bg-richblack" id="menu">
    <Reveal variant="blur" className="mb-8 text-center">
      <SubHeading title="Menu that fits your palatte" />
      <h1 className="headtext__cormorant">Today&apos;s Special</h1>
    </Reveal>

    <div className="my-8 flex w-full flex-row items-start justify-center max-[1150px]:flex-col max-[1150px]:items-center">
      <div className="flex__center flex flex-1 w-full flex-col">
        <Reveal variant="fade" as="p" className={columnTitle}>Wine &amp; Beer</Reveal>
        <div className="my-8 flex w-full flex-col">
          {data.wines.map((wine, index) => (
            <Reveal key={wine.title + index} variant="right" delay={index * STAGGER_MS} className="w-full">
              <MenuItem title={wine.title} price={wine.price} tags={wine.tags} />
            </Reveal>
          ))}
        </div>
      </div>

      <Reveal variant="zoom" className="mx-8 w-[410px] min-2000:w-[650px] max-[1150px]:mx-0 max-[1150px]:my-12 max-[650px]:w-full">
        <img src={images.menu} alt="menu__img" className="h-auto w-full min-2000:h-[920px] motion-safe:animate-float" />
      </Reveal>

      <div className="flex__center flex flex-1 w-full flex-col">
        <Reveal variant="fade" as="p" className={columnTitle}>Cocktails</Reveal>
        <div className="my-8 flex w-full flex-col">
          {data.cocktails.map((cocktail, index) => (
            <Reveal key={cocktail.title + index} variant="left" delay={index * STAGGER_MS} className="w-full">
              <MenuItem title={cocktail.title} price={cocktail.price} tags={cocktail.tags} />
            </Reveal>
          ))}
        </div>
      </div>
    </div>

    <Reveal variant="up" style={{ marginTop: 15 }}>
      <Link to="/menu" >
      <button type="button" className="btn__foody">View More</button>
      </Link>
    </Reveal>
  </div>
);

export default SpecialMenu;
