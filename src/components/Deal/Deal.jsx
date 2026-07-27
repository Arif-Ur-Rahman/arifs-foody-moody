import React from "react";
import { Link } from "react-router-dom";
import { FaRegClock, FaTag, FaUtensils } from "react-icons/fa";

import dealBanner from "../../assets/Banner/Deal_of_the_day.webp";
import offerimg from "../../assets/Banner/Image.png";
import Footer from "../../container/Footer/Footer";
import Navbar from "../Navbar/Navbar";
import Reveal from "../Reveal/Reveal";
import SubHeading from "../SubHeading/SubHeading";
import { CUISINE_LIST } from "../../constants";

// What the deal actually is, as `FeatureCard` states it: one dish a day, a
// different kitchen each time, priced to move.
//
// There is no menu backend here, so this page deliberately describes the
// mechanic and sends people to the kitchen rota below rather than naming a
// dish and a price — the previous version filled that gap with lorem ipsum
// and a literal "Price: $XX.XX".
const RULES = [
  {
    icon: FaRegClock,
    title: "New Every Morning",
    body: "The deal changes at opening and stands until close. Miss it and it's gone — tomorrow's comes from a different kitchen.",
  },
  {
    icon: FaUtensils,
    title: "A Different Kitchen Daily",
    body: "The pick rotates across all six kitchens, so a week of deals is a week of six cuisines.",
  },
  {
    icon: FaTag,
    title: "Priced To Move",
    body: "One dish, cut to its keenest price of the day. No code to enter — the price you see on the menu is the deal.",
  },
];

const Deal = () => (
  <>
    <Navbar />

    <main className="bg-richblack">
      {/* Hero */}
      <section className="relative isolate overflow-hidden">
        <img
          src={dealBanner}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 -z-10 h-full w-full object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-richblack/75" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-richblack/40 via-transparent to-richblack" />

        <div className="section__padding mx-auto flex w-full max-w-[1200px] flex-col items-center text-center">
          <Reveal variant="fade" className="flex flex-col items-center">
            <SubHeading title="New every morning" />
            <h1 className="headtext__cormorant text__shimmer">
              Deal Of The Day
            </h1>
          </Reveal>

          <Reveal
            as="p"
            variant="fade"
            delay={150}
            className="mt-6 max-w-[640px] font-opensans text-base leading-relaxed text-graymuted sm:text-lg"
          >
            One dish picked each day and priced to move, pulled from a different
            kitchen every time.
          </Reveal>

          <Reveal variant="fade" delay={300} className="mt-10">
            <Link to="/Menu" className="btn__foody">
              See Today's Menu
            </Link>
          </Reveal>
        </div>
      </section>

      {/* How the deal works */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute left-1/2 top-0 h-[40vh] w-[120vh] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse,rgba(220,202,135,0.10)_0%,transparent_70%)]" />

        <div className="section__padding relative mx-auto w-full max-w-[1200px]">
          <Reveal variant="blur" className="mx-auto mb-14 max-w-[720px] text-center">
            <SubHeading title="One dish, one day" />
            <h2 className="headtext__cormorant">How The Deal Works</h2>
          </Reveal>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {RULES.map((rule, i) => {
              const Icon = rule.icon;
              return (
                <Reveal
                  key={rule.title}
                  variant="up"
                  delay={i * 120}
                  className="rounded-2xl border border-white/10 bg-white/[0.03] p-8"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-golden/10 text-golden">
                    <Icon size={20} aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 font-cormorant text-[24px] font-bold capitalize tracking-[0.04em] text-golden">
                    {rule.title}
                  </h3>
                  <p className="mt-3 font-opensans text-sm leading-relaxed text-graymuted">
                    {rule.body}
                  </p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* The rota — read from the same cuisine list the /Menu grid uses, so a
          kitchen added there shows up here without a second edit. */}
      <section className="border-t border-white/5">
        <div className="section__padding mx-auto w-full max-w-[1200px]">
          <div className="flex flex-col items-center gap-12 lg:flex-row lg:gap-16">
            <Reveal variant="left" className="w-full lg:flex-1">
              <img
                src={offerimg}
                alt="Today's featured plate"
                className="h-auto w-full rounded-2xl border border-white/10"
              />
            </Reveal>

            <div className="w-full lg:flex-[1.2]">
              <Reveal variant="right">
                <SubHeading title="Six kitchens in rotation" />
                <h2 className="headtext__cormorant">Where It Comes From</h2>
                <p className="mt-6 font-opensans text-sm leading-relaxed text-graymuted sm:text-base">
                  Each morning the pick moves to another kitchen. Follow whichever
                  one you're in the mood for — the day's deal is marked on its
                  menu.
                </p>
              </Reveal>

              <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {CUISINE_LIST.map((cuisine, i) => (
                  <Reveal
                    as={Link}
                    key={cuisine.name}
                    to={cuisine.to}
                    variant="up"
                    delay={i * 80}
                    className="flex items-center gap-4 rounded-xl border border-white/10 bg-white/[0.03] p-4 transition-colors duration-300 hover:border-golden/50 hover:bg-white/[0.07]"
                  >
                    <img
                      src={cuisine.flag}
                      alt=""
                      aria-hidden="true"
                      className="h-7 w-10 shrink-0 rounded-sm object-cover"
                    />
                    <span>
                      <span className="block font-cormorant text-[20px] font-bold capitalize tracking-[0.04em] text-golden">
                        {cuisine.name}
                      </span>
                      <span className="block font-opensans text-xs text-graymuted">
                        {cuisine.tagline}
                      </span>
                    </span>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>

          <Reveal variant="fade" delay={200} className="mt-16 text-center">
            <Link to="/Menu" className="btn__foody">
              Browse The Menu
            </Link>
            <p className="mx-auto mt-6 max-w-[560px] font-opensans text-xs leading-relaxed text-graytext">
              One deal per day while it lasts. Terms and conditions apply. Offer
              subject to change without prior notice.
            </p>
          </Reveal>
        </div>
      </section>
    </main>

    <Footer />
  </>
);

export default Deal;
