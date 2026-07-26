import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FaChevronDown } from "react-icons/fa";

import { SubHeading, Reveal } from "../../../components";
import { CUISINE_LIST } from "../../../constants";
import { STEPS } from "../../../constants/chef";
import { FEATURES, PERKS, PLANS } from "../../../constants/plans";

// The answers are assembled from the modules the pages they describe render
// from, so a price or a step cannot drift out of sync with the page a reader
// lands on after asking the question.
const FAQS = [
  {
    question: "Can I order from more than one kitchen at a time?",
    answer: `All ${CUISINE_LIST.length} kitchens — ${CUISINE_LIST.map((c) => c.name).join(", ")} — share one cart. Order Dhaka and Tokyo in the same basket and settle it in a single bill.`,
    to: "/menu",
    cta: "Open the menu",
  },
  {
    question: "How does chef-at-home actually work?",
    answer: `${STEPS.map((step, i) => `${i + 1}. ${step.title} — ${step.text}`).join(" ")}`,
    to: "/shef",
    cta: "Book a chef",
  },
  {
    question: "What does a membership give me?",
    answer: `Three tiers, from $${PLANS[0].monthly.toFixed(2)} to $${PLANS[PLANS.length - 1].monthly.toFixed(2)} a month, reaching up to ${FEATURES.length} perks — ${PERKS.map((perk) => perk.title.toLowerCase()).join(", ")}.`,
    to: "/Subscription",
    cta: "Compare plans",
  },
  {
    question: "Do I get anything back for ordering often?",
    answer: "Pay a bill in full and 200% of it lands in your account as Euro points. Spend them on up to half of a later bill, for six months from the day you earn them.",
    to: "/Feature",
    cta: "See the bonus",
  },
];

// Deliberately loose: this only catches the typos a name-and-domain check can
// catch. Anything stricter rejects addresses that are perfectly valid.
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const Question = () => {
  // One panel open at a time, the first by default, so the section never
  // opens as a wall of text.
  const [openIndex, setOpenIndex] = useState(0);
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle");

  const handleSubmit = (e) => {
    // The old control was an `<a href="/">Send</a>`: it took the reader to the
    // home page and did nothing with what they had typed.
    e.preventDefault();
    setStatus(EMAIL.test(email.trim()) ? "sent" : "error");
  };

  return (
    <section className="relative overflow-hidden bg-richblack">
      <div className="section__padding relative mx-auto w-full max-w-[1180px]">
        <Reveal variant="blur" className="mx-auto mb-14 max-w-[680px] text-center [&_img]:mx-auto">
          <SubHeading title="before you ask" />
          <h2 className="headtext__cormorant">Have Questions?</h2>
          <p className="p__opensans mt-4 normal-case text-graymuted">
            The four we are asked most, and a line straight to the pass for
            everything else.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,380px)]">
          {/* --- FAQ accordion --- */}
          <div className="flex flex-col gap-3">
            {FAQS.map((faq, index) => {
              const open = openIndex === index;

              return (
                <Reveal
                  key={faq.question}
                  variant="up"
                  delay={index * 90}
                  className={`overflow-hidden rounded-2xl border transition-colors duration-300 ${
                    open
                      ? "border-golden/50 bg-white/[0.05]"
                      : "border-white/10 bg-white/[0.02] hover:border-golden/30"
                  }`}
                >
                  <h3>
                    <button
                      type="button"
                      // Clicking the open panel closes it, so a reader can
                      // collapse the section back down to its questions.
                      onClick={() => setOpenIndex(open ? -1 : index)}
                      aria-expanded={open}
                      aria-controls={`faq-panel-${index}`}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                    >
                      <span
                        className={`font-cormorant text-[20px] font-bold capitalize tracking-[0.04em] transition-colors duration-300 ${
                          open ? "text-golden" : "text-white"
                        }`}
                      >
                        {faq.question}
                      </span>
                      <FaChevronDown
                        className={`shrink-0 text-[13px] text-golden transition-transform duration-300 ease-out ${
                          open ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                  </h3>

                  {open && (
                    <div id={`faq-panel-${index}`} className="px-5 pb-5 motion-safe:animate-fade-in">
                      <p className="font-opensans text-sm leading-relaxed text-graymuted">
                        {faq.answer}
                      </p>
                      <Link
                        to={faq.to}
                        className="nav__link mt-3 inline-block font-opensans text-[11px] uppercase tracking-[0.18em] text-golden transition-colors duration-300 hover:text-white"
                      >
                        {faq.cta} &rarr;
                      </Link>
                    </div>
                  )}
                </Reveal>
              );
            })}
          </div>

          {/* --- Ask us anything --- */}
          <Reveal
            variant="up"
            delay={140}
            className="h-fit rounded-2xl border border-golden/25 bg-[#141414] p-6 shadow-[0_20px_60px_-25px_rgba(0,0,0,0.9)]"
          >
            <h3 className="font-cormorant text-[26px] font-bold capitalize tracking-[0.04em] text-golden">
              Still Wondering?
            </h3>
            <p className="mt-2 font-opensans text-sm leading-relaxed text-graymuted">
              Leave your address and a cook — not a call centre — will come back
              to you.
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-5">
              <label
                htmlFor="about-email"
                className="mb-1.5 block font-opensans text-[11px] uppercase tracking-[0.16em] text-crimson"
              >
                Your email
              </label>
              <input
                id="about-email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  // Clear the previous verdict as soon as they start fixing
                  // it, rather than leaving a stale error under the field.
                  if (status !== "idle") setStatus("idle");
                }}
                placeholder="youremail@gmail.com"
                aria-invalid={status === "error"}
                aria-describedby="about-email-status"
                className={`w-full rounded-[5px] border bg-[#1a1a1a] p-2.5 font-opensans text-base text-white placeholder:text-graymuted transition-colors duration-200 focus:outline-none focus:ring-1 focus:ring-golden/60 ${
                  status === "error" ? "border-[#e04b34]" : "border-white/15 focus:border-golden"
                }`}
              />

              <button type="submit" className="btn__foody mt-4 w-full">
                Send
              </button>

              {/* Live region: the verdict is announced rather than just drawn,
                  since nothing else on the page moves when it appears. */}
              <p
                id="about-email-status"
                role="status"
                aria-live="polite"
                className={`mt-3 min-h-[20px] font-opensans text-[12px] ${
                  status === "error" ? "text-[#e04b34]" : "text-golden"
                }`}
              >
                {status === "error" && "That does not look like an email address."}
                {status === "sent" && `Thank you — we will write back to ${email.trim()}.`}
              </p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default Question;
