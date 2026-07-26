// Single source of truth for the six cuisine menus.
//
// The `/Menu` landing grid and each cuisine's own page read from here, so a
// flag, blurb or accent colour only ever has to be changed in one place.
//
// `accent` is the flag-derived colour that themes a cuisine's page — it is
// handed to the page as the `--accent` custom property rather than a Tailwind
// class, because class names have to be statically analysable and these are
// chosen at runtime. `accentGlow` is the same hue as a soft rgba, used for
// the pool of light behind a dish and for hover shadows.

import biryani5 from '../assets/biryani5.png';
import biryani3 from '../assets/biryani3.png';
import ricePlatter from '../assets/food1.png';
import Hydarabadi from '../assets/Food_Image/IndianFood/Hydarabadi.png';
import chickenRoll from '../assets/NetherlandsFood/Chicken Roll.png';
import japaneseDish from '../container/Header/images/Japanese.png';

import BD_Flag from '../assets/flag/Flag_of_Bangladesh.svg.png';
import Indian_Flag from '../assets/flag/Flag_of_India.svg.png';
import Netherlands_Flag from '../assets/flag/Flag_of_the_Netherlands.svg.png';
import Japanese_Flag from '../assets/flag/Flag_of_Japan.svg.png';
import Thailand_Flag from '../assets/flag/Flag_of_Thailand.svg.png';
import Chinese_Flag from "../assets/flag/Flag_of_the_People's_Republic_of_China.svg.webp";

const cuisines = {
  bangladeshi: {
    name: 'Bangladeshi',
    to: '/BanglaFood',
    flag: BD_Flag,
    img: biryani5,
    blurb: 'Kacchi, tehari and the slow-cooked classics of Dhaka.',
    tagline: 'From the kitchens of Dhaka',
    // Bottle green of the flag, with its red disc as the secondary.
    accent: '#0f8a63',
    accentGlow: 'rgba(15, 138, 99, 0.32)',
  },
  indian: {
    name: 'Indian',
    to: '/indian-menu',
    flag: Indian_Flag,
    img: Hydarabadi,
    blurb: 'Tandoor breads, rich curries and South Indian favourites.',
    tagline: 'Spice route classics',
    // Saffron.
    accent: '#ff9933',
    accentGlow: 'rgba(255, 153, 51, 0.32)',
  },
  dutch: {
    name: 'Dutch',
    to: '/Netherlands-Food',
    flag: Netherlands_Flag,
    img: chickenRoll,
    blurb: 'Comfort food from Rotterdam — bitterballen to stroopwafel.',
    tagline: 'Comfort food from Rotterdam',
    // House of Orange.
    accent: '#f47b20',
    accentGlow: 'rgba(244, 123, 32, 0.32)',
  },
  japanese: {
    name: 'Japanese',
    to: '/JapaneseMenu',
    flag: Japanese_Flag,
    img: japaneseDish,
    blurb: 'Sushi, ramen and small plates built on clean flavours.',
    tagline: 'Clean flavours, quiet plates',
    // Hinomaru crimson.
    accent: '#e0364f',
    accentGlow: 'rgba(224, 54, 79, 0.3)',
  },
  thai: {
    name: 'Thai',
    to: '/ThaiFood',
    flag: Thailand_Flag,
    img: ricePlatter,
    blurb: 'Lemongrass, chilli and lime across every course.',
    tagline: 'Lemongrass, chilli and lime',
    // Trairanga red, lifted so it reads on black.
    accent: '#d33a52',
    accentGlow: 'rgba(211, 58, 82, 0.3)',
  },
  chinese: {
    name: 'Chinese',
    to: '/ChaineseFood',
    flag: Chinese_Flag,
    img: biryani3,
    blurb: 'Wok classics, dim sum baskets and hand-pulled noodles.',
    tagline: 'Wok fire and dim sum baskets',
    // Flag gold rather than flag red — red on near-black loses its punch.
    accent: '#f5c518',
    accentGlow: 'rgba(245, 197, 24, 0.32)',
  },
};

// Insertion order is the order the `/Menu` grid shows them in.
export const CUISINE_LIST = Object.values(cuisines);

export default cuisines;
