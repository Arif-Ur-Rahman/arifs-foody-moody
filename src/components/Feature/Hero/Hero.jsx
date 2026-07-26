import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

import HeroShowcase from "./HeroCard";
import { SubHeading, Reveal } from "../../../components";

// The word that cycles under the headline. Each one is a real perk with a page
// behind it further down; nothing here advertises something we don't have.
const PERKS = [
  "200% Cashback",
  "Special Day Gifts",
  "Deal Of The Day",
  "7 Days Order Bonus",
  "Chef At Your Table",
];

// Three claims that come straight from the perk pages, so the hero and the
// detail pages can't drift apart.
const STATS = [
  { value: "200%", label: "Cashback in Euro points" },
  { value: "50%", label: "Of a bill payable in points" },
  { value: "6", label: "Kitchens to spend them in" },
];

const Hero = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(
      () => setIndex((prev) => (prev + 1) % PERKS.length),
      2800
    );
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="app__bg relative overflow-hidden bg-richblack" id="features">
      {/* Warm haze behind the copy, the same one that sits under the home
          hero — it keeps the black from reading flat. */}
      <div className="pointer-events-none absolute -left-[10%] top-[-20%] h-[70vh] w-[70vh] rounded-full bg-[radial-gradient(circle,rgba(255,166,51,0.16)_0%,transparent_65%)]" />
      <div className="pointer-events-none absolute -right-[10%] bottom-[-25%] h-[60vh] w-[60vh] rounded-full bg-[radial-gradient(circle,rgba(220,202,135,0.12)_0%,transparent_65%)]" />

      <div className="section__padding relative mx-auto flex w-full max-w-[1400px] flex-col items-center gap-14 lg:flex-row lg:gap-10 lg:py-28">
        <Reveal variant="left" className="w-full lg:flex-1">
          <SubHeading title="Rewards worth staying for" />

          <h1 className="headtext__cormorant">Our Features</h1>

          {/* Fixed height so the swap doesn't shunt the paragraph below it. */}
          <p className="mt-2 flex h-[54px] items-center sm:h-[68px]">
            <span
              key={PERKS[index]}
              className="bg-[linear-gradient(90deg,#8C7434,#DCCA87,#FFF6DA,#DCCA87)] bg-[length:200%_auto] bg-clip-text font-cormorant text-[34px] font-bold leading-none tracking-[0.04em] text-transparent sm:text-[46px] motion-safe:animate-fade-in"
            >
              {PERKS[index]}
            </span>
          </p>

          <p className="p__opensans mt-6 max-w-[540px] normal-case text-graymuted">
            Every order you place earns something back — points that spend like
            money, a gift on the date that matters to you, and a bonus for the
            weeks you stay with us. Here is the whole list.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Link to="/Menu" className="btn__foody">
              Order Now
            </Link>
            <Link
              to="/Subscription"
              className="group inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.25em] text-white transition-colors duration-300 hover:text-golden"
            >
              See subscriptions
              <span
                aria-hidden="true"
                className="transition-transform duration-300 ease-out group-hover:translate-x-1.5"
              >
                &rarr;
              </span>
            </Link>
          </div>

          <dl className="mt-12 grid max-w-[540px] grid-cols-3 gap-4 border-t border-white/10 pt-8">
            {STATS.map((stat) => (
              <div key={stat.label}>
                <dt className="font-cormorant text-[30px] font-bold leading-none text-golden sm:text-[38px]">
                  {stat.value}
                </dt>
                <dd className="mt-2 text-[11px] leading-snug text-graymuted">
                  {stat.label}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <Reveal
          variant="fade"
          delay={150}
          className="flex w-full justify-center lg:flex-1"
        >
          <HeroShowcase />
        </Reveal>
      </div>
    </div>
  );
};

export default Hero;
