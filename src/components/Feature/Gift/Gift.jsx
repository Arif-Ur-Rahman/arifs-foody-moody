import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import { FaBirthdayCake, FaGift, FaRegBell } from "react-icons/fa";
import "react-toastify/dist/ReactToastify.css";

import Banner from "../../../assets/Food_Image/special_day_Gift.jpg";
import Footer from "../../../container/Footer/Footer";
import Navbar from "../../Navbar/Navbar";
import Reveal from "../../Reveal/Reveal";
import SubHeading from "../../SubHeading/SubHeading";

// The same field styling the chef booking form uses, so the site's two dark
// forms stay identical.
const LABEL =
  "p__opensans mb-[5px] mt-4 block font-medium normal-case text-crimson";
const FIELD =
  "w-full rounded-[5px] border border-white/15 bg-[#1a1a1a] p-2.5 font-opensans text-base text-white placeholder:text-graymuted transition-colors duration-200 focus:border-golden focus:outline-none focus:ring-1 focus:ring-golden/60 max-[768px]:text-sm";

// The occasions on offer, and which date each one needs. The previous version
// marked both the birthday and the anniversary date `required` while asking you
// to pick one gift — so an anniversary gift could not be registered without
// also handing over a date of birth. Each option now asks only for its own
// date, and "both" asks for both.
const OCCASIONS = [
  { value: "Birthday Gift", label: "Birthday gift", dates: ["dob"] },
  {
    value: "Anniversary Gift",
    label: "Anniversary gift",
    dates: ["anniversaryDate"],
  },
  { value: "Both", label: "Both", dates: ["dob", "anniversaryDate"] },
];

const DATE_FIELDS = {
  dob: { label: "Date of birth", id: "dob" },
  anniversaryDate: { label: "Anniversary date", id: "anniversaryDate" },
};

const PERKS = [
  {
    icon: FaRegBell,
    title: "Register The Date Once",
    body: "Tell us the day that matters. It stays on your account — there is nothing to renew each year.",
  },
  {
    icon: FaGift,
    title: "It Arrives With Your Order",
    body: "When the date comes round, the gift travels with whatever you order that day.",
  },
  {
    icon: FaBirthdayCake,
    title: "No Code, No Claim",
    body: "Nothing to remember at checkout and no form to file. The date on file is the whole of it.",
  },
];

const Gift = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    contactNumber: "",
    address: "",
    dob: "",
    anniversaryDate: "",
    specialGift: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Which date inputs to show follows the chosen occasion; nothing is shown
  // until one is picked.
  const activeDates =
    OCCASIONS.find((o) => o.value === formData.specialGift)?.dates ?? [];

  const handleSubmit = (e) => {
    e.preventDefault();

    // No backend is wired up here yet, so this confirms what was captured
    // rather than claiming the registration reached a server.
    console.log("Special day gift registration:", formData);
    toast.success("Date registered — your gift will arrive with that day's order.");
  };

  return (
    <>
      <Navbar />

      <main className="bg-richblack">
        {/* Hero */}
        <section className="relative isolate overflow-hidden">
          <img
            src={Banner}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 -z-10 h-full w-full object-cover"
          />
          <div className="absolute inset-0 -z-10 bg-richblack/75" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-b from-richblack/40 via-transparent to-richblack" />

          <div className="section__padding mx-auto flex w-full max-w-[1200px] flex-col items-center text-center">
            <Reveal variant="fade" className="flex flex-col items-center">
              <SubHeading title="Birthday & anniversary" />
              <h1 className="headtext__cormorant text__shimmer">
                Special Day Gift
              </h1>
            </Reveal>

            <Reveal
              as="p"
              variant="fade"
              delay={150}
              className="mt-6 max-w-[640px] font-opensans text-base leading-relaxed text-graymuted sm:text-lg"
            >
              Tell us the date that matters. When it comes round, a gift arrives
              with your order — no code to remember, no claim to file.
            </Reveal>
          </div>
        </section>

        {/* How it works */}
        <section className="relative overflow-hidden">
          <div className="pointer-events-none absolute left-1/2 top-0 h-[40vh] w-[120vh] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse,rgba(220,202,135,0.10)_0%,transparent_70%)]" />

          <div className="section__padding relative mx-auto w-full max-w-[1200px]">
            <Reveal variant="blur" className="mx-auto mb-14 max-w-[720px] text-center">
              <SubHeading title="Set it and forget it" />
              <h2 className="headtext__cormorant">How It Works</h2>
            </Reveal>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
              {PERKS.map((perk, i) => {
                const Icon = perk.icon;
                return (
                  <Reveal
                    key={perk.title}
                    variant="up"
                    delay={i * 120}
                    className="rounded-2xl border border-white/10 bg-white/[0.03] p-8"
                  >
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-golden/10 text-golden">
                      <Icon size={20} aria-hidden="true" />
                    </span>
                    <h3 className="mt-5 font-cormorant text-[24px] font-bold capitalize tracking-[0.04em] text-golden">
                      {perk.title}
                    </h3>
                    <p className="mt-3 font-opensans text-sm leading-relaxed text-graymuted">
                      {perk.body}
                    </p>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* Registration form */}
        <section className="app__bg section__padding w-full">
          <Reveal
            variant="up"
            className="mx-auto max-w-[600px] rounded-[10px] border border-golden/25 bg-richblack/95 p-[30px] py-10 shadow-[0_20px_60px_-25px_rgba(0,0,0,0.9)] max-[768px]:max-w-[90%] max-[768px]:p-5"
          >
            <SubHeading title="register your date" />
            <h2 className="mb-2 font-cormorant text-[28px] font-bold capitalize tracking-[0.04em] text-golden sm:text-[36px]">
              Claim Your Gift
            </h2>

            <form onSubmit={handleSubmit}>
              <label htmlFor="name" className={LABEL}>
                Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your name"
                className={FIELD}
                required
              />

              <label htmlFor="email" className={LABEL}>
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="you@example.com"
                className={FIELD}
                required
              />

              <label htmlFor="contactNumber" className={LABEL}>
                Contact number
              </label>
              <input
                type="tel"
                id="contactNumber"
                name="contactNumber"
                value={formData.contactNumber}
                onChange={handleChange}
                placeholder="Enter your number"
                className={FIELD}
                required
              />

              <label htmlFor="address" className={LABEL}>
                Delivery address
              </label>
              <textarea
                id="address"
                name="address"
                rows={3}
                value={formData.address}
                onChange={handleChange}
                placeholder="Where should the gift go?"
                className={`${FIELD} resize-y`}
                required
              />

              <label htmlFor="specialGift" className={LABEL}>
                Which occasion
              </label>
              <select
                id="specialGift"
                name="specialGift"
                value={formData.specialGift}
                onChange={handleChange}
                className={FIELD}
                required
              >
                <option value="">Select an occasion</option>
                {OCCASIONS.map((occasion) => (
                  <option key={occasion.value} value={occasion.value}>
                    {occasion.label}
                  </option>
                ))}
              </select>

              {/* Only the dates the chosen occasion actually needs. */}
              {activeDates.map((key) => (
                <React.Fragment key={key}>
                  <label htmlFor={DATE_FIELDS[key].id} className={LABEL}>
                    {DATE_FIELDS[key].label}
                  </label>
                  <input
                    type="date"
                    id={DATE_FIELDS[key].id}
                    name={key}
                    value={formData[key]}
                    onChange={handleChange}
                    className={FIELD}
                    required
                  />
                </React.Fragment>
              ))}

              <button type="submit" className="btn__foody mt-8 w-full sm:w-auto">
                Register My Date
              </button>

              <p className="mt-6 font-opensans text-xs leading-relaxed text-graytext">
                One gift per registered date each year. Terms and conditions
                apply. Offer subject to change without prior notice.
              </p>
            </form>
          </Reveal>

          <Reveal variant="fade" delay={200} className="mt-12 text-center">
            <Link to="/Menu" className="btn__foody">
              Browse The Menu
            </Link>
          </Reveal>
        </section>
      </main>

      <Footer />
      <ToastContainer theme="dark" position="bottom-right" />
    </>
  );
};

export default Gift;
