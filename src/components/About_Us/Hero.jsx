import React from "react";
import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";

import heroImage from "../../assets/About/about-item.png";
import { SubHeading, Reveal } from "../../components";
import { CUISINE_LIST } from "../../constants";
import { CHEFS, SERVICES } from "../../constants/chef";
import { PLANS } from "../../constants/plans";

// Every number is counted off the same modules the rest of the site renders,
// so the page cannot claim a seventh kitchen or a fourth chef that does not
// exist anywhere else.
const FIGURES = [
  { value: CUISINE_LIST.length, label: "Kitchens under one roof" },
  { value: CHEFS.length, label: "Chefs who cook at yours" },
  { value: SERVICES.length, label: "Services that travel with them" },
  { value: PLANS.length, label: "Membership tiers" },
];

const Hero = () => (
  // The old hero was white with white type on it, so the headline was
  // invisible; it now sits on the same dark plate as every other page.
  <header className="app__bg section__padding relative w-full overflow-hidden">
    {/* A pool of warm light behind the plate, the same device the feature
        page uses to lift a section off the black. */}
    <div className="pointer-events-none absolute right-[-10%] top-[-10%] h-[70vh] w-[70vh] rounded-full bg-[radial-gradient(circle,rgba(220,202,135,0.14)_0%,transparent_65%)]" />

    <div className="relative mx-auto w-full max-w-[1280px]">
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
        <Reveal
          variant="blur"
          className="order-2 text-center lg:order-1 lg:text-left [&_img]:mx-auto lg:[&_img]:mx-0"
        >
          <SubHeading title="who we are" />

          <h1 className="font-cormorant text-[2.4rem] font-bold capitalize leading-[1.12] tracking-[0.04em] text-white sm:text-[3.2rem] lg:text-[3.8rem] min-2000:text-[5.5rem]">
            Foody Moody: <span className="text__shimmer">Every Bite</span> Tells
            A Story
          </h1>

          <p className="p__opensans mx-auto mt-6 max-w-[560px] normal-case text-graymuted lg:mx-0">
            Six kitchens, one dining room. What began as a family table has
            grown into a restaurant that cooks Dhaka, Delhi, Rotterdam, Tokyo,
            Bangkok and Guangzhou under a single roof — and will send a chef to
            yours when the occasion asks for it.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
            <Link to="/Feature" className="btn__foody">
              Our Features <FaArrowRight className="ml-1 inline-block align-[-1px]" />
            </Link>
            <Link
              to="/menu"
              className="nav__link font-opensans text-sm font-bold uppercase tracking-[0.16em] text-golden transition-colors duration-300 hover:text-white"
            >
              Browse the menu
            </Link>
          </div>
        </Reveal>

        {/* The plate turns slowly, so its bounding box is wider than its
            layout box — clip it here or it pushes a horizontal scrollbar onto
            the page. */}
        <div className="order-1 flex justify-center overflow-hidden lg:order-2">
          <img
            src={heroImage}
            alt="A plate of Foody Moody dishes"
            className="w-[85%] max-w-[520px] object-contain drop-shadow-[0_25px_45px_rgba(0,0,0,0.6)] motion-safe:animate-spin-slow"
          />
        </div>
      </div>

      {/* --- The restaurant in four numbers, counted from the site's own data. */}
      <div className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-golden/20 bg-white/10 md:grid-cols-4">
        {FIGURES.map((figure, index) => (
          <Reveal
            key={figure.label}
            variant="fade"
            delay={index * 110}
            className="bg-[#0b0b0b] px-5 py-6 text-center"
          >
            <p className="font-cormorant text-[42px] font-bold leading-none text-golden">
              {figure.value}
            </p>
            <p className="mt-2 font-opensans text-[12px] uppercase tracking-[0.14em] text-graymuted">
              {figure.label}
            </p>
          </Reveal>
        ))}
      </div>
    </div>
  </header>
);

export default Hero;
