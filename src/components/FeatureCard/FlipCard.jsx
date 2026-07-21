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
  return (
    <section className="flex h-full w-full items-center justify-center rounded-2xl">
      <div className="group relative h-60 w-60 bg-black/5 shadow-[-0.1rem_1.7rem_6.6rem_-3.2rem_rgba(0,0,0,0.5)] transition-all duration-1000 ease-in-out hover:w-[30rem] hover:shadow-[-0.1rem_1.7rem_6.6rem_-3.2rem_rgba(0,0,0,0.75)] max-[500px]:w-20 max-[500px]:hover:w-80 max-[320px]:hover:w-72">
        <div className="absolute right-0 z-[100] h-60 w-60 perspective-[100rem] transition-all duration-1000 ease-in-out invisible [&>*]:visible max-[500px]:w-40">
          <div className="absolute right-0 h-full w-full origin-left transform-3d transition-all duration-1000 ease-in-out group-hover:[transform:rotateY(-180deg)]">
            <div className="absolute left-0 top-0 h-60 w-60 backface-hidden bg-[#fafbfa]">
              <div
                className={`flex h-48 w-full flex-col items-center justify-center p-3 text-[#fafbfa] [clip-path:polygon(0_0,100%_0,100%_90%,57%_90%,50%_100%,43%_90%,0_90%)] bg-gradient-to-b ${variant.gradient}`}
              >
                {props.icon}

                <h2 className="mt-1 text-2xl">{props.OutSideTitle}</h2>
                <p className="-mt-[0.2rem] text-[1.2rem]">
                  From {props.OutSidePrice}
                </p>
              </div>

              <div className="flex items-center justify-center">
                <p className={`mt-[0.2rem] text-[1.3rem] font-extrabold ${variant.textView}`}>
                  View me
                </p>
              </div>
            </div>
            <div className="absolute left-0 top-0 h-full w-full backface-hidden bg-[#fafbfa] [transform:rotateY(180deg)]">
              <video
                className="h-auto min-h-full w-full object-cover [clip-path:polygon(0%_0%,100%_0%,90%_50%,100%_100%,0%_100%)]"
                loop
                autoPlay
                muted
              >
                <source src={props.video} type="video/mp4" />
              </video>
            </div>
          </div>
        </div>

        <div className="absolute right-0 top-0 z-[1] h-full w-60 bg-[#fafbfa] p-4 shadow-[inset_20rem_0px_5rem_-2.5rem_rgba(0,0,0,0.25)] transition-all duration-1000 ease-in-out group-hover:shadow-[inset_1rem_0px_5rem_-2.5rem_rgba(0,0,0,0.1)] max-[500px]:w-40">
          <div className="flex h-full w-full flex-col items-center text-center">
            <h3
              className={`mt-[0.2rem] w-full pb-4 text-[1.3rem] font-extrabold max-[500px]:m-0 max-[500px]:p-2 max-[500px]:text-base ${variant.textView}`}
            >
              {props.insideTitle}
            </h3>
            <p className="text-[#333]">{props.insideDescription}</p>
            <Link
              to={props.insidelink}
              className={`relative z-10 mt-8 inline-block w-[90%] overflow-hidden rounded-[5px] border-[3px] border-solid bg-[#3498db] px-5 py-2.5 text-base font-semibold text-white no-underline transition-colors duration-300 ease-in-out hover:bg-[#2980b9] active:bg-[#1f618d] max-[500px]:m-0 max-[500px]:p-0 ${variant.border}`}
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
