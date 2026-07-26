import React from "react";
import { SubHeading, Reveal } from "../../components";

// Shared with the booking form below and the navbar's chef megamenu, so the
// same three chefs are offered everywhere.
import { CHEFS as ImageList } from "../../constants/chef";

const Hero = () => {
  const [activeId, setActiveId] = React.useState(ImageList[0].id);
  const active = ImageList.find((item) => item.id === activeId) || ImageList[0];

  return (
    <div className="app__bg section__padding relative flex min-h-[550px] w-full items-center justify-center overflow-hidden sm:min-h-[620px]">
      <div className="w-full max-w-[1400px]">
        <div className="grid grid-cols-1 items-center gap-8 sm:grid-cols-2">
          {/* text content section */}
          <Reveal
            variant="blur"
            className="order-2 flex flex-col justify-center gap-4 text-center sm:order-1 sm:text-left [&_img]:mx-auto sm:[&_img]:mx-0"
          >
            <SubHeading title="chef at your doorstep" />

            <h1 className="font-cormorant text-[2.25rem] font-bold capitalize leading-[1.15] tracking-[0.04em] text-white sm:text-[3rem] lg:text-[3.75rem] min-2000:text-[5rem]">
              Take Our <span className="text__shimmer">Chef &amp; Services</span> At
              Home &amp; Prepare Your Favourite Food!
            </h1>

            <p className="p__opensans max-w-[540px] text-graymuted max-sm:mx-auto">
              An expert chef, their crew and every instrument they need — sent
              to your kitchen for the evening. You pick the menu, we cook it
              where you live.
            </p>

            <div className="mt-2">
              <button type="button" className="btn__foody">
                Hire A Chef
              </button>
            </div>
          </Reveal>

          {/* Image section */}
          <div className="relative order-1 flex min-h-[450px] items-center justify-center sm:order-2">
            <div className="flex h-[300px] items-center justify-center overflow-hidden sm:h-[450px]">
              <img
                key={active.id}
                src={active.img}
                alt={active.name}
                className="mx-auto w-[300px] drop-shadow-[0_25px_40px_rgba(0,0,0,0.55)] sm:w-[450px] sm:scale-110 motion-safe:animate-zoom-in"
              />
            </div>

            <div className="absolute bottom-0 flex justify-center gap-4 rounded-full border border-golden/30 bg-richblack/80 p-2 backdrop-blur-sm lg:right-8 lg:top-1/2 lg:flex-col lg:py-2 lg:-translate-y-1/2">
              {ImageList.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  aria-label={`Show ${item.name}`}
                  aria-pressed={item.id === activeId}
                  onClick={() => setActiveId(item.id)}
                  className={`rounded-full p-1 transition-all duration-300 ease-out hover:scale-105 ${
                    item.id === activeId
                      ? "ring-2 ring-golden"
                      : "opacity-60 ring-1 ring-transparent hover:opacity-100"
                  }`}
                >
                  <img
                    src={item.img}
                    alt={item.name}
                    className="inline-block h-[70px] max-w-[70px] object-contain"
                  />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
