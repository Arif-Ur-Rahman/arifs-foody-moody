import React, { useContext, useEffect, useState, useRef } from "react";
import { useLocation } from "react-router-dom";
import { GiHamburgerMenu } from "react-icons/gi";
import { MdOutlineRestaurantMenu } from "react-icons/md";
import { FaShoppingCart, FaUser, FaEye } from "react-icons/fa";
import { Link } from "react-router-dom";
import Logo from "../Logo/Logo";
import Megamenu from "../Megamenu/Megamenu";
import SubscriptionMegamenu from "../SubscriptionMegamenu/SubscriptionMegamenu";
import { CartContext } from "../../context/rootContext";
import prof from "../../assets/Me.jpg";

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
  const [showCartModal, setShowCartModal] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const cartModalRef = useRef(null);
  const location = useLocation();

  useEffect(() => {
    if (showCartModal && cartModalRef.current) {
      cartModalRef.current.scrollTop = cartModalRef.current.scrollHeight;
    }
  }, [cart, showCartModal]);

  useEffect(() => {
    if (cart.length > 0 ) {
      if(location.pathname === "/BanglaFood" || location.pathname === "/indian-menu" || location.pathname ==="/JapaneseMenu" || location.pathname ==="/Netherlands-Food" || location.pathname ==="/ThaiFood" || location.pathname ==="/ChaineseFood"){
        setShowCartModal(true);
      }

    } else {
      setShowCartModal(false);
    }
  }, [cart, location.pathname]);

  const calculateTotal = (cart) => {
    return cart
      .reduce((total, item) => total + item.newPrice * item.quantity, 0)
      .toFixed(2);
  };

  const handleQuantityChange = (itemId, newQuantity) => {
    const updatedCart = cart.map((item) =>
      item.id === itemId ? { ...item, quantity: newQuantity } : item
    );
    setCart(updatedCart);
  };

  const [isUserLogin] = useState(true);
  const toggleShowHide = () => {
    setShowLogin(!showLogin);
  };

  const cartCount = cart && Array.isArray(cart) ? cart.length : 0;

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
        <li className={NAV_ITEM}>
          <Link to="/shef" className={NAV_LINK}>Chef-At-Home</Link>
        </li>
      </ul>

      <div className="flex items-center">
        {/* No transform on this wrapper: the cart modal below is `fixed`, and a
            transformed ancestor would re-anchor it to this element. The hover
            scale lives on the icon itself. */}
        <div className="ml-4 cursor-pointer text-[1.5rem] text-white" onClick={() => setShowCartModal(!showCartModal)}>
          <div className="flex items-center">
            <FaShoppingCart color="white" fontSize={"25px"} className="mr-[5px] transition-transform duration-300 ease-out hover:scale-110 hover:text-golden" />
          </div>

          {showCartModal && (
            <div
              onClick={() => setShowCartModal(false)}
            >
              <div
                className="fixed right-5 top-[100px] z-[100] h-[300px] max-h-[80vh] w-[400px] max-w-[calc(100vw-2.5rem)] overflow-y-scroll rounded-[5px] border-[3px] border-[#e7e2e2] bg-[#a3ccf3] p-4 text-sm text-black shadow-[0_2px_4px_rgba(0,0,0,0.1)] [scroll-behavior:smooth] motion-safe:animate-pop-in max-[600px]:left-2.5 max-[600px]:right-2.5 max-[600px]:top-[50px] max-[600px]:h-[200px] max-[600px]:w-[calc(100%-20px)] max-[600px]:max-h-[70vh] max-[600px]:p-2 max-[600px]:text-xs"
                ref={cartModalRef}
                onClick={(e) => e.stopPropagation()}
              >
                <div>
                  {cart && Array.isArray(cart) && cart.length > 0 ? (
                    cart.map((item, index) => (
                      <div
                        key={item.id}
                        className="flex items-center gap-2 motion-safe:animate-fade-up"
                        style={{ animationDelay: `${index * 60}ms` }}
                      >
                        <div className="h-20 w-16 shrink-0 sm:w-20">
                          <img src={item.image} alt={item.title} className="mt-5 h-[60px] w-[60px] rounded-[5px] object-cover transition-transform duration-300 ease-out hover:scale-110" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <span className="break-words">{item.title}</span>
                        </div>
                        <div className="flex shrink-0 items-center">
                          <span
                            className="mx-0.5 cursor-pointer rounded-[3px] border border-[#5f5e5e] p-0.5 text-[10px] transition-colors duration-200 hover:bg-white"
                            onClick={() =>
                              handleQuantityChange(item.id, item.quantity - 1)
                            }
                            disabled={item.quantity <= 1}
                          >
                            -
                          </span>
                          <span>{item.quantity}</span>
                          <span
                            className="mx-0.5 cursor-pointer rounded-[3px] border border-[#5f5e5e] p-0.5 text-[10px] transition-colors duration-200 hover:bg-white"
                            onClick={() =>
                              handleQuantityChange(item.id, item.quantity + 1)
                            }
                          >
                            +
                          </span>
                        </div>
                        <div>
                          <span>{item.newPrice * item.quantity}</span>
                        </div>
                        <div className="p-[5px] text-[1rem] text-[red]">
                          <Link to="/cart" className="inline-block transition-transform duration-300 ease-out hover:scale-125">
                            <FaEye />
                          </Link>
                        </div>
                      </div>
                    ))
                  ) : (
                    <span>Cart is Empty!</span>
                  )}
                </div>
                <div className="mt-5 flex justify-between font-bold">
                  <span>Total:</span>
                  <span>{calculateTotal(cart)}</span>
                </div>
                <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                  <div
                    className="cursor-pointer rounded-[5px] bg-[rgb(255,72,0)] px-[15px] py-[5px] text-white underline transition-transform duration-300 ease-out hover:-translate-y-0.5"
                    onClick={() => setShowCartModal(false)}
                  >
                    <span className="text-sm">Close</span>
                  </div>
                  <div className="cursor-pointer rounded-[5px] bg-[#39a105] px-[18px] py-[5px] text-white underline transition-transform duration-300 ease-out hover:-translate-y-0.5">
                    <Link to="/cart">Proceed to Checkout</Link>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
        {/* Keyed on the count so React remounts the node and replays the pop
            every time an item lands in the cart. */}
        <div
          key={cartCount}
          className="relative left-[-12px] top-[-9px] ml-4 cursor-pointer rounded-full bg-[#3c3737] px-1.5 py-0 text-center text-[1.5rem] text-white hover:text-graymuted !ml-0 !text-[15px] !text-[#11ff42] motion-safe:animate-pop"
          onClick={() => setShowCartModal(!showCartModal)}
        >
          {cartCount}
        </div>
        {isUserLogin === true ? (
          <div className="relative">
            <div className="h-10 w-[37px] cursor-pointer rounded-full text-black" onClick={toggleShowHide}>
              <img src={prof} alt="sakib-images" className="w-full rounded-full border-2 border-[rgb(230,60,34)] p-0.5 transition-transform duration-300 ease-out hover:scale-110" />
            </div>
            {showLogin && (
              <div className="absolute right-[-3%] top-[30px] z-[1] mt-[5px] flex origin-top-right flex-col rounded-[5px] bg-white px-12 py-2 motion-safe:animate-pop-in">
                <Link to="/UserProfile" className="mx-auto my-[5px] text-black transition-colors duration-200 hover:text-[#1d9b34]">Profile</Link>
                {/* <Link to="/settings">Settings</Link>
                <Link to="/privacy">Privacy</Link>
                <Link to="/log-out">LogOut</Link> */}
              </div>
            )}
          </div>
        ) : (
          <div className="relative">
            <div className="ml-4 cursor-pointer text-[1.5rem] text-white transition-transform duration-300 ease-out hover:scale-110 hover:text-graymuted" onClick={toggleShowHide}>
              <FaUser />
            </div>
            {showLogin && (
              <div className="absolute right-[-3%] top-[30px] z-[1] mt-[5px] flex origin-top-right flex-col rounded-[5px] bg-white px-12 py-2 motion-safe:animate-pop-in">
                <Link to="/login" className="mx-auto my-[5px] text-black transition-colors duration-200 hover:text-[#1d9b34]">LogIn</Link>
                <Link to="/signup" className="mx-auto my-[5px] text-black transition-colors duration-200 hover:text-[#1d9b34]">SignUp</Link>
              </div>
            )}
          </div>
        )}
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
              </li>
            </ul>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
