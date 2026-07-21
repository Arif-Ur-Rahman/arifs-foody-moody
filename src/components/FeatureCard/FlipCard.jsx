import React from "react";
import { Link } from "react-router-dom";

export const cardVariants = {
  city: {
    gradient: "from-[#ff73b9] to-[#ff40a1]",
    textView: "text-[#ff62b2]",
    border: "border-[#ff40a1]",
  },
  ski: {
    gradient: "from-[#47c2d7] to-[#279eb2]",
    textView: "text-[#2aaac1]",
    border: "border-[#279eb2]",
  },
  beach: {
    gradient: "from-[#fb9b88] to-[#f86647]",
    textView: "text-[#fa7f67]",
    border: "border-[#fa7f67]",
  },
  camping: {
    gradient: "from-[#00db93] to-[#00b97d]",
    textView: "text-[#00b97c]",
    border: "border-[#00b97d]",
  },
};

const FlipCard = (props) => {
  const variant = cardVariants[props.variant];
  // Below `lg` the flip is dropped: hover doesn't exist on touch, and the
  // rotating face would permanently cover the "View details" link. The card
  // renders as a plain stack there and only flips on pointer screens.
  return (
    <section className="flex h-full w-full items-center justify-center rounded-2xl">
      <div className="group relative w-full max-w-[30rem] bg-black/5 shadow-[-0.1rem_1.7rem_6.6rem_-3.2rem_rgba(0,0,0,0.5)] transition-all duration-1000 ease-in-out lg:h-60 lg:w-60 lg:hover:w-[30rem] lg:hover:shadow-[-0.1rem_1.7rem_6.6rem_-3.2rem_rgba(0,0,0,0.75)]">
        <div className="relative z-[100] w-full transition-all duration-1000 ease-in-out lg:absolute lg:right-0 lg:h-60 lg:w-60 lg:invisible lg:[perspective:100rem] lg:[&>*]:visible">
          <div className="relative h-full w-full origin-left transition-all duration-1000 ease-in-out lg:absolute lg:right-0 lg:[transform-style:preserve-3d] lg:group-hover:[transform:rotateY(-180deg)]">
            <div className="relative h-full w-full bg-[#fafbfa] lg:absolute lg:left-0 lg:top-0 lg:h-60 lg:w-60 lg:[backface-visibility:hidden]">
              <div
                className={`flex h-48 w-full flex-col items-center justify-center p-3 text-[#fafbfa] [clip-path:polygon(0_0,100%_0,100%_90%,57%_90%,50%_100%,43%_90%,0_90%)] bg-gradient-to-b ${variant.gradient}`}
              >
                {props.icon}

                <h2 className="mt-1 text-2xl">{props.OutSideTitle}</h2>
                <p className="-mt-[0.2rem] text-[1.2rem]">
                  From {props.OutSidePrice}
                </p>
              </div>

              {/* Prompts a hover that only exists on pointer screens. */}
              <div className="hidden items-center justify-center lg:flex">
                <p className={`mt-[0.2rem] text-[1.3rem] font-extrabold ${variant.textView}`}>
                  View me
                </p>
              </div>
            </div>
            <div className="hidden lg:absolute lg:left-0 lg:top-0 lg:block lg:h-full lg:w-full lg:bg-[#fafbfa] lg:[backface-visibility:hidden] lg:[transform:rotateY(180deg)]">
              <video
                className="h-auto min-h-full w-full object-cover [clip-path:polygon(0%_0%,100%_0%,90%_50%,100%_100%,0%_100%)]"
                loop
                autoPlay
                muted
                playsInline
              >
                <source src={props.video} type="video/mp4" />
              </video>
            </div>
          </div>
        </div>

        <div className="relative z-[1] w-full bg-[#fafbfa] p-4 transition-all duration-1000 ease-in-out lg:absolute lg:right-0 lg:top-0 lg:h-full lg:w-60 lg:shadow-[inset_20rem_0px_5rem_-2.5rem_rgba(0,0,0,0.25)] lg:group-hover:shadow-[inset_1rem_0px_5rem_-2.5rem_rgba(0,0,0,0.1)]">
          <div className="flex h-full w-full flex-col items-center text-center">
            <h3
              className={`mt-[0.2rem] w-full pb-4 text-[1.3rem] font-extrabold ${variant.textView}`}
            >
              {props.insideTitle}
            </h3>
            <p className="text-[#333]">{props.insideDescription}</p>
            <Link
              to={props.insidelink}
              className={`relative z-10 mt-6 inline-block w-[90%] overflow-hidden rounded-[5px] border-[3px] border-solid bg-[#3498db] px-5 py-2.5 text-base font-semibold text-white no-underline transition-colors duration-300 ease-in-out hover:bg-[#2980b9] active:bg-[#1f618d] lg:mt-8 ${variant.border}`}
            >
              View details
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FlipCard;
