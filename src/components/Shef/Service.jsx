import React from "react";
import { SubHeading, Reveal } from "../../components";

// Shared with the navbar's chef megamenu, so the panel can only ever preview
// services this section actually renders.
import { SERVICES } from "../../constants/chef";

const Services = () => {
  return (
    <>
      <span id="services"></span>
      <div className="section__padding w-full bg-richblack py-10">
        <Reveal variant="blur" className="mx-auto mb-20 w-full text-center [&_img]:mx-auto">
          <SubHeading title="what comes with your chef" />
          <h1 className="headtext__cormorant">Our Services</h1>
          <p className="p__opensans mx-auto mt-4 max-w-[640px] text-graymuted">
            You can take our Chef at your home, including the following
            services:
          </p>
        </Reveal>

        <div className="mb-24 grid grid-cols-1 place-items-center gap-12 px-4 sm:grid-cols-2 sm:px-6 md:gap-5 lg:grid-cols-4">
          {SERVICES.map((service, index) => (
            <Reveal
              key={service.id}
              variant="up"
              delay={index * 120}
              className="w-full max-w-[300px]"
            >
              <div className="group relative h-full rounded-2xl border border-golden/20 bg-[#141414] shadow-[0_18px_45px_-25px_rgba(0,0,0,0.9)] transition-all duration-300 ease-out hover:-translate-y-2 hover:border-golden hover:shadow-[0_25px_55px_-25px_rgba(220,202,135,0.45)]">
                <div className="h-[100px]">
                  <img
                    src={service.img}
                    alt={service.name}
                    className="mx-auto block h-[220px] w-full max-w-[250px] -translate-y-14 object-contain transition-transform duration-300 group-hover:rotate-6 group-hover:scale-105"
                  />
                </div>
                <div className="p-4 text-center">
                  <h1 className="mt-16 font-cormorant text-2xl font-bold capitalize tracking-[0.04em] text-golden transition-colors duration-300 group-hover:text-white">
                    {service.name}
                  </h1>
                  <p className="p__opensans mt-2 text-sm normal-case text-graymuted transition-colors duration-300 group-hover:text-crimson">
                    {service.description}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </>
  );
};

export default Services;
