import React, { useState } from "react";
import { Link } from "react-router-dom";

// Generic plates, reused where a dish has no photograph of its own.
import biryani from "../../assets/biryani.png";
import biryani2 from "../../assets/biryani2.png";
import biryani3 from "../../assets/biryani3.png";

// Indian
import H_Biriyani from "../../assets/Food_Image/IndianFood/Hydarabadi.png";
import C_Biriyani from "../../assets/Food_Image/IndianFood/ChickenBiriyani.png";
import Fish from "../../assets/Food_Image/IndianFood/Fishcurry.png";
import Kazu from "../../assets/Food_Image/IndianFood/Kajukatli.png";
import dosa from "../../assets/Food_Image/IndianFood/dosa.png";
import Halwa from "../../assets/Food_Image/IndianFood/gajarhalwa.png";
import naan from "../../assets/Food_Image/IndianFood/naan.png";

// Dutch
import breakfastCake from "../../assets/NetherlandsFood/Breakfast Cake.png";
import chickenRoll from "../../assets/NetherlandsFood/Chicken Roll.png";
import chocolatePettis from "../../assets/NetherlandsFood/Chocolate Pettis.png";

import BD_Flag from "../../assets/flag/Flag_of_Bangladesh.svg.png";
import Indian_Flag from "../../assets/flag/Flag_of_India.svg.png";
import Netharlands_Flag from "../../assets/flag/Flag_of_the_Netherlands.svg.png";
import Thailand_Flag from "../../assets/flag/Flag_of_Thailand.svg.png";
import Chinese_Flag from "../../assets/flag/Flag_of_the_People's_Republic_of_China.svg.webp";
import Japanese_Flag from "../../assets/flag/Flag_of_Japan.svg.png";

// One row per cuisine, each carrying its own dishes. This replaces a chain of
// six near-identical JSX branches (including an unreachable duplicate) that
// made adding a dish a copy-paste job.
const CUISINES = [
  {
    name: "BD Food Menu",
    tagline: "Delicious Bangladeshi Items",
    flag: BD_Flag,
    link: "BanglaFood",
    dishes: [
      { img: biryani, title: "Kacchi Biriyani", subTitle: "Spiced mutton layered with basmati rice" },
      { img: biryani2, title: "Morog Polau", subTitle: "Chicken roast, kebab and borhani" },
      { img: biryani3, title: "Beef Khichuri", subTitle: "Slow-cooked beef with hot khichuri" },
      { img: biryani2, title: "Beef Tehari", subTitle: "Short-grain rice with mustard oil and beef" },
      { img: biryani3, title: "Chicken Jhaal Fry", subTitle: "Seared with green chilli and dark masala" },
      { img: biryani, title: "Illish & Egg", subTitle: "Hilsa in mustard gravy with soft-boiled egg" },
      { img: biryani, title: "Fish Fry & Rice", subTitle: "Bangladeshi fried rice cooked with fish" },
      { img: biryani2, title: "Sheek Kebab With Naan", subTitle: "Charred kebab with fresh tandoor naan" },
      { img: biryani3, title: "Mangso Parata", subTitle: "Slow-cooked mutton with flaky paratha" },
    ],
  },
  {
    name: "Indian Menu",
    tagline: "Authentic Indian flavors",
    flag: Indian_Flag,
    link: "indian-menu",
    dishes: [
      { img: C_Biriyani, title: "Butter Chicken", subTitle: "Tender chicken in a rich buttery tomato sauce" },
      { img: naan, title: "Naan", subTitle: "Soft tandoor bread, perfect for dipping" },
      { img: Fish, title: "Fish Curry", subTitle: "Spiced curry with fish and toasted masala" },
      { img: Halwa, title: "Gajar Halwa", subTitle: "Sweet carrot pudding, a classic dessert" },
      { img: Kazu, title: "Kaju Katli", subTitle: "Delicate cashew fudge, cut in diamonds" },
      { img: H_Biriyani, title: "Hyderabadi Biriyani", subTitle: "Finger-licking South Indian preparation" },
      { img: dosa, title: "Matar Paneer", subTitle: "Paneer and peas in a fragrant gravy" },
      { img: biryani, title: "Tandoori Chicken", subTitle: "A famous North Indian tandoor cuisine" },
      { img: biryani2, title: "Masala Dosa", subTitle: "Crisp rice crepe with spiced potato" },
    ],
  },
  {
    name: "Netherland Food Items",
    tagline: "Dutch classics and comfort food",
    flag: Netharlands_Flag,
    link: "Netherlands-Food",
    dishes: [
      { img: breakfastCake, title: "Stroopwafel", subTitle: "Thin waffle cookies filled with caramel syrup" },
      { img: chickenRoll, title: "Bitterballen", subTitle: "Deep-fried snack filled with beef ragout" },
      { img: breakfastCake, title: "Poffertjes", subTitle: "Fluffy mini pancakes with butter and sugar" },
      { img: chickenRoll, title: "Erwtensoep", subTitle: "Thick pea soup with pork, celery and leeks" },
      { img: chocolatePettis, title: "Kroket", subTitle: "Crisp roll filled with a slow-cooked ragout" },
      { img: chocolatePettis, title: "Haring", subTitle: "Raw herring served with onion and pickles" },
    ],
  },
  {
    name: "Japanese Food Menu",
    tagline: "Healthy Japanese delicacies",
    flag: Japanese_Flag,
    link: "JapaneseMenu",
    dishes: [
      { img: biryani, title: "Sushi", subTitle: "Vinegared rice with fresh seafood or vegetables" },
      { img: biryani2, title: "Ramen", subTitle: "Wheat noodles in a long-simmered broth" },
      { img: biryani3, title: "Okonomiyaki", subTitle: "Savoury pancake layered with cabbage" },
      { img: biryani2, title: "Tempura", subTitle: "Lightly battered seafood and vegetables" },
      { img: biryani3, title: "Matcha", subTitle: "Stone-ground green tea, whisked to order" },
      { img: biryani, title: "Mochi", subTitle: "Chewy rice cakes with sweet bean paste" },
      { img: biryani, title: "Takoyaki", subTitle: "Octopus batter balls with savoury sauce" },
      { img: biryani2, title: "Sashimi", subTitle: "Fresh slices of raw fish, served without rice" },
      { img: biryani3, title: "Yakitori", subTitle: "Grilled skewers glazed over charcoal" },
    ],
  },
  {
    name: "Thai Food",
    tagline: "Traditional Thai kitchen",
    flag: Thailand_Flag,
    link: "ThaiFood",
    dishes: [
      { img: biryani, title: "Pad Thai", subTitle: "Wok-fried rice noodles with tamarind and peanut" },
      { img: biryani2, title: "Tom Yum Goong", subTitle: "Hot and sour prawn soup with lemongrass" },
      { img: biryani3, title: "Green Curry", subTitle: "Aromatic curry built on green curry paste" },
      { img: biryani2, title: "Som Tam", subTitle: "Green papaya salad pounded with chilli and lime" },
      { img: biryani3, title: "Massaman Curry", subTitle: "Mild, rich curry with potato and peanut" },
      { img: biryani, title: "Mango Sticky Rice", subTitle: "Sweet coconut rice with ripe mango" },
      { img: biryani, title: "Chicken Satay", subTitle: "Grilled skewers with peanut sauce" },
      { img: biryani2, title: "Tom Kha Gai", subTitle: "Coconut chicken soup with galangal" },
      { img: biryani3, title: "Pad Krapow", subTitle: "Holy basil stir-fry with a crisp fried egg" },
    ],
  },
  {
    name: "Chinese Items",
    tagline: "Our Chinese specials",
    flag: Chinese_Flag,
    link: "ChaineseFood",
    dishes: [
      { img: biryani, title: "Kung Pao Chicken", subTitle: "Diced chicken with peanuts and dried chilli" },
      { img: biryani2, title: "Mapo Tofu", subTitle: "Spicy, numbing tofu with minced pork" },
      { img: biryani3, title: "Dim Sum Basket", subTitle: "Steamed dumplings, served three ways" },
      { img: biryani2, title: "Peking Duck", subTitle: "Lacquered duck with pancakes and scallion" },
      { img: biryani3, title: "Chow Mein", subTitle: "Tossed noodles with vegetables and egg" },
      { img: biryani, title: "Sweet & Sour Pork", subTitle: "Crisp pork in a bright tangy glaze" },
      { img: biryani, title: "Hot & Sour Soup", subTitle: "Peppered broth with tofu and bamboo" },
      { img: biryani2, title: "Spring Rolls", subTitle: "Golden rolls with a crisp vegetable filling" },
      { img: biryani3, title: "Yangzhou Fried Rice", subTitle: "Wok rice with prawn, egg and char siu" },
    ],
  },
];

const Megamenu = () => {
  const [hovering, setHovering] = useState(null);
  // Land on the first cuisine rather than a seventh, separate default list.
  const active = hovering === null ? 0 : hovering;
  const cuisine = CUISINES[active];

  return (
    // Opacity-only entrance: this panel is placed with `-translate-x-[40%]`,
    // and a transform-based animation would replace that and shunt it sideways.
    //
    // The `before:` strip is a hover bridge, not decoration. This panel opens
    // on the parent <li>'s mouseleave, and the `mt-3` gap below the link
    // belongs to neither box — so without something spanning it, the pointer
    // leaves the <li> subtree on its way down here and the menu closes before
    // it can be used. The strip fills exactly that gap.
    <div className="absolute left-1/2 top-full z-[3] mt-3 w-[80vw] max-w-[1180px] -translate-x-[40%] cursor-default rounded-2xl border border-golden/25 bg-[#0b0b0b]/95 shadow-[0_35px_70px_-20px_rgba(0,0,0,0.9)] backdrop-blur-xl before:absolute before:-top-3 before:left-0 before:h-3 before:w-full before:content-[''] motion-safe:animate-fade-in">
      <div className="overflow-hidden rounded-2xl">
        {/* Gold filament along the top edge, echoing the logo's foil. */}
        <div className="h-px w-full bg-gradient-to-r from-transparent via-golden to-transparent" />

        <div className="grid grid-cols-[minmax(0,300px)_minmax(0,1fr)]">
          {/* --- Cuisine rail --- */}
          <div className="border-r border-white/5 bg-white/[0.02] p-3">
            {CUISINES.map((item, index) => (
              <Link
                key={item.name}
                to={`/${item.link}`}
                onMouseEnter={() => setHovering(index)}
                className={`group relative flex items-center gap-3 rounded-xl px-3 py-2.5 transition-colors duration-300 motion-safe:animate-fade-up ${
                  active === index ? "bg-golden/10" : "hover:bg-white/5"
                }`}
                style={{ animationDelay: `${index * 45}ms` }}
              >
                {/* Gold marker that grows against the active row. */}
                <span
                  className={`absolute left-0 top-1/2 h-7 w-[3px] -translate-y-1/2 rounded-full bg-golden transition-transform duration-300 ease-out ${
                    active === index ? "scale-y-100" : "scale-y-0"
                  }`}
                />
                <img
                  src={item.flag}
                  alt=""
                  className="h-8 w-11 shrink-0 rounded-[3px] object-cover ring-1 ring-white/15 transition-transform duration-300 ease-out group-hover:scale-110"
                />
                <div className="min-w-0">
                  <h4
                    className={`truncate font-cormorant text-[15px] font-bold transition-colors duration-300 ${
                      active === index ? "text-golden" : "text-white"
                    }`}
                  >
                    {item.name}
                  </h4>
                  <p className="truncate text-[11px] text-graymuted">{item.tagline}</p>
                </div>
              </Link>
            ))}
          </div>

          {/* --- Dishes. Keyed on the cuisine so the cards re-stagger on switch. --- */}
          <div key={active} className="p-5">
            <div className="mb-4 flex items-baseline justify-between gap-4">
              <h3 className="font-cormorant text-[26px] font-bold capitalize tracking-[0.04em] text-golden">
                {cuisine.name}
              </h3>
              <div className="mx-4 h-px flex-1 bg-gradient-to-r from-golden/40 to-transparent" />
              <Link
                to={`/${cuisine.link}`}
                className="nav__link shrink-0 text-[11px] uppercase tracking-[0.2em] text-graymuted transition-colors duration-300 hover:text-golden"
              >
                View all
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-2 xl:grid-cols-3">
              {cuisine.dishes.map((dish, index) => (
                <Link
                  key={dish.title}
                  to={`/${cuisine.link}`}
                  className="group flex items-center gap-3 rounded-xl border border-white/5 bg-white/[0.03] p-2 transition-colors duration-300 hover:border-golden/40 hover:bg-white/[0.07] motion-safe:animate-fade-up"
                  style={{ animationDelay: `${index * 40}ms` }}
                >
                  {/* The lift lives on the thumbnail, not the card: the card
                      carries a filled entrance transform that would win. */}
                  <div className="h-11 w-11 shrink-0 overflow-hidden rounded-lg bg-black/40 ring-1 ring-white/10">
                    <img
                      src={dish.img}
                      alt=""
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-110"
                    />
                  </div>
                  <div className="min-w-0">
                    <h6 className="truncate text-[13px] font-bold text-white transition-colors duration-300 group-hover:text-golden">
                      {dish.title}
                    </h6>
                    <p className="line-clamp-2 text-[11px] leading-tight text-graymuted">
                      {dish.subTitle}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Megamenu;
