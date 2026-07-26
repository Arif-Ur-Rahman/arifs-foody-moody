import React from "react";
import { BsCashCoin } from "react-icons/bs";
import { FaBirthdayCake } from "react-icons/fa";
import { IoFastFoodOutline } from "react-icons/io5";
import { MdOutlineRepeat } from "react-icons/md";
import { TbToolsKitchen2 } from "react-icons/tb";
import { LuCalendarHeart } from "react-icons/lu";

import PerkCard from "./PerkCard";
import { SubHeading, Reveal } from "../../components";
import video1 from "../../assets/video/Dream Diver.mp4";
import video2 from "../../assets/video/food1.mp4";

const iconClass = "h-7 w-7";

// Every card points at a page that exists, and says what that page actually
// offers — the two placeholder "City break / $29" tiles that used to sit at the
// end of this grid are now the subscription and private-chef services.
const PERKS = [
  {
    index: "01",
    title: "200% Cashback",
    highlight: "For subscribed clients",
    description:
      "Every full payment earns 200% back as Euro points. Spend them on a later order — up to half the bill — and they stay valid for six months.",
    to: "/Cashback",
    video: video2,
    icon: <BsCashCoin className={iconClass} />,
  },
  {
    index: "02",
    title: "Special Day Gift",
    highlight: "Birthday & anniversary",
    description:
      "Tell us the date that matters. When it comes round, a gift arrives with your order — no code to remember, no claim to file.",
    to: "/Gift",
    video: video2,
    icon: <FaBirthdayCake className={iconClass} />,
  },
  {
    index: "03",
    title: "Deal Of The Day",
    highlight: "New every morning",
    description:
      "One dish picked each day and priced to move, pulled from a different kitchen every time. Today's is waiting on the deal page.",
    to: "/Deal",
    video: video1,
    icon: <IoFastFoodOutline className={iconClass} />,
  },
  {
    index: "04",
    title: "7 Days Order Bonus",
    highlight: "A week in a row",
    description:
      "Order seven days running and the eighth brings a bonus on the house. The streak counts automatically from your first order.",
    to: "/SevenOrder",
    video: video2,
    icon: <MdOutlineRepeat className={iconClass} />,
  },
  {
    index: "05",
    title: "Meal Subscription",
    highlight: "Weekly or monthly",
    description:
      "A standing plan across all six kitchens, delivered on your schedule. Subscribers are the ones the cashback rate is written for.",
    to: "/Subscription",
    video: video1,
    icon: <LuCalendarHeart className={iconClass} />,
  },
  {
    index: "06",
    title: "Chef At Your Table",
    highlight: "Book by the evening",
    description:
      "Hire one of our chefs to cook in your own kitchen — service, equipment and the shopping handled, you just sit down to eat.",
    to: "/shef",
    video: video1,
    icon: <TbToolsKitchen2 className={iconClass} />,
  },
];

const FeatureCard = () => (
  <main className="bg-richblack">
    <section className="section__padding mx-auto w-full max-w-[1400px]">
      <Reveal variant="blur" className="mx-auto mb-14 max-w-[720px] text-center">
        <SubHeading title="Six reasons to come back" />
        <h2 className="headtext__cormorant">What You Get</h2>
        <p className="p__opensans mt-6 normal-case text-graymuted">
          Perks that stack: order, earn, and spend it back on the next table.
        </p>
      </Reveal>

      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {PERKS.map((perk, i) => (
          // Reveal plays the entrance; the hover lift lives on the card inside
          // it, because a filled entrance transform on the same element would
          // override the hover.
          <Reveal key={perk.to} variant="up" delay={i * 90}>
            <PerkCard {...perk} />
          </Reveal>
        ))}
      </div>
    </section>
  </main>
);

export default FeatureCard;
