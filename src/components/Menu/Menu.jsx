// Menu.jsx

import React from 'react';
import { Link } from 'react-router-dom';

import Navbar from '../Navbar/Navbar';
import Footer from '../../container/Footer/Footer';
import { SubHeading, Reveal } from '../../components';

// Dish cut-outs. These are transparent PNGs, which is why the cards float the
// dish over a pool of light rather than cropping a photo into a frame.
import biryani5 from '../../assets/biryani5.png';
import biryani3 from '../../assets/biryani3.png';
import ricePlatter from '../../assets/food1.png';
import Hydarabadi from '../../assets/Food_Image/IndianFood/Hydarabadi.png';
import chickenRoll from '../../assets/NetherlandsFood/Chicken Roll.png';
import japaneseDish from '../../container/Header/images/Japanese.png';

import BD_Flag from '../../assets/flag/Flag_of_Bangladesh.svg.png';
import Indian_Flag from '../../assets/flag/Flag_of_India.svg.png';
import Netherlands_Flag from '../../assets/flag/Flag_of_the_Netherlands.svg.png';
import Japanese_Flag from '../../assets/flag/Flag_of_Japan.svg.png';
import Thailand_Flag from '../../assets/flag/Flag_of_Thailand.svg.png';
import Chinese_Flag from "../../assets/flag/Flag_of_the_People's_Republic_of_China.svg.webp";

const MENUS = [
  {
    name: 'Bangladeshi',
    to: '/BanglaFood',
    flag: BD_Flag,
    img: biryani5,
    blurb: 'Kacchi, tehari and the slow-cooked classics of Dhaka.',
  },
  {
    name: 'Indian',
    to: '/indian-menu',
    flag: Indian_Flag,
    img: Hydarabadi,
    blurb: 'Tandoor breads, rich curries and South Indian favourites.',
  },
  {
    name: 'Dutch',
    to: '/Netherlands-Food',
    flag: Netherlands_Flag,
    img: chickenRoll,
    blurb: 'Comfort food from Rotterdam — bitterballen to stroopwafel.',
  },
  {
    name: 'Japanese',
    to: '/JapaneseMenu',
    flag: Japanese_Flag,
    img: japaneseDish,
    blurb: 'Sushi, ramen and small plates built on clean flavours.',
  },
  {
    name: 'Thai',
    to: '/ThaiFood',
    flag: Thailand_Flag,
    img: ricePlatter,
    blurb: 'Lemongrass, chilli and lime across every course.',
  },
  {
    name: 'Chinese',
    to: '/ChaineseFood',
    flag: Chinese_Flag,
    img: biryani3,
    blurb: 'Wok classics, dim sum baskets and hand-pulled noodles.',
  },
];

const Menu = () => {
  return (
    <div className="bg-richblack">
      <Navbar />

      <div className="app__bg section__padding min-h-screen">
        <Reveal variant="blur" className="mx-auto mb-16 max-w-[720px] text-center">
          <SubHeading title="Fresh food for good health" />
          <h1 className="headtext__cormorant">Explore Our Menus</h1>
          <p className="p__opensans mt-6 text-graymuted">
            Six kitchens under one roof. Pick a cuisine and we will take you
            straight to its table.
          </p>
        </Reveal>

        <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {MENUS.map((menu, index) => (
            // Reveal plays the entrance; the hover lift lives on the <Link>
            // inside it, because a filled entrance transform on the same
            // element would override the hover.
            <Reveal key={menu.to} variant="up" delay={index * 100}>
              <Link
                to={menu.to}
                className="group relative flex h-full flex-col items-center overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.07] to-white/[0.01] px-6 pb-6 pt-10 text-center transition-all duration-500 ease-out hover:-translate-y-2 hover:border-golden/50 hover:shadow-[0_28px_55px_-18px_rgba(0,0,0,0.95)]"
              >
                {/* Warm pool of light under the plate, raised on hover. */}
                <span className="pointer-events-none absolute left-1/2 top-16 h-48 w-48 -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,166,51,0.28)_0%,transparent_70%)] opacity-60 transition-opacity duration-500 group-hover:opacity-100" />

                <img
                  src={menu.flag}
                  alt=""
                  className="absolute right-4 top-4 h-6 w-9 rounded-[3px] object-cover opacity-80 ring-1 ring-white/20 transition-all duration-500 group-hover:scale-110 group-hover:opacity-100"
                />

                <div className="relative flex h-44 w-full items-center justify-center">
                  <img
                    src={menu.img}
                    alt={`${menu.name} dish`}
                    className="max-h-full max-w-[78%] object-contain drop-shadow-[0_18px_28px_rgba(0,0,0,0.65)] transition-transform duration-700 ease-out group-hover:scale-110 group-hover:-rotate-2"
                  />
                </div>

                <h3 className="relative mt-6 font-cormorant text-[28px] font-bold capitalize tracking-[0.04em] text-golden">
                  {menu.name}
                </h3>
                <p className="relative mt-2 flex-1 text-sm leading-relaxed text-graymuted">
                  {menu.blurb}
                </p>

                <span className="relative mt-6 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.25em] text-white transition-colors duration-300 group-hover:text-golden">
                  View menu
                  <span aria-hidden="true" className="transition-transform duration-300 ease-out group-hover:translate-x-1.5">
                    &rarr;
                  </span>
                </span>

                {/* Gold rule that draws across the foot of the card on hover. */}
                <span className="pointer-events-none absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 bg-gradient-to-r from-transparent via-golden to-transparent transition-transform duration-500 ease-out group-hover:scale-x-100" />
              </Link>
            </Reveal>
          ))}
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Menu;
