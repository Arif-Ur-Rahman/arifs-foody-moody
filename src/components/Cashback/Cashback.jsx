import React from "react";
import { Link } from "react-router-dom";
import { FaBalanceScale, FaCoins, FaCrown, FaRegClock } from "react-icons/fa";

import cashbackBanner from "../../assets/Food_Image/Cashback.webp";
import Footer from "../../container/Footer/Footer";
import Navbar from "../Navbar/Navbar";
import PreLoader from "../preLoader/PreLoader";
import Reveal from "../Reveal/Reveal";
import SubHeading from "../SubHeading/SubHeading";

// This page is the canonical statement of the cashback terms. `Feature/Steps`
// mirrors these same three steps and says so in its own comment, and the
// one-line summaries in `constants/account.js` and `FeatureCard` point here —
// so a rule that changes here has to change in those places too.
const STEPS = [
  {
    step: "01",
    title: "Order & Pay In Full",
    body: "Place an order from any of the six kitchens and settle the whole bill at checkout. Part payments don't qualify.",
  },
  {
    step: "02",
    title: "Earn Euro Points",
    body: "200% of what you paid lands in your account as Euro points, the moment the order is confirmed.",
  },
  {
    step: "03",
    title: "Spend Them Back",
    body: "Put points towards up to half of a later bill. They stay good for six months from the day you earn them.",
  },
];

// The four limits worth knowing before you count on the points. These used to
// sit as clauses inside two prose paragraphs, where the half-a-bill cap and the
// no-stacking rule were easy to read straight past.
const TERMS = [
  {
    icon: FaCrown,
    title: "Subscribers Only",
    body: "The 200% rate is written for clients on a standing plan. Basic, Standard and Premium all earn it.",
  },
  {
    icon: FaBalanceScale,
    title: "Half A Bill, Max",
    body: "Points cover up to 50% of any future order. The remainder is settled the usual way.",
  },
  {
    icon: FaRegClock,
    title: "Six Months To Use Them",
    body: "Every point expires six months after the order that earned it, counted from the day it lands.",
  },
  {
    icon: FaCoins,
    title: "Points Don't Earn Points",
    body: "An order part-paid with Euro points earns none of its own. Pay a bill in full to keep the cycle going.",
  },
];

const Cashback = () => (
  <>
    <PreLoader
      title1="200%"
      title2="Cash-Back"
      title3="Offer"
      assets={[cashbackBanner]}
    />
    <Navbar />

    <main className="bg-richblack">
      {/* Hero — the banner carries the offer, rather than sitting above the page
          as a bare full-width image with the headline stacked underneath it. */}
      <section className="relative isolate overflow-hidden">
        <img
          src={cashbackBanner}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 -z-10 h-full w-full object-cover"
        />
        {/* Two stacked scrims: one to seat the text against a busy food photo,
            one to blend the image into the richblack section that follows. */}
        <div className="absolute inset-0 -z-10 bg-richblack/75" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-richblack/40 via-transparent to-richblack" />

        <div className="section__padding mx-auto flex w-full max-w-[1200px] flex-col items-center text-center">
          <Reveal variant="fade" className="flex flex-col items-center">
            <SubHeading title="For subscribed clients" />
            <h1 className="headtext__cormorant text__shimmer">200% Cashback</h1>
          </Reveal>

          <Reveal
            as="p"
            variant="fade"
            delay={150}
            className="mt-6 max-w-[640px] font-opensans text-base leading-relaxed text-graymuted sm:text-lg"
          >
            Settle a bill in full and twice what you paid comes back as Euro
            points — ready to spend on the next order, with no codes and nothing
            to claim.
          </Reveal>

          <Reveal
            variant="fade"
            delay={300}
            className="mt-10 flex flex-wrap items-center justify-center gap-4"
          >
            <Link to="/Menu" className="btn__foody">
              Start Earning
            </Link>
            <Link
              to="/Subscription"
              className="font-opensans text-sm font-bold uppercase tracking-[0.08em] text-golden underline-offset-8 transition-colors duration-300 hover:text-white hover:underline"
            >
              See the plans
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="relative overflow-hidden">
        {/* The same warm band the Feature page draws behind its step row, so the
            two tellings of these rules read as one offer. */}
        <div className="pointer-events-none absolute left-1/2 top-0 h-[40vh] w-[120vh] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse,rgba(220,202,135,0.10)_0%,transparent_70%)]" />

        <div className="section__padding relative mx-auto w-full max-w-[1200px]">
          <Reveal variant="blur" className="mx-auto mb-14 max-w-[720px] text-center">
            <SubHeading title="No codes, no claiming" />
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
                {/* Drawn only where there is a next step to point at. */}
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

      <section className="border-t border-white/5">
        <div className="section__padding mx-auto w-full max-w-[1200px]">
          <Reveal variant="blur" className="mx-auto mb-14 max-w-[720px] text-center">
            <SubHeading title="Before you count on them" />
            <h2 className="headtext__cormorant">Good To Know</h2>
          </Reveal>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {TERMS.map((term, i) => {
              const Icon = term.icon;
              return (
                <Reveal
                  key={term.title}
                  variant="up"
                  delay={i * 100}
                  className="flex gap-5 rounded-2xl border border-white/10 bg-white/[0.03] p-7"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-golden/10 text-golden">
                    <Icon size={20} aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-cormorant text-[22px] font-bold capitalize tracking-[0.04em] text-golden">
                      {term.title}
                    </h3>
                    <p className="mt-2 font-opensans text-sm leading-relaxed text-graymuted">
                      {term.body}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>

          <Reveal variant="fade" delay={200} className="mt-14 text-center">
            <Link to="/Menu" className="btn__foody">
              Order & Earn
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

export default Cashback;
