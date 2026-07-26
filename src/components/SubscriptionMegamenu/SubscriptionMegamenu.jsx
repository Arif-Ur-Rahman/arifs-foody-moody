import React from "react";
import { Link } from "react-router-dom";
import { FaCheck } from "react-icons/fa";

// The tiers, prices and perks come from the same module the /Subscription page
// renders, so this panel can never advertise a plan or a price that does not
// exist on the page it links to.
import { FEATURES, PERKS, PLANS, highlightFor } from "../../constants/plans";

const SubscriptionMegamenu = () => (
  // Opacity-only entrance: this panel is centred with `-translate-x-1/2`, and
  // a transform-based animation would replace that and shunt it sideways.
  //
  // The `before:` strip is a hover bridge, not decoration. The panel opens on
  // the parent <li>'s hover, and the `mt-3` gap below the link belongs to
  // neither box — so without something spanning it, the pointer leaves the
  // <li> subtree on its way down here and the menu closes before it can be
  // used. Same fix as Megamenu.
  <div className="absolute left-1/2 top-full z-[3] mt-3 w-[min(90vw,700px)] -translate-x-1/2 cursor-default rounded-2xl border border-golden/25 bg-[#0b0b0b]/95 shadow-[0_35px_70px_-20px_rgba(0,0,0,0.9)] backdrop-blur-xl before:absolute before:-top-3 before:left-0 before:h-3 before:w-full before:content-[''] motion-safe:animate-fade-in">
    <div className="overflow-hidden rounded-2xl">
      {/* Gold filament along the top edge, echoing the logo's foil. */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-golden to-transparent" />

      <div className="p-5">
        <div className="mb-4 flex items-baseline justify-between gap-4">
          <h3 className="shrink-0 font-cormorant text-[26px] font-bold capitalize tracking-[0.04em] text-golden">
            Membership Plans
          </h3>
          <div className="h-px flex-1 bg-gradient-to-r from-golden/40 to-transparent" />
          <Link
            to="/Subscription"
            className="nav__link shrink-0 text-[11px] uppercase tracking-[0.2em] text-graymuted transition-colors duration-300 hover:text-golden"
          >
            Compare all
          </Link>
        </div>

        {/* --- The three tiers, cheapest first, so the row reads as a ladder. */}
        <div className="grid grid-cols-3 gap-3">
          {PLANS.map((plan, index) => {
            const PlanIcon = plan.icon;

            return (
              <Link
                key={plan.name}
                to="/Subscription"
                // No hover transform here: the entrance animation fills
                // forwards and would win over it. The lift lives on nothing —
                // border, background and glow carry the hover instead.
                className={`group relative flex flex-col rounded-xl border p-3.5 transition-colors duration-300 motion-safe:animate-fade-up ${
                  plan.popular
                    ? "border-golden/60 bg-golden/[0.07] hover:border-golden hover:bg-golden/[0.12]"
                    : "border-white/10 bg-white/[0.03] hover:border-golden/50 hover:bg-white/[0.07]"
                }`}
                style={{ animationDelay: `${index * 70}ms` }}
              >
                {plan.popular && (
                  <span className="absolute -top-2 right-3 rounded-full bg-golden px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.12em] text-richblack">
                    Popular
                  </span>
                )}

                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-golden/40 bg-golden/10 text-[13px] text-golden">
                    <PlanIcon />
                  </span>
                  <h4 className="truncate font-cormorant text-[19px] font-bold capitalize tracking-[0.04em] text-white transition-colors duration-300 group-hover:text-golden">
                    {plan.name}
                  </h4>
                </div>

                <p className="mt-2 line-clamp-2 text-[11px] leading-tight text-graymuted">
                  {plan.tagline}
                </p>

                <div className="mt-3 flex items-baseline gap-1 text-white">
                  <span className="text-[13px] text-golden">$</span>
                  <span className="font-cormorant text-[28px] font-bold leading-none">
                    {plan.monthly.toFixed(2)}
                  </span>
                  <span className="text-[11px] text-graymuted">/mo</span>
                </div>

                <div className="my-3 h-px w-full bg-white/10" />

                {/* What this tier actually buys you: how far down the shared
                    feature list it reaches, and the line it unlocks. */}
                <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-golden/80">
                  {plan.included} of {FEATURES.length} perks
                </p>
                <p className="mt-1.5 flex items-start gap-1.5 text-[11px] leading-tight text-crimson/80">
                  <FaCheck className="mt-0.5 shrink-0 text-[9px] text-golden" />
                  {highlightFor(plan)}
                </p>
              </Link>
            );
          })}
        </div>
      </div>

      {/* --- Everything every tier gets, so the cheapest card does not read
              as the stripped-down one. */}
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-white/10 bg-white/[0.02] px-5 py-3">
        {PERKS.map((perk) => {
          const PerkIcon = perk.icon;

          return (
            <span
              key={perk.title}
              className="flex items-center gap-2 text-[11px] text-graymuted"
              title={perk.text}
            >
              <PerkIcon className="shrink-0 text-[12px] text-golden/70" />
              {perk.title}
            </span>
          );
        })}
      </div>
    </div>
  </div>
);

export default SubscriptionMegamenu;
