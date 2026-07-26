import React from "react";
import { Link } from "react-router-dom";
import { FaClock, FaGlobeAsia, FaUserTie, FaGift } from "react-icons/fa";

import { SubHeading, Reveal } from "../../../components";
import { CUISINE_LIST } from "../../../constants";

// Each promise points at the page that actually keeps it, so the section is a
// way into the site rather than four decorative boxes. The icons are
// react-icons, like everywhere else — the old markup used Font Awesome 4
// `<i class="fa fa-clock-o">` classes, and that stylesheet is not loaded
// anywhere in this project, so those icons rendered as empty green circles.
const PROMISES = [
  {
    icon: FaClock,
    title: "Fresh, All Day",
    body: "Every kitchen cooks to order, from the first ticket of the day to the last.",
    to: "/menu",
    cta: "See the menu",
  },
  {
    icon: FaGlobeAsia,
    title: "Six Kitchens, One Bill",
    body: `${CUISINE_LIST.length} cuisines share a single cart — order Dhaka and Tokyo in the same basket.`,
    to: "/menu",
    cta: "Pick a kitchen",
  },
  {
    icon: FaUserTie,
    title: "A Chef At Your Table",
    body: "Book a chef, their crew and every instrument they need, sent to your own kitchen.",
    to: "/shef",
    cta: "Hire a chef",
  },
  {
    icon: FaGift,
    title: "Regulars Eat Better",
    body: "Membership turns every order into points, free delivery and occasion gifts.",
    to: "/Subscription",
    cta: "Compare plans",
  },
];

const Headline = () => (
  <section className="relative overflow-hidden bg-richblack">
    <div className="section__padding relative mx-auto w-full max-w-[1200px]">
      <Reveal variant="blur" className="mx-auto mb-14 max-w-[680px] text-center [&_img]:mx-auto">
        <SubHeading title="what you can hold us to" />
        <h2 className="headtext__cormorant">Our Promises</h2>
      </Reveal>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {PROMISES.map((promise, index) => {
          const PromiseIcon = promise.icon;

          return (
            <Reveal key={promise.title} variant="up" delay={index * 110}>
              {/* The lift lives on this inner card, not on the <Reveal>: the
                  entrance keyframes fill forwards and would win over a hover
                  transform on the same element. */}
              <Link
                to={promise.to}
                className="group flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition-all duration-300 ease-out hover:-translate-y-2 hover:border-golden/60 hover:bg-white/[0.06] hover:shadow-[0_25px_55px_-25px_rgba(220,202,135,0.45)]"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-full border border-golden/40 bg-golden/10 text-[20px] text-golden transition-transform duration-300 ease-out group-hover:scale-110">
                  <PromiseIcon />
                </span>

                <h3 className="mt-5 font-cormorant text-[24px] font-bold capitalize tracking-[0.04em] text-golden">
                  {promise.title}
                </h3>
                <p className="mt-3 flex-1 font-opensans text-sm leading-relaxed text-graymuted">
                  {promise.body}
                </p>

                <span className="mt-5 font-opensans text-[11px] uppercase tracking-[0.18em] text-white/70 transition-colors duration-300 group-hover:text-golden">
                  {promise.cta} &rarr;
                </span>
              </Link>
            </Reveal>
          );
        })}
      </div>

      {/* --- The six kitchens themselves, read off the same module the /Menu
              grid renders, each flag a way straight into that cuisine. --- */}
      <Reveal
        variant="fade"
        delay={200}
        className="mt-12 flex flex-wrap items-center justify-center gap-x-8 gap-y-5 rounded-2xl border border-white/10 bg-white/[0.02] px-6 py-5"
      >
        {CUISINE_LIST.map((cuisine) => (
          <Link
            key={cuisine.name}
            to={cuisine.to}
            className="group flex items-center gap-2.5"
            title={cuisine.tagline}
          >
            <img
              src={cuisine.flag}
              alt=""
              className="h-7 w-10 shrink-0 rounded-[3px] object-cover ring-1 ring-white/15 transition-transform duration-300 ease-out group-hover:scale-110"
            />
            <span className="font-cormorant text-[17px] font-bold capitalize tracking-[0.04em] text-white transition-colors duration-300 group-hover:text-golden">
              {cuisine.name}
            </span>
          </Link>
        ))}
      </Reveal>
    </div>
  </section>
);

export default Headline;
