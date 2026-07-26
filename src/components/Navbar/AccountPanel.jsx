import React, { forwardRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { FaChevronRight, FaSignOutAlt } from "react-icons/fa";
import { MdClose } from "react-icons/md";

import { ACCOUNT, ACCOUNT_LINKS } from "../../constants/account";
import { PLANS } from "../../constants/plans";

/**
 * The panel behind the navbar avatar.
 *
 * It replaces a dropdown that held a single "Profile" link, and is built to
 * match the cart panel beside it: same dark card, same gold notch pointing
 * back at its trigger, same dimmed page behind. Dismissal (outside click,
 * Escape) is owned by `Navbar`, which already runs that listener pair for the
 * cart — this component only draws.
 *
 * Positioned `fixed` rather than absolutely inside the bar so a long list
 * can't be clipped by the nav and can go full-width on a phone. That is only
 * safe because the nav deliberately animates with opacity and never a
 * transform; a transformed ancestor would become this element's containing
 * block. The rule is written out over the keyframes in `tailwind.config.js`.
 *
 * `role="dialog"` without `aria-modal`: focus moves in on open and back to the
 * avatar on close, but the rest of the page is not inert, and claiming modality
 * we don't enforce is worse for a screen reader than not claiming it.
 */

const ROW =
  "group flex items-center gap-3 rounded-lg px-3 py-2.5 transition-colors duration-200 hover:bg-white/[0.07] focus-visible:bg-white/[0.07] focus-visible:outline-none";

const AccountPanel = forwardRef(
  ({ isLoggedIn, itemCount, onClose, triggerRef }, ref) => {
    const plan = PLANS.find((p) => p.name === ACCOUNT.plan);

    // Focus starts inside the panel and is handed back to the avatar when it
    // closes, so a keyboard user isn't dropped at the top of the document.
    useEffect(() => {
      ref?.current?.focus();
      // Captured on open: by cleanup time the ref may already have been
      // repointed, and the avatar is the node we want focus back on.
      const trigger = triggerRef?.current;
      return () => {
        if (trigger?.isConnected) trigger.focus();
      };
    }, [ref, triggerRef]);

    return (
      <>
        {/* Dims the page and gives outside clicks something to land on. */}
        <div
          className="fixed inset-0 z-[90] bg-black/50 backdrop-blur-[2px] motion-safe:animate-fade-in"
          role="presentation"
        />

        <div
          ref={ref}
          role="dialog"
          aria-label="Account"
          tabIndex={-1}
          className="fixed right-5 top-[100px] z-[100] flex max-h-[75vh] w-[330px] max-w-[calc(100vw-2.5rem)] flex-col overflow-hidden rounded-[10px] border border-golden/25 bg-[#141414] text-white shadow-[0_25px_70px_-15px_rgba(0,0,0,0.9)] outline-none motion-safe:animate-pop-in max-[600px]:left-2.5 max-[600px]:right-2.5 max-[600px]:top-[70px] max-[600px]:w-auto max-[600px]:max-w-none"
        >
          <span className="absolute right-6 top-[-5px] h-2.5 w-2.5 rotate-45 border-l border-t border-golden/25 bg-[#141414] max-[600px]:hidden" />

          {/* ------------------------- Who ------------------------- */}
          <div className="flex items-start gap-3 border-b border-white/10 px-4 py-3.5">
            {isLoggedIn ? (
              <>
                <img
                  src={ACCOUNT.image}
                  alt=""
                  className="h-12 w-12 shrink-0 rounded-full border border-golden/30 object-cover"
                />
                <div className="min-w-0 flex-1">
                  <p className="truncate font-cormorant text-lg font-bold capitalize tracking-[0.04em] text-golden">
                    {ACCOUNT.name}
                  </p>
                  <p className="truncate font-opensans text-[12px] text-graymuted">
                    {ACCOUNT.email}
                  </p>
                  {plan && (
                    <span className="mt-1.5 inline-flex items-center gap-1.5 rounded-full border border-golden/30 bg-golden/10 px-2.5 py-0.5 font-opensans text-[10px] uppercase tracking-[0.18em] text-golden">
                      <plan.icon size={10} />
                      {plan.name}
                    </span>
                  )}
                </div>
              </>
            ) : (
              <div className="min-w-0 flex-1">
                <h2 className="font-cormorant text-lg font-bold capitalize tracking-[0.04em] text-golden">
                  Welcome
                </h2>
                <p className="font-opensans text-[12px] text-graymuted">
                  Sign in to track orders and earn euro points.
                </p>
              </div>
            )}

            <button
              type="button"
              onClick={onClose}
              aria-label="Close account panel"
              className="-mr-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-graymuted transition-all duration-300 hover:rotate-90 hover:text-golden"
            >
              <MdClose fontSize={18} />
            </button>
          </div>

          {/* ------------------------ Rows ------------------------- */}
          {isLoggedIn ? (
            <>
              <div className="flex-1 overflow-y-auto p-2">
                {ACCOUNT_LINKS.map(({ to, icon: Icon, title, text }) => (
                  <Link key={to} to={to} onClick={onClose} className={ROW}>
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-golden/25 bg-golden/10 text-golden transition-colors duration-200 group-hover:border-golden/60 group-hover:bg-golden/20">
                      <Icon size={15} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="flex items-center gap-2 font-cormorant text-base font-bold capitalize tracking-[0.04em] text-white">
                        {title}
                        {/* The basket row carries the live count, so the panel
                            doesn't contradict the badge on the cart icon. */}
                        {to === "/Cart" && itemCount > 0 && (
                          <span className="rounded-full bg-golden px-1.5 font-opensans text-[10px] font-bold leading-[16px] text-richblack">
                            {itemCount}
                          </span>
                        )}
                      </span>
                      <span className="block truncate font-opensans text-[12px] text-graymuted">
                        {text}
                      </span>
                    </span>
                    <FaChevronRight
                      size={11}
                      aria-hidden="true"
                      className="shrink-0 text-graytext transition-all duration-200 group-hover:translate-x-1 group-hover:text-golden"
                    />
                  </Link>
                ))}
              </div>

              <div className="border-t border-white/10 p-3">
                <Link
                  to="/Login"
                  onClick={onClose}
                  className="flex items-center justify-center gap-2 rounded-[5px] border border-[#e04b34]/50 px-4 py-2 font-opensans text-sm font-bold uppercase tracking-[0.1em] text-[#e04b34] no-underline transition-colors duration-300 hover:border-[#e04b34] hover:bg-[#e04b34]/10 hover:text-[#ff6a52]"
                >
                  <FaSignOutAlt size={14} />
                  Sign out
                </Link>
              </div>
            </>
          ) : (
            <div className="flex flex-col gap-2 p-3">
              <Link
                to="/Login"
                onClick={onClose}
                className="rounded-[5px] bg-golden px-4 py-2 text-center font-opensans text-sm font-bold uppercase text-richblack no-underline transition-all duration-300 ease-out hover:-translate-y-[2px] hover:bg-[#e9d99b]"
              >
                Log In
              </Link>
              <Link
                to="/SignUp"
                onClick={onClose}
                className="rounded-[5px] border border-white/20 px-4 py-2 text-center font-opensans text-sm font-bold uppercase text-graymuted no-underline transition-colors duration-300 hover:border-white/40 hover:text-white"
              >
                Sign Up
              </Link>
            </div>
          )}
        </div>
      </>
    );
  }
);

AccountPanel.displayName = "AccountPanel";

export default AccountPanel;
