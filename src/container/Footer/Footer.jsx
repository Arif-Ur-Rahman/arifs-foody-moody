import React from "react";
import { FiFacebook, FiTwitter, FiInstagram } from "react-icons/fi";

import { Logo, Reveal } from "../../components";

import ReservationCard from "./reservationCard/ReservationCard";

const socialIcon = "m-2 cursor-pointer text-[24px] text-white transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-125 hover:text-golden";

const Footer = () => (
  <>
    <div className="section__padding relative z-[1] flex w-full flex-col items-center justify-start bg-richblack pt-0 max-[650px]:px-0 max-[650px]:pb-8" id="login">
      <div className="mt-20 flex w-full items-start justify-between px-8 max-[1150px]:flex-col max-[1150px]:items-center max-[1150px]:px-0">
        <Reveal variant="up" className="m-4 flex-1 text-center max-[1150px]:mx-0 max-[1150px]:my-8 max-[1150px]:w-full">
          <h1 className="mb-4 font-cormorant text-[32px] font-normal capitalize leading-[41.6px] tracking-[0.04em] text-white min-2000:text-[51px] min-2000:leading-[61.6px]">Contact Us</h1>
          <p className="p__opensans">Weena zuid 130, ext 405, 3012 NC Rotterdam, Netherlands.</p>
          <p className="p__opensans">+31644215009</p>
          <p className="p__opensans">foodymoody@dreamdiver.nl</p>
        </Reveal>

        <Reveal variant="up" delay={140} className="m-4 flex-1 text-center max-[1150px]:mx-0 max-[1150px]:my-8 max-[1150px]:w-full">
          <Logo className="mx-auto mb-3 w-[230px] max-[350px]:w-[80%]" />
          <p className="p__opensans">
            &quot;The best way to find yourself is to lose yourself in the
            service of others.&quot;
          </p>
          <div className="mt-2 flex items-center justify-center">
            <FiFacebook className={socialIcon} />
            <FiTwitter className={socialIcon} />
            <FiInstagram className={socialIcon} />
          </div>
        </Reveal>

        <Reveal variant="up" delay={280} className="m-4 flex-1 text-center max-[1150px]:mx-0 max-[1150px]:my-8 max-[1150px]:w-full">
          <ReservationCard />
        </Reveal>
      </div>

      <Reveal variant="fade" delay={200} className="mt-12">
        <p className="p__opensans">2024 Dream Diver. All Rights reserved.</p>
        <p className="p__opensans">Owned by Arif Ur Rahman</p>
      </Reveal>
    </div>
  </>
);

export default Footer;
