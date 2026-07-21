import React from "react";
import { FiFacebook, FiTwitter, FiInstagram } from "react-icons/fi";

import { images } from "../../constants";

import ReservationCard from "./reservationCard/ReservationCard";

const Footer = () => (
  <>
    <div className="section__padding relative z-[1] flex w-full flex-col items-center justify-start bg-richblack pt-0 max-[650px]:px-0 max-[650px]:pb-8" id="login">
      <div className="mt-20 flex w-full items-start justify-between px-8 max-[1150px]:flex-col max-[1150px]:items-center max-[1150px]:px-0">
        <div className="m-4 flex-1 text-center max-[1150px]:mx-0 max-[1150px]:my-8 max-[1150px]:w-full">
          <h1 className="mb-4 font-cormorant text-[32px] font-normal capitalize leading-[41.6px] tracking-[0.04em] text-white min-2000:text-[51px] min-2000:leading-[61.6px]">Contact Us</h1>
          <p className="p__opensans">Weena zuid 130, ext 405, 3012 NC Rotterdam, Netherlands.</p>
          <p className="p__opensans">+31644215009</p>
          <p className="p__opensans">foodymoody@dreamdiver.nl</p>
        </div>

        <div className="m-4 flex-1 text-center max-[1150px]:mx-0 max-[1150px]:my-8 max-[1150px]:w-full">
          <img src={images.foodymoody} alt="Meaningful description" className="mb-3 w-[210px] max-[350px]:w-[80%]" />
          <p className="p__opensans">
            &quot;The best way to find yourself is to lose yourself in the
            service of others.&quot;
          </p>
          <div className="mt-2 flex items-center justify-center">
            <FiFacebook className="m-2 cursor-pointer text-[24px] text-white hover:text-golden" />
            <FiTwitter className="m-2 cursor-pointer text-[24px] text-white hover:text-golden" />
            <FiInstagram className="m-2 cursor-pointer text-[24px] text-white hover:text-golden" />
          </div>
        </div>

        <div className="m-4 flex-1 text-center max-[1150px]:mx-0 max-[1150px]:my-8 max-[1150px]:w-full">
          <ReservationCard />
        </div>
      </div>

      <div className="mt-12">
        <p className="p__opensans">2024 Dream Diver. All Rights reserved.</p>
      </div>
    </div>
  </>
);

export default Footer;
