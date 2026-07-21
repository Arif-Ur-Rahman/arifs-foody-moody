import React from 'react';
import { BsInstagram, BsArrowLeftShort, BsArrowRightShort } from 'react-icons/bs';
import { Link } from 'react-router-dom';

import { SubHeading } from '../../components';
import { images } from '../../constants';

const customButton = "inline-block w-auto cursor-pointer rounded-[5px] border-2 border-[#1b1c1b] bg-[#202320] px-5 py-2.5 text-center text-base font-bold uppercase text-white transition-colors duration-300 hover:border-[#5e0404] hover:bg-[#981905]";

const Gallery = () => {
  const scrollRef = React.useRef(null);

  const scroll = (direction) => {
    const { current } = scrollRef;

    if (direction === 'left') {
      current.scrollLeft -= 300;
    } else {
      current.scrollLeft += 300;
    }
  };

  return (
    <div className="flex__center flex-row bg-richblack pb-16 pl-24 pr-0 pt-16 max-[1150px]:flex-col max-[850px]:pl-16 max-[650px]:pl-8">
      <div className="flex flex-1 min-w-[500px] flex-col items-start justify-center pr-8 min-2000:min-w-[1000px] min-2000:pr-16 max-[650px]:min-w-full">
        <SubHeading title="Instagram" />
        <h1 className="headtext__cormorant">Photo Gallery</h1>
        <p className="p__opensans" style={{ color: '#AAAAAA', marginTop: '2rem' }}>At Foody Moody,
        our menu is a symphony of flavors, carefully curated to delight discerning palates.
        From classic favorites to daring culinary creations, there's something for every appetite.</p>

        <Link to="/menu">
        <button type="button" className={`${customButton} mt-4 min-2000:mt-8`}>View More</button>
        </Link>
      </div>
      <div className="relative flex flex-1 flex-row max-w-[50%] max-[1150px]:max-w-full max-[1150px]:my-20">
        <div className="flex w-max flex-row overflow-x-scroll [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden" ref={scrollRef}>
          {[images.gallery01, images.gallery02, images.gallery03, images.gallery04].map((image, index) => (
            <div className="flex__center group relative mr-8 h-[447px] min-w-[301px] min-2000:h-[547px] min-2000:min-w-[400px] max-[650px]:h-[320px] max-[650px]:min-w-[240px]" key={`gallery_image-${index + 1}`}>
              <img src={image} alt="gallery_image" className="h-full w-full object-cover opacity-100 transition-opacity duration-500 ease-in-out group-hover:opacity-[.35]" />
              <BsInstagram className="absolute cursor-pointer text-[2rem] text-white opacity-0 transition-opacity duration-500 ease-in-out group-hover:opacity-100" />
            </div>
          ))}
        </div>
        <div className="absolute bottom-[5%] flex w-full items-center justify-between px-4">
          <BsArrowLeftShort className="cursor-pointer rounded-[5px] bg-richblack text-[2rem] text-golden hover:text-white" onClick={() => scroll('left')} />
          <BsArrowRightShort className="cursor-pointer rounded-[5px] bg-richblack text-[2rem] text-golden hover:text-white" onClick={() => scroll('right')} />
        </div>
      </div>
    </div>
  );
};

export default Gallery;