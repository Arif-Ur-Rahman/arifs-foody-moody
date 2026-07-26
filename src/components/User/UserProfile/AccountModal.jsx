import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { FaChevronRight, FaMapMarkerAlt, FaSignOutAlt } from "react-icons/fa";

import { Modal } from "../../../components";
import { CartContext } from "../../../context/rootContext";
import { ACCOUNT_LINKS } from "../../../constants/account";
import { PLANS } from "../../../constants/plans";

/**
 * The account panel behind "Account & Benefits" on the profile page.
 *
 * Every row here goes to a page that actually exists in `routes.js` — the
 * point of the panel is to gather the things a diner keeps coming back to
 * (basket, payment, points, plan) into one place, not to advertise screens
 * that were never built. The basket count and the plan price are read from
 * the cart context and `constants/plans.js` rather than typed in, so they
 * can't drift from what the Cart and Subscription pages show.
 */

const ROW =
  "group flex items-center gap-4 rounded-xl border border-white/10 bg-white/[0.03] p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-golden/50 hover:bg-white/[0.06] focus-visible:border-golden/50 focus-visible:outline-none";

const AccountModal = ({ open, onClose, user }) => {
  const { cart } = useContext(CartContext);

  const itemCount = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);
  const plan = PLANS.find((p) => p.name === user.plan) ?? PLANS[0];

  const stats = [
    {
      label: "In basket",
      value: itemCount,
      hint: itemCount === 1 ? "item" : "items",
    },
    {
      label: "Membership",
      value: plan.name,
      hint: `$${plan.monthly.toFixed(2)}/mo`,
    },
    // Placeholder balance — there is no orders API behind this page yet, so
    // this is the one figure here that isn't read from real state.
    { label: "Euro points", value: "1,860", hint: "half a bill, max" },
  ];

  // The same rows the navbar's account panel offers, minus the one that leads
  // back to this page. Two of them can say something more specific here, where
  // there is room for a full line of copy.
  const links = ACCOUNT_LINKS.filter((link) => link.to !== "/UserProfile").map(
    (link) => {
      if (link.to === "/Cart") {
        return {
          ...link,
          text: itemCount
            ? `${itemCount} ${itemCount === 1 ? "item" : "items"} waiting at checkout.`
            : "Nothing in it yet — the kitchens are open.",
        };
      }
      if (link.to === "/Subscription") {
        return { ...link, text: `${plan.name} — ${plan.tagline.toLowerCase()}.` };
      }
      return link;
    }
  );

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Account & Benefits"
      subtitle="Everything tied to this profile, in one place."
      footer={
        <div className="flex flex-col-reverse items-stretch gap-3 sm:flex-row sm:items-center sm:justify-between">
          <Link
            to="/Login"
            className="inline-flex items-center justify-center gap-2 font-opensans text-xs uppercase tracking-[0.2em] text-[#e04b34] transition-colors duration-200 hover:text-[#ff6a52]"
          >
            <FaSignOutAlt size={13} />
            Sign out
          </Link>
          <button type="button" onClick={onClose} className="btn__foody">
            Done
          </button>
        </div>
      }
    >
      {/* Who this panel belongs to — the same avatar as the page behind it, so
          the dialog reads as part of the profile rather than a generic sheet. */}
      <div className="flex items-center gap-4">
        <img
          src={user.image}
          alt=""
          className="h-14 w-14 shrink-0 rounded-full border border-golden/30 object-cover"
        />
        <div className="min-w-0">
          <p className="truncate font-cormorant text-xl font-bold capitalize tracking-[0.04em] text-white">
            {user.name}
          </p>
          <p className="truncate font-opensans text-sm text-graymuted">
            {user.email}
          </p>
        </div>
      </div>

      <dl className="mt-6 grid grid-cols-3 gap-3">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-xl border border-white/10 bg-white/[0.03] px-3 py-4 text-center"
          >
            <dd className="font-cormorant text-[26px] font-bold leading-none text-golden">
              {stat.value}
            </dd>
            <dt className="mt-2 font-opensans text-[10px] uppercase tracking-[0.18em] text-graymuted">
              {stat.label}
            </dt>
            <p className="mt-1 font-opensans text-[11px] text-graytext">
              {stat.hint}
            </p>
          </div>
        ))}
      </dl>

      <p className="mt-7 font-opensans text-[11px] uppercase tracking-[0.25em] text-graymuted">
        Manage
      </p>

      <div className="mt-3 grid gap-3">
        {links.map(({ to, icon: Icon, title, text }) => (
          <Link key={to} to={to} onClick={onClose} className={ROW}>
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-golden/30 bg-golden/10 text-golden transition-colors duration-300 group-hover:border-golden/70 group-hover:bg-golden/20">
              <Icon size={17} />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block font-cormorant text-lg font-bold capitalize tracking-[0.04em] text-white">
                {title}
              </span>
              <span className="block font-opensans text-sm text-graymuted">
                {text}
              </span>
            </span>
            <FaChevronRight
              size={12}
              aria-hidden="true"
              className="shrink-0 text-graytext transition-all duration-300 group-hover:translate-x-1 group-hover:text-golden"
            />
          </Link>
        ))}
      </div>

      <p className="mt-6 flex items-start gap-2 font-opensans text-xs leading-relaxed text-graytext">
        <FaMapMarkerAlt size={12} className="mt-[3px] shrink-0" />
        Orders are delivered to {user.address}. Change it from Edit Profile.
      </p>
    </Modal>
  );
};

export default AccountModal;
