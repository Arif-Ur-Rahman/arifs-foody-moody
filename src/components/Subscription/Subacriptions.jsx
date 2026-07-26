import React, { useEffect, useState } from "react";
import { AiOutlineClose } from "react-icons/ai";
import { FaCheck, FaChevronDown, FaMinus } from "react-icons/fa";
import ReCAPTCHA from "react-google-recaptcha";
import Navbar from "../Navbar/Navbar";
import SubHeading from "../SubHeading/SubHeading";
import Reveal from "../Reveal/Reveal";
import { Footer } from "../../container";
// Shared with the navbar's subscription megamenu, so the prices a diner sees
// on hover are the prices they land on here.
import { FEATURES, PERKS, PLANS, priceFor } from "../../constants/plans";

const FAQS = [
  {
    q: "Can I switch plans later?",
    a: "Yes. Move up or down a tier whenever you like from your profile — the new price is prorated against what you have already paid.",
  },
  {
    q: "What happens to unused orders?",
    a: "Nothing is lost. Orders you do not place roll over into the next billing cycle, so a quiet week never costs you anything.",
  },
  {
    q: "How does the yearly discount work?",
    a: "Pay for ten months up front and get the remaining two on us. The discount is applied at checkout and renews at the same rate.",
  },
  {
    q: "Is the chef-at-home service really included?",
    a: "On Premium, yes — one chef visit per month, anywhere inside our delivery area. Extra visits are billed at member rates.",
  },
];

const Subscriptions = () => {
  const [yearly, setYearly] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    contact: "",
    address: "",
  });
  const [selectedPlan, setSelectedPlan] = useState("");
  const [planPrice, setPlanPrice] = useState(0);
  const [recaptchaToken, setRecaptchaToken] = useState("");

  const handleSubscribeClick = (plan, price) => {
    setSelectedPlan(plan);
    setPlanPrice(price);
    setShowForm(true);
  };

  const handleCloseForm = () => {
    setShowForm(false);
  };

  // The dialog covers the page, so the page behind it must not scroll away
  // under it, and Escape has to get out of it.
  useEffect(() => {
    if (!showForm) return undefined;

    const onKeyDown = (event) => {
      if (event.key === "Escape") setShowForm(false);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [showForm]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleRecaptchaChange = (token) => {
    setRecaptchaToken(token);
  };

  const handleSubmitForm = (event) => {
    event.preventDefault();
    // Form submission logic here, including sending data to server or API
    console.log("Form data:", formData);
    console.log("Selected Plan:", selectedPlan);
    console.log("Plan Price:", planPrice);
    console.log("Billing cycle:", yearly ? "Yearly" : "Monthly");
    console.log("ReCAPTCHA Token:", recaptchaToken);
    // Reset form and state after submission
    setFormData({
      name: "",
      email: "",
      contact: "",
      address: "",
    });
    setSelectedPlan("");
    setPlanPrice(0);
    setRecaptchaToken("");
    setShowForm(false);

    alert("Thanks for subscribing! We will get back to you soon.");
  };

  return (
    <>
      <Navbar />

      <main className="app__bg bg-richblack">
        {/* ---------------------------- Hero ---------------------------- */}
        <section className="section__padding flex__center flex-col text-center">
          <Reveal variant="fade" className="flex flex-col items-center">
            <SubHeading title="Membership" />
            <h1 className="headtext__cormorant text__shimmer motion-safe:animate-shimmer">
              Eat Like A Regular
            </h1>
            <p className="p__opensans mt-4 max-w-[640px] normal-case text-crimson/80">
              Three ways to make Foody Moody your kitchen. Pick a plan, eat what
              you love, and let our chefs take care of the rest.
            </p>
          </Reveal>

          {/* Billing switch. Two real buttons instead of a checkbox so the
              choice is keyboard-reachable and reads out as a pair. */}
          <Reveal
            variant="up"
            delay={120}
            className="mt-10 inline-flex rounded-full border border-golden/30 bg-white/5 p-1.5"
            role="group"
            aria-label="Billing cycle"
          >
            <button
              type="button"
              onClick={() => setYearly(false)}
              aria-pressed={!yearly}
              className={`rounded-full px-5 py-2.5 text-sm font-bold uppercase tracking-wider transition-colors duration-300 sm:px-7 ${
                yearly
                  ? "text-crimson/70 hover:text-white"
                  : "bg-golden text-richblack"
              }`}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => setYearly(true)}
              aria-pressed={yearly}
              className={`rounded-full px-5 py-2.5 text-sm font-bold uppercase tracking-wider transition-colors duration-300 sm:px-7 ${
                yearly
                  ? "bg-golden text-richblack"
                  : "text-crimson/70 hover:text-white"
              }`}
            >
              Yearly
              <span
                className={`ml-2 rounded-full px-2 py-0.5 text-[10px] tracking-normal ${
                  yearly
                    ? "bg-richblack/20 text-richblack"
                    : "bg-golden/20 text-golden"
                }`}
              >
                2 months free
              </span>
            </button>
          </Reveal>
        </section>

        {/* --------------------------- Plans ---------------------------- */}
        <section className="px-5 pb-20 sm:px-8">
          <div className="mx-auto flex w-full max-w-[1180px] flex-wrap items-stretch justify-center gap-8">
            {PLANS.map((plan, planIndex) => {
              const PlanIcon = plan.icon;
              const price = priceFor(plan, yearly);

              return (
                <Reveal
                  key={plan.name}
                  variant="up"
                  delay={planIndex * 120}
                  // No transform utilities on this element — the reveal
                  // animation would overwrite them (see tailwind.config.js).
                  // The popular card is lifted with a margin instead.
                  className={`relative flex w-full max-w-[360px] flex-[0_1_340px] flex-col rounded-2xl border p-8 text-center backdrop-blur-sm transition-[border-color,box-shadow,background-color] duration-300 ${
                    plan.popular
                      ? "border-golden bg-white/[0.09] shadow-[0_24px_60px_-24px_rgba(220,202,135,0.55)] lg:-mt-6 lg:mb-6"
                      : "border-white/20 bg-white/[0.04] hover:border-golden/60 hover:bg-white/[0.08] hover:shadow-[0_24px_60px_-30px_rgba(220,202,135,0.45)]"
                  }`}
                >
                  {plan.popular && (
                    <span className="absolute -top-3.5 left-1/2 -ml-[70px] w-[140px] rounded-full bg-golden py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-richblack">
                      Most popular
                    </span>
                  )}

                  <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-golden/40 bg-golden/10 text-[22px] text-golden">
                    <PlanIcon />
                  </span>

                  <h3 className="mt-5 font-cormorant text-[30px] font-bold capitalize tracking-[0.04em] text-white">
                    {plan.name}
                  </h3>
                  <p className="mt-1 text-sm text-graymuted">{plan.tagline}</p>

                  <div className="mt-6 flex items-start justify-center text-white">
                    <span className="mt-2 text-[22px] text-golden">$</span>
                    <span className="font-cormorant text-[56px] font-bold leading-none">
                      {price.toFixed(2)}
                    </span>
                    <span className="mt-6 pl-1 text-sm text-graymuted">
                      /{yearly ? "yr" : "mo"}
                    </span>
                  </div>
                  <p className="mt-2 text-xs uppercase tracking-wider text-golden/80">
                    {yearly
                      ? `$${plan.monthly.toFixed(2)} a month, billed yearly`
                      : "Billed monthly, cancel anytime"}
                  </p>

                  <hr className="my-7 border-white/10" />

                  <ul className="mb-8 flex list-none flex-col gap-3.5 text-left">
                    {FEATURES.map((feature, featureIndex) => {
                      const included = featureIndex < plan.included;

                      return (
                        <li
                          key={feature}
                          className={`flex items-center gap-3 text-[15px] leading-snug ${
                            included ? "text-crimson" : "text-white/30"
                          }`}
                        >
                          <span
                            className={`flex h-5 w-5 flex-none items-center justify-center rounded-full text-[10px] ${
                              included
                                ? "bg-golden/15 text-golden"
                                : "bg-white/5 text-white/40"
                            }`}
                          >
                            {included ? <FaCheck /> : <FaMinus />}
                          </span>
                          {feature}
                        </li>
                      );
                    })}
                  </ul>

                  <button
                    type="button"
                    className={`btn__foody mt-auto w-full ${
                      plan.popular
                        ? "!border-golden !bg-golden !text-richblack hover:!border-[#5e0404] hover:!bg-[#981905] hover:!text-white"
                        : ""
                    }`}
                    onClick={() => handleSubscribeClick(plan.name, price)}
                  >
                    Subscribe
                  </button>
                </Reveal>
              );
            })}
          </div>
        </section>

        {/* --------------------------- Perks ---------------------------- */}
        <section className="border-y border-white/10 bg-black/40 px-5 py-14 sm:px-8">
          <div className="mx-auto grid w-full max-w-[1180px] grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {PERKS.map((perk, perkIndex) => {
              const PerkIcon = perk.icon;

              return (
                <Reveal
                  key={perk.title}
                  variant="up"
                  delay={perkIndex * 100}
                  className="flex items-center gap-4"
                >
                  <span className="flex h-12 w-12 flex-none items-center justify-center rounded-full border border-golden/30 text-golden">
                    <PerkIcon />
                  </span>
                  <span>
                    <span className="block font-cormorant text-xl font-bold tracking-[0.04em] text-white">
                      {perk.title}
                    </span>
                    <span className="block text-sm text-graymuted">
                      {perk.text}
                    </span>
                  </span>
                </Reveal>
              );
            })}
          </div>
        </section>

        {/* ---------------------------- FAQ ----------------------------- */}
        <section className="section__padding flex flex-col items-center">
          <Reveal
            variant="fade"
            className="flex flex-col items-center text-center"
          >
            <SubHeading title="Good To Know" />
            <h2 className="font-cormorant text-[36px] font-bold capitalize tracking-[0.04em] text-golden sm:text-[44px]">
              Questions, answered
            </h2>
          </Reveal>

          <div className="mt-10 w-full max-w-[760px]">
            {FAQS.map((faq, faqIndex) => (
              <Reveal
                as="details"
                key={faq.q}
                variant="up"
                delay={faqIndex * 90}
                className="group mb-3 rounded-xl border border-white/20 bg-white/[0.04] px-5 py-4 transition-colors duration-300 hover:border-golden/40 open:border-golden/40"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left text-[17px] font-semibold text-white [&::-webkit-details-marker]:hidden">
                  {faq.q}
                  <FaChevronDown className="flex-none text-sm text-golden transition-transform duration-300 group-open:rotate-180" />
                </summary>
                <p className="mt-3 text-[15px] leading-relaxed text-graymuted">
                  {faq.a}
                </p>
              </Reveal>
            ))}
          </div>
        </section>
      </main>

      {/* The dialog is a sibling of the animated sections on purpose: a
          running transform animation on an ancestor would re-anchor this
          `fixed` overlay to that ancestor instead of the viewport. */}
      {showForm && (
        <div
          className="fixed inset-0 z-[1000] flex items-start justify-center overflow-y-auto bg-black/75 px-4 py-10 backdrop-blur-sm"
          onClick={handleCloseForm}
          role="presentation"
        >
          <div
            className="relative my-auto w-full max-w-[460px] rounded-2xl border border-golden/40 bg-richblack p-7 text-left shadow-[0_30px_80px_-20px_rgba(0,0,0,0.9)]"
            onClick={(event) => event.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="subscription-form-title"
          >
            <button
              type="button"
              onClick={handleCloseForm}
              aria-label="Close subscription form"
              className="absolute right-4 top-4 cursor-pointer text-[22px] text-graymuted transition-colors duration-200 hover:text-golden"
            >
              <AiOutlineClose />
            </button>

            <h2
              id="subscription-form-title"
              className="font-cormorant text-[30px] font-bold capitalize tracking-[0.04em] text-golden"
            >
              Join the table
            </h2>
            <p className="mt-1 text-sm text-graymuted">
              A minute of details and your first order is on its way.
            </p>

            <div className="mt-5 flex items-center justify-between rounded-xl border border-golden/25 bg-white/[0.05] px-4 py-3">
              <span>
                <span className="block text-[11px] uppercase tracking-[0.14em] text-graymuted">
                  {yearly ? "Yearly plan" : "Monthly plan"}
                </span>
                <span className="block font-cormorant text-xl font-bold tracking-[0.04em] text-white">
                  {selectedPlan}
                </span>
              </span>
              <span className="text-right">
                <span className="font-cormorant text-[26px] font-bold leading-none text-golden">
                  ${planPrice.toFixed(2)}
                </span>
                <span className="block text-[11px] uppercase tracking-[0.14em] text-graymuted">
                  per {yearly ? "year" : "month"}
                </span>
              </span>
            </div>

            <form onSubmit={handleSubmitForm} className="mt-5">
              <label
                htmlFor="name"
                className="mb-1.5 block text-xs uppercase tracking-[0.14em] text-graymuted"
              >
                Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="mb-4 w-full rounded-lg border border-white/20 bg-white/[0.06] px-3 py-2.5 text-white outline-none transition-colors duration-200 focus:border-golden"
              />

              <label
                htmlFor="email"
                className="mb-1.5 block text-xs uppercase tracking-[0.14em] text-graymuted"
              >
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="mb-4 w-full rounded-lg border border-white/20 bg-white/[0.06] px-3 py-2.5 text-white outline-none transition-colors duration-200 focus:border-golden"
              />

              <label
                htmlFor="contact"
                className="mb-1.5 block text-xs uppercase tracking-[0.14em] text-graymuted"
              >
                Contact
              </label>
              <input
                type="tel"
                id="contact"
                name="contact"
                value={formData.contact}
                onChange={handleChange}
                required
                className="mb-4 w-full rounded-lg border border-white/20 bg-white/[0.06] px-3 py-2.5 text-white outline-none transition-colors duration-200 focus:border-golden"
              />

              <label
                htmlFor="address"
                className="mb-1.5 block text-xs uppercase tracking-[0.14em] text-graymuted"
              >
                Delivery address
              </label>
              <textarea
                id="address"
                name="address"
                rows={3}
                value={formData.address}
                onChange={handleChange}
                required
                className="mb-4 w-full resize-y rounded-lg border border-white/20 bg-white/[0.06] px-3 py-2.5 text-white outline-none transition-colors duration-200 focus:border-golden"
              />

              {/* The widget renders at a fixed width; the scale keeps it inside
                  narrow phones and the clipped box keeps the layout steady. */}
              <div className="mb-4 h-[78px] overflow-hidden">
                <div className="origin-top-left scale-[0.78] sm:scale-100">
                  <ReCAPTCHA
                    theme="dark"
                    sitekey="6LeZAKApAAAAADIDKMBS_b0nhKqsNWLQB04fgP9a"
                    onChange={handleRecaptchaChange}
                  />
                </div>
              </div>

              <button type="submit" className="btn__foody w-full">
                Confirm subscription
              </button>
              <p className="mt-3 text-center text-xs text-graymuted">
                No charge today — we will confirm everything by email first.
              </p>
            </form>
          </div>
        </div>
      )}

      <Footer />
    </>
  );
};

export default Subscriptions;
