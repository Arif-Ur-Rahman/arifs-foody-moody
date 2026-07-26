import React from "react";
import { Link } from "react-router-dom";

import { SubHeading, Reveal } from "../../../components";

// The rules as they are written on the cashback page, in the order a customer
// meets them. If those terms change, they change here too.
const STEPS = [
  {
    step: "01",
    title: "Order & Pay In Full",
    body: "Place an order from any of the six kitchens and settle the whole bill at checkout.",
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

const Steps = () => (
  <section className="relative overflow-hidden bg-richblack">
    {/* A single warm band behind the row, to separate this section from the
        card grid above it without introducing another background image. */}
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
            {/* The connector between steps, drawn only where there is a next
                step to point at. */}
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

      <Reveal variant="fade" delay={200} className="mt-14 text-center">
        <Link to="/Menu" className="btn__foody">
          Start Earning
        </Link>
        <p className="mt-6 font-opensans text-xs text-graytext">
          Orders paid with points don't earn points. Terms subject to change
          without prior notice.
        </p>
      </Reveal>
    </div>
  </section>
);

export default Steps;
