// Single source of truth for the membership tiers.
//
// The `/Subscription` page and the navbar's subscription megamenu both read
// from here, so a price, tagline or perk only ever has to change in one place
// — the menu used to advertise its own invented "Basic / Premium / Others"
// tiers that matched nothing on the page it linked to.

import {
  FaCrown,
  FaHeadset,
  FaLeaf,
  FaStar,
  FaTruck,
  FaUtensils,
} from 'react-icons/fa';

// Every plan is scored against this same list so the cards read as a
// comparison table rather than three unrelated bullet lists — a diner can
// scan one row across and see exactly what the next tier adds. A plan's
// `included` count is how far down the list it reaches.
export const FEATURES = [
  'Order anytime, 24/7',
  'Multiple food orders',
  'Occasion & party orders',
  'Birthday / anniversary gift',
  '7-day order streak bonus',
  'Food of the day picks',
  'Chef-at-home service',
];

export const PLANS = [
  {
    name: 'Basic',
    icon: FaUtensils,
    tagline: 'Become our regular client',
    monthly: 9.9,
    included: 3,
  },
  {
    name: 'Standard',
    icon: FaStar,
    tagline: 'Become our standard client',
    monthly: 29.9,
    included: 5,
    popular: true,
  },
  {
    name: 'Premium',
    icon: FaCrown,
    tagline: "The full chef's table experience",
    monthly: 59.9,
    included: 7,
  },
];

// Pay for ten months, eat for twelve.
export const YEARLY_MONTHS = 10;

export const PERKS = [
  { icon: FaTruck, title: 'Free delivery', text: 'On every subscription order' },
  { icon: FaLeaf, title: 'Chef-curated', text: 'Fresh menus every single week' },
  { icon: FaHeadset, title: 'Priority support', text: 'A real human, day or night' },
  { icon: FaStar, title: 'Cancel anytime', text: 'No lock-in, no hidden fees' },
];

export const priceFor = (plan, yearly) =>
  yearly ? plan.monthly * YEARLY_MONTHS : plan.monthly;

// The headline feature a tier unlocks over the one below it — the single line
// that best explains why you would step up.
export const highlightFor = (plan) => FEATURES[plan.included - 1];
