import React from "react";
import { Link } from "react-router-dom";
import { FaGift, FaRegCalendarCheck, FaRegClock } from "react-icons/fa";

import OfferBanner from "../../../assets/Banner/7_Day_order_in_a_row_Bonus.webp";
import Footer from "../../../container/Footer/Footer";
import Navbar from "../../Navbar/Navbar";
import Reveal from "../../Reveal/Reveal";
import SubHeading from "../../SubHeading/SubHeading";

// The streak as `FeatureCard` states it: seven days running, the eighth brings
// a bonus, and the count starts itself. Change a rule here and it changes on
// the feature card too.
const STEPS = [
  {
    step: "01",
    title: "Order Seven Days Running",
    body: "Any order, from any of the six kitchens, counts towards the day it was placed on.",
  },
  {
    step: "02",
    title: "The Streak Counts Itself",
    body: "Nothing to opt into and nothing to claim — the run starts on your first order and tracks from there.",
  },
  {
    step: "03",
    title: "The Eighth Is On Us",
    body: "Complete the week and a bonus dish arrives free with your next order.",
  },
];

const TERMS = [
  {
    icon: FaRegCalendarCheck,
    title: "Consecutive Days, Not Orders",
    body: "Seven separate days in a row. Two orders on one day still count as that one day.",
  },
  {
    icon: FaRegClock,
    title: "A Missed Day Resets It",
    body: "Skip a day and the count starts again from your next order. Nothing else is lost.",
  },
  {
    icon: FaGift,
    title: "One Bonus Per Run",
    body: "Each completed week earns one bonus dish. Finish another week and it comes round again.",
  },
];

const SevenOrder = () => (
  <>
    <Navbar />

    <main className="bg-richblack">
      {/* Hero */}
      <section className="relative isolate overflow-hidden">
        <img
          src={OfferBanner}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 -z-10 h-full w-full object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-richblack/75" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-richblack/40 via-transparent to-richblack" />

        <div className="section__padding mx-auto flex w-full max-w-[1200px] flex-col items-center text-center">
          <Reveal variant="fade" className="flex flex-col items-center">
            <SubHeading title="A week in a row" />
            <h1 className="headtext__cormorant text__shimmer">
              7 Days Order Bonus
            </h1>
          </Reveal>

          <Reveal
            as="p"
            variant="fade"
            delay={150}
            className="mt-6 max-w-[640px] font-opensans text-base leading-relaxed text-graymuted sm:text-lg"
          >
            Order seven days running and the eighth brings a bonus on the house.
            The streak counts automatically from your first order.
          </Reveal>

          <Reveal variant="fade" delay={300} className="mt-10">
            <Link to="/Menu" className="btn__foody">
              Start The Streak
            </Link>
          </Reveal>
        </div>
      </section>

      {/* How it works */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute left-1/2 top-0 h-[40vh] w-[120vh] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse,rgba(220,202,135,0.10)_0%,transparent_70%)]" />

        <div className="section__padding relative mx-auto w-full max-w-[1200px]">
          <Reveal variant="blur" className="mx-auto mb-14 max-w-[720px] text-center">
            <SubHeading title="Nothing to claim" />
            <h2 className="headtext__cormorant">How It Works</h2>
          </Reveal>

          <ol className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {STEPS.map((item, i) => (
              <Reveal
                as="li"
                key={item.step}
                variant="up"
                delay={i * 120}
                className="relative rounded-2xl border border-white/10 bg-white/[0.03] p-8"
              >
                {i < STEPS.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute right-[-1.6rem] top-1/2 hidden h-px w-8 bg-gradient-to-r from-golden/50 to-transparent md:block"
                  />
                )}

                <span className="font-cormorant text-[44px] font-bold leading-none text-golden/35">
                  {item.step}
                </span>
                <h3 className="mt-4 font-cormorant text-[24px] font-bold capitalize tracking-[0.04em] text-golden">
                  {item.title}
                </h3>
                <p className="mt-3 font-opensans text-sm leading-relaxed text-graymuted">
                  {item.body}
                </p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* The limits */}
      <section className="border-t border-white/5">
        <div className="section__padding mx-auto w-full max-w-[1200px]">
          <Reveal variant="blur" className="mx-auto mb-14 max-w-[720px] text-center">
            <SubHeading title="Before you count on it" />
            <h2 className="headtext__cormorant">Good To Know</h2>
          </Reveal>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {TERMS.map((term, i) => {
              const Icon = term.icon;
              return (
                <Reveal
                  key={term.title}
                  variant="up"
                  delay={i * 100}
                  className="rounded-2xl border border-white/10 bg-white/[0.03] p-7"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-golden/10 text-golden">
                    <Icon size={20} aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 font-cormorant text-[22px] font-bold capitalize tracking-[0.04em] text-golden">
                    {term.title}
                  </h3>
                  <p className="mt-2 font-opensans text-sm leading-relaxed text-graymuted">
                    {term.body}
                  </p>
                </Reveal>
              );
            })}
          </div>

          <Reveal variant="fade" delay={200} className="mt-14 text-center">
            <Link to="/Menu" className="btn__foody">
              Place An Order
            </Link>
            <p className="mx-auto mt-6 max-w-[560px] font-opensans text-xs leading-relaxed text-graytext">
              Terms and conditions apply. Offer subject to change without prior
              notice.
            </p>
          </Reveal>
        </div>
      </section>
    </main>

    <Footer />
  </>
);

export default SevenOrder;
