import React from "react";
import { Link } from "react-router-dom";

// The chefs, the services and the booking steps come from the same module the
// /shef page renders, so this panel can never advertise a chef or a service
// that does not exist on the page it links to.
import { CHEFS, SERVICES, STEPS } from "../../constants/chef";

const ChefMegamenu = () => (
  // Anchored to the link's right edge, not centred: this is the last item in
  // the nav, and a `-translate-x-1/2` panel this wide would hang off the right
  // of the viewport.
  //
  // The `before:` strip is a hover bridge, not decoration. The panel opens on
  // the parent <li>'s hover, and the `mt-3` gap below the link belongs to
  // neither box — so without something spanning it, the pointer leaves the
  // <li> subtree on its way down here and the menu closes before it can be
  // used. Same fix as Megamenu.
  <div className="absolute right-0 top-full z-[3] mt-3 w-[min(88vw,760px)] cursor-default rounded-2xl border border-golden/25 bg-[#0b0b0b]/95 shadow-[0_35px_70px_-20px_rgba(0,0,0,0.9)] backdrop-blur-xl before:absolute before:-top-3 before:left-0 before:h-3 before:w-full before:content-[''] motion-safe:animate-fade-in">
    <div className="overflow-hidden rounded-2xl">
      {/* Gold filament along the top edge, echoing the logo's foil. */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-golden to-transparent" />

      <div className="p-5">
        <div className="mb-4 flex items-baseline justify-between gap-4">
          <h3 className="shrink-0 font-cormorant text-[26px] font-bold capitalize tracking-[0.04em] text-golden">
            Chef At Home
          </h3>
          <div className="h-px flex-1 bg-gradient-to-r from-golden/40 to-transparent" />
          <Link
            to="/shef"
            className="nav__link shrink-0 text-[11px] uppercase tracking-[0.2em] text-graymuted transition-colors duration-300 hover:text-golden"
          >
            Book a chef
          </Link>
        </div>

        <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,236px)] gap-5">
          {/* --- What comes with the chef. The service illustrations are the
                  same ones the page leads with, so the menu looks like a
                  preview of it rather than a second design. --- */}
          <div className="grid grid-cols-2 gap-2">
            {SERVICES.map((service, index) => (
              <Link
                key={service.id}
                to="/shef"
                // No hover transform: the entrance animation fills forwards and
                // would win over it. Border and background carry the hover.
                className="group flex items-center gap-3 rounded-xl border border-white/5 bg-white/[0.03] p-2 transition-colors duration-300 hover:border-golden/40 hover:bg-white/[0.07] motion-safe:animate-fade-up"
                style={{ animationDelay: `${index * 55}ms` }}
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-black/40 ring-1 ring-white/10">
                  <img
                    src={service.img}
                    alt=""
                    className="h-full w-full object-contain p-1 transition-transform duration-500 ease-out group-hover:scale-110"
                  />
                </div>
                <div className="min-w-0">
                  <h6 className="truncate text-[13px] font-bold text-white transition-colors duration-300 group-hover:text-golden">
                    {service.name}
                  </h6>
                  <p className="line-clamp-2 text-[11px] leading-tight text-graymuted">
                    {service.short}
                  </p>
                </div>
              </Link>
            ))}
          </div>

          {/* --- How the booking actually works, in the order the form on
                  /shef asks for it. --- */}
          <div className="rounded-xl border border-white/10 bg-white/[0.02] p-3.5">
            <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.16em] text-golden/80">
              How it works
            </p>

            <ol className="list-none">
              {STEPS.map((step, index) => {
                const StepIcon = step.icon;

                return (
                  <li
                    key={step.title}
                    className="relative flex gap-2.5 pb-3 last:pb-0 motion-safe:animate-fade-up"
                    style={{ animationDelay: `${index * 70}ms` }}
                  >
                    {/* Gold thread joining one step to the next; not drawn
                        under the last one, which has nothing to join to. */}
                    {index < STEPS.length - 1 && (
                      <span className="absolute left-[13px] top-7 h-[calc(100%-1.75rem)] w-px bg-gradient-to-b from-golden/40 to-transparent" />
                    )}
                    <span className="relative flex h-[27px] w-[27px] shrink-0 items-center justify-center rounded-full border border-golden/40 bg-golden/10 text-[11px] text-golden">
                      <StepIcon />
                    </span>
                    <div className="min-w-0">
                      <h4 className="font-cormorant text-[16px] font-bold capitalize tracking-[0.04em] text-white">
                        {step.title}
                      </h4>
                      <p className="text-[11px] leading-tight text-graymuted">
                        {step.text}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ol>

            <Link
              to="/shef"
              className="mt-4 block rounded-[5px] bg-golden px-4 py-2 text-center font-opensans text-[12px] font-bold uppercase tracking-[0.08em] text-richblack no-underline transition-all duration-300 ease-out hover:-translate-y-[2px] hover:bg-[#e9d99b]"
            >
              Request a Chef
            </Link>
          </div>
        </div>
      </div>

      {/* --- The chefs themselves, so the panel closes on a face rather than
              on a form. --- */}
      <div className="flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-white/10 bg-white/[0.02] px-5 py-3">
        <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-golden/80">
          Our chefs
        </span>
        {CHEFS.map((chef) => (
          <Link
            key={chef.id}
            to="/shef"
            className="group flex items-center gap-2.5"
            title={`${chef.name} — ${chef.speciality}`}
          >
            <img
              src={chef.img}
              alt=""
              className="h-9 w-9 shrink-0 rounded-full bg-black/40 object-cover ring-1 ring-golden/30 transition-transform duration-300 ease-out group-hover:scale-110 group-hover:ring-golden"
            />
            <span className="min-w-0">
              <span className="block truncate text-[12px] font-bold text-white transition-colors duration-300 group-hover:text-golden">
                {chef.name}
              </span>
              <span className="block truncate text-[11px] leading-tight text-graymuted">
                {chef.speciality}
              </span>
            </span>
          </Link>
        ))}
      </div>
    </div>
  </div>
);

export default ChefMegamenu;
