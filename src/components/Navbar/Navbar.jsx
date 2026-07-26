import React, { useContext, useEffect, useState, useRef } from "react";
import { GiHamburgerMenu } from "react-icons/gi";
import { MdOutlineRestaurantMenu, MdClose } from "react-icons/md";
import { FaShoppingCart, FaUser, FaEye, FaTrash } from "react-icons/fa";
import { Link } from "react-router-dom";
import Logo from "../Logo/Logo";
import Megamenu from "../Megamenu/Megamenu";
import SubscriptionMegamenu from "../SubscriptionMegamenu/SubscriptionMegamenu";
import ChefMegamenu from "../ChefMegamenu/ChefMegamenu";
import { CartContext } from "../../context/rootContext";
import { SERVICES } from "../../constants/chef";
import { ACCOUNT } from "../../constants/account";
import AccountPanel from "./AccountPanel";

const MOBILE_CUISINE_LINKS = [
  { to: "/BanglaFood", label: "BD Food Menu" },
  { to: "/indian-menu", label: "Indian Menu" },
  { to: "/Netherlands-Food", label: "Netherland Food Items" },
  { to: "/JapaneseMenu", label: "Japanese Food Menu" },
  { to: "/ThaiFood", label: "Thai Food" },
  { to: "/ChaineseFood", label: "Chinese Items" },
];

const NAV_ITEM = "relative mx-4 cursor-pointer text-base font-[1000] p__opensans";
// `nav__link` draws the gold rule that wipes in on hover (see tailwind.config).
// It needs `inline-block` so the rule spans the text rather than the line box.
const NAV_LINK = "nav__link inline-block transition-colors duration-300 hover:text-golden";
const MOBILE_ITEM = "my-5 cursor-pointer text-center font-cormorant text-golden p__opensans transition-colors duration-300 hover:text-white motion-safe:animate-fade-up";

// Mobile links cascade in behind the panel as it drops.
const mobileDelay = (index) => ({ animationDelay: `${index * 70}ms` });

const Navbar = () => {
  const { cart, setCart } = useContext(CartContext);
  const [toggleMenu, setToggleMenu] = useState(false);
  const [showSubscriptionMegamenu, setShowSubscriptionMegamenu] = useState(false);
  const [showChefMegamenu, setShowChefMegamenu] = useState(false);
  const [showCartModal, setShowCartModal] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const cartModalRef = useRef(null);
  const cartPanelRef = useRef(null);
  const cartButtonRef = useRef(null);
  const userButtonRef = useRef(null);
  const accountPanelRef = useRef(null);

  const cartQuantity = cart.reduce((total, item) => total + (item.quantity || 0), 0);
  const previousQuantityRef = useRef(cartQuantity);

  useEffect(() => {
    if (showCartModal && cartModalRef.current) {
      cartModalRef.current.scrollTop = cartModalRef.current.scrollHeight;
    }
  }, [cart, showCartModal]);

  // The panel opens when something new actually lands in the cart, whatever
  // page you are on. It used to open whenever the cart was non-empty and the
  // path matched a hardcoded list of six cuisine routes, which meant it also
  // sprang open every time you navigated back to one of those pages with items
  // already in the cart — and stayed shut on any menu route not in the list.
  useEffect(() => {
    const previousQuantity = previousQuantityRef.current;
    previousQuantityRef.current = cartQuantity;

    if (cartQuantity > previousQuantity) {
      setShowCartModal(true);
    } else if (cartQuantity === 0) {
      setShowCartModal(false);
    }
  }, [cartQuantity]);

  // Escape and outside clicks dismiss the panel, matching the account menu
  // below. The old markup wrapped the panel in a click-to-close div, but that
  // wrapper had no size of its own, so there was nothing outside to click.
  useEffect(() => {
    if (!showCartModal) return undefined;
    const onPointerDown = (e) => {
      // The trigger is excluded so it stays a toggle: without this, mousedown
      // closes the panel and the click that follows immediately reopens it.
      if (cartButtonRef.current && cartButtonRef.current.contains(e.target)) return;
      if (cartPanelRef.current && !cartPanelRef.current.contains(e.target)) {
        setShowCartModal(false);
      }
    };
    const onKeyDown = (e) => {
      if (e.key === "Escape") setShowCartModal(false);
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [showCartModal]);

  const calculateTotal = (cart) => {
    return cart
      .reduce((total, item) => total + item.newPrice * item.quantity, 0)
      .toFixed(2);
  };

  const handleQuantityChange = (itemId, newQuantity) => {
    // Floor of 1. The old minus control was a `<span disabled>`, which browsers
    // ignore, so it happily walked quantities down to zero and negative.
    const quantity = Math.max(1, newQuantity);
    const updatedCart = cart.map((item) =>
      item.id === itemId ? { ...item, quantity } : item
    );
    setCart(updatedCart);
  };

  const handleRemoveItem = (itemId) => {
    setCart(cart.filter((item) => item.id !== itemId));
  };

  const [isUserLogin] = useState(true);
  // Only one of the two panels at a time — both dim the page, and stacking
  // their backdrops doubles the scrim over the site.
  const toggleShowHide = () => {
    setShowCartModal(false);
    setShowLogin(!showLogin);
  };

  // Close the account panel on outside click / Escape — without this it stays
  // open until the trigger is clicked again, even after navigating away from
  // it. Measured against the panel rather than a wrapper, so a click on the
  // panel's own backdrop counts as outside; the trigger is excluded so it
  // stays a toggle (see the cart listener above for the same pair).
  useEffect(() => {
    if (!showLogin) return;
    const onPointerDown = (e) => {
      if (userButtonRef.current && userButtonRef.current.contains(e.target)) return;
      if (accountPanelRef.current && !accountPanelRef.current.contains(e.target)) {
        setShowLogin(false);
      }
    };
    const onKeyDown = (e) => {
      if (e.key === "Escape") setShowLogin(false);
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [showLogin]);

  return (
    // Two deliberate choices on this element:
    //
    // `animate-fade-in` (opacity), never a transform-based entrance. This nav
    // contains two `position: fixed` children — the cart panel and the
    // full-screen mobile menu — and a transformed ancestor becomes their
    // containing block, which would re-anchor the panel to the bar and shrink
    // the "full-screen" overlay to the bar's own box. Opacity is safe;
    // transform is not.
    //
    // `relative z-40` ranks the bar above page content and below the
    // preloader's z-50, so the megamenu's `z-[3]` clears the hero.
    <nav className="relative z-40 flex w-full items-center justify-between bg-richblack px-8 py-4 motion-safe:animate-fade-in max-[650px]:p-4">
      <div className="flex items-center justify-start">
        <Link to="/" aria-label="Foody-Moody home" className="inline-block transition-transform duration-300 ease-out hover:scale-[1.03]">
          <Logo className="w-[230px] max-[2000px]:w-[200px] max-[650px]:w-[150px]" />
        </Link>
      </div>

      <ul className="flex flex-1 list-none items-center justify-center max-[1150px]:hidden">
        <li className={NAV_ITEM}>
          <a href="/" className={NAV_LINK}>Home</a>
        </li>
        <li className={NAV_ITEM}>
          <Link to="/About" className={NAV_LINK}>About Us</Link>
        </li>
        <li
          className={NAV_ITEM}
          onMouseEnter={() => setToggleMenu(true)}
          onMouseLeave={() => setToggleMenu(false)}
        >
          <Link to="/menu" className={NAV_LINK}>Menu</Link>
          {toggleMenu && <Megamenu />}
        </li>
        <li className={NAV_ITEM}>
          <Link to="/Feature" className={NAV_LINK}>Featured-Bonus</Link>
        </li>
        <li
          className={NAV_ITEM}
          onMouseEnter={() => setShowSubscriptionMegamenu(true)}
          onMouseLeave={() => setShowSubscriptionMegamenu(false)}
        >
          <Link to="/Subscription" className={NAV_LINK}>Subscription</Link>
          {showSubscriptionMegamenu && <SubscriptionMegamenu />}
        </li>
        <li
          className={NAV_ITEM}
          onMouseEnter={() => setShowChefMegamenu(true)}
          onMouseLeave={() => setShowChefMegamenu(false)}
        >
          <Link to="/shef" className={NAV_LINK}>Chef-At-Home</Link>
          {showChefMegamenu && <ChefMegamenu />}
        </li>
      </ul>

      <div className="flex items-center">
        {/* No transform on this wrapper: the cart panel is `fixed`, and a
            transformed ancestor would re-anchor it to this element. The hover
            scale lives on the icon itself. */}
        <div className="relative ml-4 flex items-center">
          <button
            type="button"
            ref={cartButtonRef}
            onClick={() => {
              setShowLogin(false);
              setShowCartModal(!showCartModal);
            }}
            aria-haspopup="dialog"
            aria-expanded={showCartModal}
            aria-label={`Cart, ${cartQuantity} ${cartQuantity === 1 ? "item" : "items"}`}
            className="flex items-center text-[1.5rem] text-white transition-colors duration-300 hover:text-golden focus:outline-none focus-visible:text-golden"
          >
            <FaShoppingCart fontSize={"25px"} className="transition-transform duration-300 ease-out hover:scale-110" />
          </button>

          {/* Keyed on the quantity so React remounts the node and replays the
              pop every time an item lands in the cart — including a repeat of
              something already in there, which a count of lines would miss. */}
          <span
            key={cartQuantity}
            className="pointer-events-none absolute -right-2 -top-2 min-w-[18px] rounded-full bg-golden px-1 text-center font-opensans text-[12px] font-bold leading-[18px] text-richblack motion-safe:animate-pop"
          >
            {cartQuantity}
          </span>
        </div>

        {showCartModal && (
          <>
            {/* Dims the page behind the panel and gives outside clicks something
                to land on. */}
            <div
              className="fixed inset-0 z-[90] bg-black/50 backdrop-blur-[2px] motion-safe:animate-fade-in"
              role="presentation"
            />

            <div
              ref={cartPanelRef}
              role="dialog"
              aria-modal="true"
              aria-label="Your cart"
              className="fixed right-5 top-[100px] z-[100] flex max-h-[70vh] w-[400px] max-w-[calc(100vw-2.5rem)] flex-col overflow-hidden rounded-[10px] border border-golden/25 bg-[#141414] text-white shadow-[0_25px_70px_-15px_rgba(0,0,0,0.9)] motion-safe:animate-pop-in max-[600px]:left-2.5 max-[600px]:right-2.5 max-[600px]:top-[70px] max-[600px]:w-auto max-[600px]:max-w-none"
            >
              {/* Notch tying the panel back to the cart icon. */}
              <span className="absolute right-6 top-[-5px] h-2.5 w-2.5 rotate-45 border-l border-t border-golden/25 bg-[#141414] max-[600px]:hidden" />

              <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
                <h2 className="font-cormorant text-xl font-bold capitalize tracking-[0.04em] text-golden">
                  Your Cart
                </h2>
                <button
                  type="button"
                  onClick={() => setShowCartModal(false)}
                  aria-label="Close cart"
                  className="flex h-7 w-7 items-center justify-center rounded-full text-graymuted transition-all duration-300 hover:rotate-90 hover:text-golden"
                >
                  <MdClose fontSize={18} />
                </button>
              </div>

              <div
                ref={cartModalRef}
                className="flex-1 overflow-y-auto px-4 py-2 [scroll-behavior:smooth]"
              >
                {cart && Array.isArray(cart) && cart.length > 0 ? (
                  cart.map((item, index) => (
                    <div
                      key={item.id}
                      className="flex items-center gap-3 border-b border-white/[0.06] py-3 last:border-b-0 motion-safe:animate-fade-up"
                      style={{ animationDelay: `${index * 60}ms` }}
                    >
                      <img
                        src={item.image}
                        alt={item.title}
                        className="h-[52px] w-[52px] shrink-0 rounded-[5px] object-cover"
                      />

                      <div className="min-w-0 flex-1">
                        <p className="truncate font-cormorant text-base font-bold capitalize tracking-[0.04em] text-golden">
                          {item.title}
                        </p>
                        <p className="font-opensans text-[12px] text-graymuted">
                          ${Number(item.newPrice || 0).toFixed(2)} each
                        </p>

                        <div className="mt-1.5 flex items-center">
                          <button
                            type="button"
                            aria-label={`Decrease quantity of ${item.title}`}
                            onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                            disabled={item.quantity <= 1}
                            className="flex h-5 w-5 items-center justify-center rounded-[3px] border border-white/20 text-[12px] leading-none text-white transition-colors duration-200 hover:border-golden hover:text-golden disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-white/20 disabled:hover:text-white"
                          >
                            &minus;
                          </button>
                          <span className="mx-2 min-w-[16px] text-center font-opensans text-sm">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            aria-label={`Increase quantity of ${item.title}`}
                            onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                            className="flex h-5 w-5 items-center justify-center rounded-[3px] border border-white/20 text-[12px] leading-none text-white transition-colors duration-200 hover:border-golden hover:text-golden"
                          >
                            +
                          </button>
                        </div>
                      </div>

                      <div className="flex shrink-0 flex-col items-end gap-2">
                        <span className="font-opensans text-sm font-bold text-golden">
                          ${(Number(item.newPrice || 0) * item.quantity).toFixed(2)}
                        </span>
                        <div className="flex items-center gap-2">
                          <Link
                            to="/cart"
                            aria-label={`View ${item.title} in the full cart`}
                            onClick={() => setShowCartModal(false)}
                            className="text-graymuted transition-all duration-200 hover:scale-110 hover:text-golden"
                          >
                            <FaEye fontSize={14} />
                          </Link>
                          <button
                            type="button"
                            aria-label={`Remove ${item.title} from cart`}
                            onClick={() => handleRemoveItem(item.id)}
                            className="text-graymuted transition-all duration-200 hover:scale-110 hover:text-[#e04b34]"
                          >
                            <FaTrash fontSize={13} />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="py-10 text-center font-opensans text-sm text-graymuted">
                    Cart is empty.
                  </p>
                )}
              </div>

              <div className="border-t border-white/10 px-4 py-3">
                <div className="flex items-center justify-between">
                  <span className="font-cormorant text-lg font-bold capitalize tracking-[0.04em] text-white">
                    Total
                  </span>
                  <span className="font-opensans text-lg font-bold text-golden">
                    ${calculateTotal(cart)}
                  </span>
                </div>
                <div className="mt-3 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setShowCartModal(false)}
                    className="flex-1 rounded-[5px] border border-white/20 px-4 py-2 font-opensans text-sm font-bold uppercase text-graymuted transition-colors duration-300 hover:border-white/40 hover:text-white"
                  >
                    Keep Browsing
                  </button>
                  <Link
                    to="/cart"
                    onClick={() => setShowCartModal(false)}
                    className="flex-1 rounded-[5px] bg-golden px-4 py-2 text-center font-opensans text-sm font-bold uppercase text-richblack no-underline transition-all duration-300 ease-out hover:-translate-y-[2px] hover:bg-[#e9d99b]"
                  >
                    Checkout
                  </Link>
                </div>
              </div>
            </div>
          </>
        )}
        {/* Account control. The avatar box must stay square — a non-square box
            with a `w-full` image renders the "circle" as a squashed oval. */}
        <div className="relative ml-4">
          <button
            type="button"
            ref={userButtonRef}
            onClick={toggleShowHide}
            aria-haspopup="dialog"
            aria-expanded={showLogin}
            aria-label={isUserLogin ? "Account menu" : "Log in or sign up"}
            className={`group flex h-10 w-10 items-center justify-center rounded-full ring-2 ring-offset-2 ring-offset-richblack transition-all duration-300 ease-out hover:scale-105 focus:outline-none focus-visible:ring-golden ${
              showLogin ? "ring-golden" : "ring-golden/50 hover:ring-golden"
            } ${isUserLogin ? "" : "bg-white/10 text-white hover:bg-white/20"}`}
          >
            {isUserLogin ? (
              <img
                src={ACCOUNT.image}
                alt="Your profile"
                className="h-full w-full rounded-full object-cover"
              />
            ) : (
              <FaUser fontSize={18} />
            )}
          </button>

          {showLogin && (
            <AccountPanel
              ref={accountPanelRef}
              triggerRef={userButtonRef}
              isLoggedIn={isUserLogin}
              itemCount={cartQuantity}
              onClose={() => setShowLogin(false)}
            />
          )}
        </div>
      </div>

      <div className="hidden max-[1150px]:flex">
        <GiHamburgerMenu
          color="#fff"
          fontSize={27}
          className="cursor-pointer transition-transform duration-300 ease-out hover:scale-110"
          onClick={() => setToggleMenu(true)}
        />
        {toggleMenu && (
          <div className="animate-slide-bottom fixed inset-0 z-[5] flex h-screen w-full flex-col overflow-y-auto bg-richblack px-6 py-16 transition-all duration-500 ease-in-out">
            <MdOutlineRestaurantMenu
              fontSize={27}
              className="absolute right-5 top-5 cursor-pointer text-golden transition-transform duration-300 ease-out hover:rotate-90"
              onClick={() => setToggleMenu(false)}
            />
            <ul className="m-auto w-full list-none" onClick={() => setToggleMenu(false)}>
              <li className={MOBILE_ITEM} style={mobileDelay(0)}>
                <a href="/">Home</a>
              </li>
              <li className={MOBILE_ITEM} style={mobileDelay(1)}>
                <Link to="/About">About Us</Link>
              </li>
              <li className={MOBILE_ITEM} style={mobileDelay(2)}>
                <Link to="/menu">Menu</Link>
                {/* The cuisine megamenu is hover-only, so surface its links here. */}
                <ul className="mt-2 list-none">
                  {MOBILE_CUISINE_LINKS.map((cuisine) => (
                    <li key={cuisine.to} className="my-2 text-center text-sm text-graymuted transition-colors duration-200 hover:text-white">
                      <Link to={cuisine.to}>{cuisine.label}</Link>
                    </li>
                  ))}
                </ul>
              </li>
              <li className={MOBILE_ITEM} style={mobileDelay(3)}>
                <Link to="/Feature">Featured-Bonus</Link>
              </li>
              <li className={MOBILE_ITEM} style={mobileDelay(4)}>
                <Link to="/Subscription">Subscription</Link>
              </li>
              <li className={MOBILE_ITEM} style={mobileDelay(5)}>
                <Link to="/shef">Chef-At-Home</Link>
                {/* The chef megamenu is hover-only, so surface what it offers
                    here too. */}
                <ul className="mt-2 list-none">
                  {SERVICES.map((service) => (
                    <li key={service.id} className="my-2 text-center text-sm text-graymuted transition-colors duration-200 hover:text-white">
                      <Link to="/shef">{service.name}</Link>
                    </li>
                  ))}
                </ul>
              </li>
            </ul>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
