import React from "react";
import { Link } from "react-router-dom";

import Image from "../../../assets/About/about-item-menu.png";
import { SubHeading, Reveal } from "../../../components";

// The three chapters of the story the home page's "Our History" panel opens —
// a family table, six kitchens, and the chef who now leaves the building. No
// invented dates: the site nowhere claims a founding year.
const CHAPTERS = [
  {
    title: "It started at a family table",
    body: "One kitchen, a handful of recipes, and a rule we still cook by: serve people the plate you would put in front of your own family.",
  },
  {
    title: "Then the table got longer",
    body: "Cooks from six countries joined it, each keeping their own kitchen and their own spice cupboard — and sharing one cart at checkout.",
  },
  {
    title: "Now the kitchen travels",
    body: "Book a chef and the whole thing packs up and comes to you: the cook, the crew, the instruments and the shopping.",
  },
];

const More = () => (
  <section className="app__bg section__padding relative w-full overflow-hidden">
    {/* Warm light behind the plate, in place of the flat yellow wedge this
        section used to carry. */}
    <div className="pointer-events-none absolute left-[-15%] top-1/4 h-[60vh] w-[60vh] rounded-full bg-[radial-gradient(circle,rgba(220,202,135,0.12)_0%,transparent_65%)]" />

    <div className="relative mx-auto grid w-full max-w-[1280px] grid-cols-1 items-center gap-12 lg:grid-cols-2">
      {/* The plate turns, so its bounding box outgrows its layout box — the
          overflow clip keeps it from pushing a horizontal scrollbar. */}
      <div className="flex justify-center overflow-hidden">
        <img
          src={Image}
          alt="A spread of dishes from the Foody Moody menu"
          className="w-[85%] max-w-[520px] object-contain drop-shadow-[0_25px_45px_rgba(0,0,0,0.6)] motion-safe:animate-spin-slow"
        />
      </div>

      <div>
        <Reveal variant="blur" className="text-center lg:text-left [&_img]:mx-auto lg:[&_img]:mx-0">
          <SubHeading title="our history" />
          <h2 className="font-cormorant text-[2rem] font-bold capitalize leading-[1.15] tracking-[0.04em] text-golden sm:text-[2.6rem] min-2000:text-[4rem]">
            Tasty Food Is A Challenge, And We Take It Every Service
          </h2>
          <p className="p__opensans mt-5 max-w-[560px] normal-case text-graymuted max-lg:mx-auto">
            Nothing here is cooked from a shortcut. Every kitchen keeps its own
            cook, its own pans and its own way of getting a dish right.
          </p>
        </Reveal>

        <ol className="mt-8 list-none">
          {CHAPTERS.map((chapter, index) => (
            <Reveal
              as="li"
              key={chapter.title}
              variant="up"
              delay={index * 120}
              className="relative flex gap-4 pb-7 last:pb-0"
            >
              {/* Gold thread joining one chapter to the next; not drawn under
                  the last, which has nothing to join to. */}
              {index < CHAPTERS.length - 1 && (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-[19px] top-11 h-[calc(100%-2.75rem)] w-px bg-gradient-to-b from-golden/45 to-transparent"
                />
              )}

              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-golden/40 bg-golden/10 font-cormorant text-[17px] font-bold text-golden">
                {index + 1}
              </span>

              <div className="min-w-0">
                <h3 className="font-cormorant text-[21px] font-bold capitalize tracking-[0.04em] text-white">
                  {chapter.title}
                </h3>
                <p className="mt-1.5 font-opensans text-sm leading-relaxed text-graymuted">
                  {chapter.body}
                </p>
              </div>
            </Reveal>
          ))}
        </ol>

        <Reveal variant="fade" delay={200} className="mt-4 flex flex-wrap gap-4 max-lg:justify-center">
          <Link to="/shef" className="btn__foody">
            Meet Our Chefs
          </Link>
          <Link
            to="/Feature"
            className="nav__link self-center font-opensans text-sm font-bold uppercase tracking-[0.16em] text-golden transition-colors duration-300 hover:text-white"
          >
            What we offer
          </Link>
        </Reveal>
      </div>
    </div>
  </section>
);

export default More;
