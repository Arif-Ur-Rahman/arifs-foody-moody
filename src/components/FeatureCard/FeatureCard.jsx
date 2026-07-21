import React from "react";
import { FaCity } from "react-icons/fa";
import { IoFastFoodOutline } from "react-icons/io5";
import { SiSongoda } from "react-icons/si";
import { MdCampaign } from "react-icons/md";
import { CiDiscount1 } from "react-icons/ci";

import FlipCard from "./FlipCard";
import video1 from "../../assets/video/Dream Diver.mp4";
import video2 from "../../assets/video/food1.mp4";
const FeatureCard = () => {
  const videos = [
    {
      OutSideTitle: "200% Cashback",
      OutSidePrice: "Feature 1",
      Video: video2,
      insideTitle: "For Subscribed Clients",
      insideDescription:
        "We are offering 200% Cashback! 200% Euro Points on your every payment!",

      insideLink: "/Cashback",
      variant: "city",
      icon: <FaCity className="h-[3.25rem] w-[3.25rem] -mt-2 fill-[#fafbfa] text-[3vw]" />,
    },
    {
      OutSideTitle: "Special Day Gift",
      OutSidePrice: "Feature 2",
      Video: video2,
      insideTitle: "Special Day Gift",
      insideDescription:
        "On your special day like Birthday or Anniversary, We provide a Gift",
      insideLink: "/Gift",
      variant: "ski",
      icon: <IoFastFoodOutline className="h-[3.25rem] w-[3.25rem] -mt-2 fill-[#fafbfa] text-[3vw]" />,
    },
    {
      OutSideTitle: "Deal Of The Day",
      OutSidePrice: "Feature 3",
      Video: video1,
      insideTitle: "Deal Of The Day",
      insideDescription:
        "One Food for Each Day, With Surprising Offer & Many More!",

      insideLink: "/Deal",
      variant: "beach",
      icon: <SiSongoda className="h-[3.25rem] w-[3.25rem] -mt-2 fill-[#fafbfa] text-[3vw]" />,
    },
    {
      OutSideTitle: "7 Days Order Bonus",
      OutSidePrice: "Feature 4",
      Video: video2,
      insideTitle: "7 Days Order Bonus",
      insideDescription:
        "If someone Orders 7 days in a row, We will provide Bonus!",
      insideLink: "/SevenOrder",
      variant: "camping",
      icon: <MdCampaign className="h-[3.25rem] w-[3.25rem] -mt-2 fill-[#fafbfa] text-[3vw]" />,
    },
    {
      OutSideTitle: "City break",
      OutSidePrice: "$29",
      Video: video1,
      insideTitle: "For urban lovers",
      insideDescription:
        "As cities never sleep, there are always something going on, no matter what time!",
      insideLink: "/shef",
      variant: "city",
      icon: <FaCity className="h-[3.25rem] w-[3.25rem] -mt-2 fill-[#fafbfa] text-[3vw]" />,
    },
    {
      OutSideTitle: "City break",
      OutSidePrice: "$29",
      Video: video1,
      insideTitle: "For urban lovers",
      insideDescription:
        "As cities never sleep, there are always something going on, no matter what time!",

      insideLink: "/Subscription",
      variant: "ski",
      icon: <CiDiscount1 className="h-[3.25rem] w-[3.25rem] -mt-2 fill-[#fafbfa] text-[3vw]" />,
    },
  ];
  return (
    <main className="flex h-auto w-full flex-col justify-center bg-black p-4 lg:h-screen">
      <section className="mx-auto grid w-full max-w-[1400px] grid-cols-1 items-center gap-8 p-4 sm:grid-cols-2 lg:grid-cols-3">
        {videos.map((video) => (
          <FlipCard
            key={video.insideLink + video.OutSideTitle}
            OutSideTitle={video.OutSideTitle}
            OutSidePrice={video.OutSidePrice}
            video={video.Video}
            insideTitle={video.insideTitle}
            insideDescription={video.insideDescription}
            insidelink={video.insideLink}
            variant={video.variant}
            icon={video.icon}
          />
        ))}
      </section>
    </main>
  );
};

export default FeatureCard;
