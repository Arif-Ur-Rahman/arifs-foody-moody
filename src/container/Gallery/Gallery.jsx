import React from 'react';
import { BsInstagram, BsArrowLeftShort, BsArrowRightShort } from 'react-icons/bs';
import { Link } from 'react-router-dom';

import { SubHeading, Reveal } from '../../components';
import { images } from '../../constants';

const arrowButton = "cursor-pointer rounded-[5px] bg-richblack text-[2rem] text-golden transition-transform duration-300 ease-out hover:scale-125 hover:text-white active:scale-95";

const Gallery = () => {
  const scrollRef = React.useRef(null);

  const scroll = (direction) => {
    const { current } = scrollRef;

    // `scrollBy` with smooth behaviour glides the strip instead of jumping it.
    current.scrollBy({
      left: direction === 'left' ? -300 : 300,
      behavior: 'smooth',
    });
  };

  return (
    <div className="flex__center flex-row bg-richblack pb-16 pl-24 pr-0 pt-16 max-[1150px]:flex-col max-[850px]:pl-16 max-[650px]:pl-8">
      <Reveal variant="right" className="flex flex-1 min-w-[500px] flex-col items-start justify-center pr-8 min-2000:min-w-[1000px] min-2000:pr-16 max-[650px]:min-w-full">
        <SubHeading title="Instagram" />
        <h1 className="headtext__cormorant">Photo Gallery</h1>
        <p className="p__opensans" style={{ color: '#AAAAAA', marginTop: '2rem' }}>At Foody Moody,
        our menu is a symphony of flavors, carefully curated to delight discerning palates.
        From classic favorites to daring culinary creations, there's something for every appetite.</p>

        <Link to="/menu">
        <button type="button" className="btn__foody mt-4 min-2000:mt-8">View More</button>
        </Link>
      </Reveal>
      <div className="relative flex flex-1 flex-row max-w-[50%] max-[1150px]:max-w-full max-[1150px]:my-20">
        <div className="flex w-max flex-row overflow-x-scroll [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden" ref={scrollRef}>
          {[images.gallery01, images.gallery02, images.gallery03, images.gallery04].map((image, index) => (
            <Reveal
              variant="zoom"
              delay={index * 130}
              className="flex__center group relative mr-8 h-[447px] min-w-[301px] overflow-hidden min-2000:h-[547px] min-2000:min-w-[400px] max-[650px]:h-[320px] max-[650px]:min-w-[240px]"
              key={`gallery_image-${index + 1}`}
            >
              {/* The photo pushes in and dims so the Instagram glyph can pop
                  forward on top of it. */}
              <img src={image} alt="gallery_image" className="h-full w-full object-cover opacity-100 transition-all duration-700 ease-out group-hover:scale-110 group-hover:opacity-[.35]" />
              <BsInstagram className="absolute scale-50 cursor-pointer text-[2rem] text-white opacity-0 transition-all duration-500 ease-out group-hover:scale-100 group-hover:opacity-100" />
            </Reveal>
          ))}
        </div>
        <div className="absolute bottom-[5%] flex w-full items-center justify-between px-4">
          <BsArrowLeftShort className={arrowButton} onClick={() => scroll('left')} />
          <BsArrowRightShort className={arrowButton} onClick={() => scroll('right')} />
        </div>
      </div>
    </div>
  );
};

export default Gallery;
