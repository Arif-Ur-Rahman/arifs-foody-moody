// The signed-in diner, and the rows every account surface offers them.
//
// There is no auth backend behind this site yet, so "who is logged in" is a
// fixture. It lives here because three places need it — the navbar avatar, the
// navbar's account panel and the profile page — and they had drifted into
// keeping their own copies: the navbar imported the avatar straight from
// `assets/Me.jpg` while the profile page hardcoded the same person's name and
// email again.
//
// `ACCOUNT_LINKS` is the shared list of destinations. Every `to` is a real
// route in `routes.js`; the account surfaces are a way back to pages that
// exist, not an advert for screens that don't.

import {
  FaCoins,
  FaCreditCard,
  FaCrown,
  FaGift,
  FaShoppingBasket,
  FaUserCircle,
} from 'react-icons/fa';

import avatar from '../assets/Me.jpg';

export const ACCOUNT = {
  image: avatar,
  name: 'Arif Ur Rahman',
  email: 'arifurrahman.it.doc@gmail.com',
  phone: '01680728065',
  address: 'Aftabnagar, Dhaka',
  // Matches a tier name in `plans.js`, which supplies the price and tagline.
  plan: 'Standard',
};

export const ACCOUNT_LINKS = [
  {
    to: '/UserProfile',
    icon: FaUserCircle,
    title: 'Visit profile',
    text: 'Photo, contact details and delivery address.',
  },
  {
    to: '/Cart',
    icon: FaShoppingBasket,
    title: 'Your basket',
    text: 'Everything waiting at checkout.',
  },
  {
    to: '/Payment',
    icon: FaCreditCard,
    title: 'Payment methods',
    text: 'Cards and wallets you check out with.',
  },
  {
    to: '/Cashback',
    icon: FaCoins,
    title: 'Euro points & cashback',
    text: '200% back on every order paid in full.',
  },
  {
    to: '/Subscription',
    icon: FaCrown,
    title: 'Membership',
    text: 'Your tier, and what the next one adds.',
  },
  {
    to: '/Gift',
    icon: FaGift,
    title: 'Send a gift order',
    text: 'Birthdays and anniversaries, delivered hot.',
  },
];
