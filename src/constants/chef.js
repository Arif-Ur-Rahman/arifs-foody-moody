// Single source of truth for the chef-at-home offer.
//
// The `/shef` page (hero, services, booking form) and the navbar's chef
// megamenu all read from here, so a chef, a service or the way the booking
// works only ever has to be described in one place — the menu can never
// advertise a chef or a service that the page it links to does not have.

import { FaCalendarCheck, FaClipboardList, FaUserTie } from 'react-icons/fa';

import Shef1 from '../assets/Shef1.png';
import Shef2 from '../assets/Shef2.png';
import Shef3 from '../assets/Shef3.png';

import Waiter from '../assets/ChefServices/Waiter.png';
import Instruments from '../assets/ChefServices/Intruments.png';
import Shopping from '../assets/ChefServices/Shoping.png';
import AddOns from '../assets/ChefServices/Ad-ons.png';

// `speciality` is menu-only copy: the hero and the booking form show the
// photograph and the name, the megamenu also needs a line that says why you
// would pick this one over the other two.
export const CHEFS = [
  { id: 1, name: 'Mr. Shef 1', img: Shef1, speciality: 'Biriyani & Mughlai' },
  { id: 2, name: 'Mr. Shef 2', img: Shef2, speciality: 'Grill & Continental' },
  { id: 3, name: 'Mr. Shef 3', img: Shef3, speciality: 'Thai & Pan-Asian' },
];

export const SERVICES = [
  {
    id: 1,
    img: Waiter,
    name: 'Waiter For Serving',
    short: 'Table service for the night',
    description:
      'You can take our waiter with our Expert Chef, for serving food professionally.',
  },
  {
    id: 2,
    img: Instruments,
    name: 'Cooking Staff',
    short: 'Crew and full kit, carried in',
    description:
      'We provide cooking staff & instruments with our Chef for carrying with them at your home.',
  },
  {
    id: 3,
    img: Shopping,
    name: 'Shopping Food Items',
    short: 'Groceries bought at cost',
    description:
      'We will provide cooking items at a very cheap cost. Chef will carry them at your home.',
  },
  {
    id: 4,
    img: AddOns,
    name: 'Add-on Items',
    short: 'Extras for a few dollars more',
    description: 'Add some of our add-ons with your foods, at a very low cost!',
  },
];

// The three things a diner actually does, in the order the booking form asks
// for them — chef, then menu and event, then the evening itself.
export const STEPS = [
  {
    icon: FaUserTie,
    title: 'Pick your chef',
    text: 'Three chefs, each with their own kitchen.',
  },
  {
    icon: FaClipboardList,
    title: 'Set the menu',
    text: 'Any cuisine we cook, sized to your table.',
  },
  {
    icon: FaCalendarCheck,
    title: 'They cook at yours',
    text: 'Chef, crew and instruments arrive on the night.',
  },
];
