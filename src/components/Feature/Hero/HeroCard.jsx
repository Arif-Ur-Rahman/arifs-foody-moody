import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import cashback from "../../../assets/Food_Image/Cashback.webp";
import gift from "../../../assets/Food_Image/special_day_Gift.jpg";
import sevenDay from "../../../assets/Banner/7_Day_order_in_a_row_Bonus.webp";
import biryani from "../../../assets/biryani.png";
import biryani2 from "../../../assets/biryani2.png";
import biryani5 from "../../../assets/biryani5.png";
import food1 from "../../../assets/food1.png";
import food3 from "../../../assets/food3.png";
import food4 from "../../../assets/food4.png";
import food2 from "../../../assets/Food_Image/food2.jpg";
import food3jpg from "../../../assets/Food_Image/food3.jpg";
import japanese from "../../../container/Header/images/Japanese.png";

// Three tiles, each one a doorway to the perk it advertises. The images rotate
// on their own clock so the cluster is never in step with itself — the older
// polaroid stack did the same, this keeps the movement and drops the frames.
const TILES = [
  {
    label: "200% Cashback",
    caption: "Euro points on every order",
    to: "/Cashback",
    interval: 5000,
    images: [cashback, food2, biryani2],
  },
  {
    label: "Special Day Gift",
    caption: "Birthdays & anniversaries",
    to: "/Gift",
    interval: 4000,
    images: [gift, food1, food4, japanese],
  },
  {
    label: "7 Days Bonus",
    caption: "A week in a row pays back",
    to: "/SevenOrder",
    interval: 3000,
    images: [sevenDay, biryani5, food3, food3jpg, biryani],
  },
];

// The preloader waits on the first frame of each tile — an empty cluster is
// exactly what the curtain is there to hide.
export const featureHeroAssets = TILES.map((tile) => tile.images[0]);

// `offset` staggers the tile within the cluster and lives on the wrapper: the
// hover lift on the <Link> is a transform too, and the two would overwrite
// each other on a single element.
const ShowcaseTile = ({ tile, offset }) => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(
      () => setIndex((prev) => (prev + 1) % tile.images.length),
      tile.interval
    );
    return () => clearInterval(timer);
  }, [tile.images.length, tile.interval]);

  return (
    <div className={`w-1/3 ${offset}`}>
      <Link
        to={tile.to}
        className="group relative block aspect-[3/4] overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] shadow-[0_28px_55px_-22px_rgba(0,0,0,0.95)] transition-all duration-500 ease-out hover:-translate-y-2 hover:border-golden/60"
      >
        {/* Keyed so React swaps the node on every tick and the fade replays. */}
        <img
          key={tile.images[index]}
          src={tile.images[index]}
          alt={tile.label}
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110 motion-safe:animate-fade-in"
        />

        {/* Keeps the caption legible over whatever photo is showing. */}
        <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />

        <span className="absolute inset-x-0 bottom-0 p-3 sm:p-4">
          <span className="block font-cormorant text-[17px] font-bold capitalize leading-tight tracking-[0.04em] text-golden sm:text-[22px]">
            {tile.label}
          </span>
          <span className="mt-1 hidden text-[11px] leading-snug text-graymuted sm:block">
            {tile.caption}
          </span>
        </span>

        <span className="pointer-events-none absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 bg-gradient-to-r from-transparent via-golden to-transparent transition-transform duration-500 ease-out group-hover:scale-x-100" />
      </Link>
    </div>
  );
};

const HeroShowcase = () => (
  // Sizes come off the container, not the viewport, so the cluster keeps its
  // proportions whether it owns the full width or half of the hero.
  <div className="flex w-full max-w-[560px] items-center justify-center gap-3 sm:gap-4">
    <ShowcaseTile tile={TILES[0]} offset="translate-y-6" />
    <ShowcaseTile tile={TILES[1]} offset="-translate-y-4" />
    <ShowcaseTile tile={TILES[2]} offset="translate-y-6" />
  </div>
);

export default HeroShowcase;
