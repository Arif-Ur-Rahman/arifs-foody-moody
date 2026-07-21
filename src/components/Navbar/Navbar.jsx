import React, { useContext, useEffect, useState, useRef } from "react";
import { useLocation } from "react-router-dom";
import { GiHamburgerMenu } from "react-icons/gi";
import { MdOutlineRestaurantMenu } from "react-icons/md";
import { FaShoppingCart, FaUser, FaEye } from "react-icons/fa";
import images from "../../constants/images";
import { Link } from "react-router-dom";
import Megamenu from "../Megamenu/Megamenu";
import SubscriptionMegamenu from "../SubscriptionMegamenu/SubscriptionMegamenu";
import { CartContext } from "../../context/rootContext";
import prof from "../../assets/Me.jpg";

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

  return (
    <nav className="flex w-full items-center justify-between bg-richblack px-8 py-4 max-[650px]:p-4">
      <div className="flex items-center justify-start">
        <img src={images.foodymoody} alt="app__logo" className="w-[250px] max-[2000px]:w-[210px] max-[650px]:w-[110px]" />
      </div>

      <ul className="flex flex-1 list-none items-center justify-center max-[1150px]:hidden">
        <li className="relative mx-4 cursor-pointer text-base font-[1000] p__opensans hover:text-graymuted">
          <a href="/">Home</a>
        </li>
        <li className="relative mx-4 cursor-pointer text-base font-[1000] p__opensans hover:text-graymuted">
          <Link to="/About">About Us</Link>
        </li>
        <li
          className="relative mx-4 cursor-pointer text-base font-[1000] p__opensans hover:text-graymuted"
          onMouseEnter={() => setToggleMenu(true)}
          onMouseLeave={() => setToggleMenu(false)}
        >
          <Link to="/menu">Menu</Link>
          {toggleMenu && <Megamenu />}
        </li>
        <li className="relative mx-4 cursor-pointer text-base font-[1000] p__opensans hover:text-graymuted">
          <Link to="/Feature">Featured-Bonus</Link>
        </li>
        <li
          className="relative mx-4 cursor-pointer text-base font-[1000] p__opensans hover:text-graymuted"
          onMouseEnter={() => setShowSubscriptionMegamenu(true)}
          onMouseLeave={() => setShowSubscriptionMegamenu(false)}
        >
          <Link to="/Subscription">Subscription</Link>
          {showSubscriptionMegamenu && <SubscriptionMegamenu />}
        </li>
        <li className="relative mx-4 cursor-pointer text-base font-[1000] p__opensans hover:text-graymuted">
          <Link to="/shef">Chef-At-Home</Link>
        </li>
      </ul>

      <div className="flex items-center">
        <div className="ml-4 cursor-pointer text-[1.5rem] text-white hover:text-graymuted" onClick={() => setShowCartModal(!showCartModal)}>
          <div className="flex items-center">
            <FaShoppingCart color="white" fontSize={"25px"} className="mr-[5px]" />
          </div>

          {showCartModal && (
            <div
              onClick={() => setShowCartModal(false)}
            >
              <div
                className="fixed right-5 top-[100px] z-[100] h-[300px] max-h-[80vh] w-[400px] overflow-y-scroll rounded-[5px] border-[3px] border-[#e7e2e2] bg-[#a3ccf3] p-4 text-sm text-black shadow-[0_2px_4px_rgba(0,0,0,0.1)] [scroll-behavior:smooth] max-[600px]:left-2.5 max-[600px]:right-2.5 max-[600px]:top-[50px] max-[600px]:h-[200px] max-[600px]:w-[calc(100%-20px)] max-[600px]:max-h-[70vh] max-[600px]:p-2 max-[600px]:text-xs"
                ref={cartModalRef}
                onClick={(e) => e.stopPropagation()}
              >
                <div>
                  {cart && Array.isArray(cart) && cart.length > 0 ? (
                    cart.map((item) => (
                      <div key={item.id} className="flex items-center">
                        <div className="mr-[30px] h-20 w-20">
                          <img src={item.image} alt={item.title} className="mt-5 h-[60px] w-[60px] rounded-[5px] object-cover" />
                        </div>
                        <div className="mr-5 flex-1">
                          <span>{item.title}</span>
                        </div>
                        <div className="mr-5 flex items-center">
                          <span
                            className="mx-0.5 cursor-pointer rounded-[3px] border border-[#5f5e5e] p-0.5 text-[10px]"
                            onClick={() =>
                              handleQuantityChange(item.id, item.quantity - 1)
                            }
                            disabled={item.quantity <= 1}
                          >
                            -
                          </span>
                          <span>{item.quantity}</span>
                          <span
                            className="mx-0.5 cursor-pointer rounded-[3px] border border-[#5f5e5e] p-0.5 text-[10px]"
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
                          <Link to="/cart">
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
                <div className="flex">
                  <div
                    className="cursor-pointer rounded-[5px] bg-[rgb(255,72,0)] px-[15px] py-[5px] text-white underline"
                    onClick={() => setShowCartModal(false)}
                  >
                    <span className="text-sm">Close</span>
                  </div>
                  <div className="ml-[120px] cursor-pointer rounded-[5px] bg-[#39a105] px-[18px] py-[5px] text-white underline">
                    <Link to="/cart">Proceed to Checkout</Link>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
        <div
          className="relative left-[-12px] top-[-9px] ml-4 cursor-pointer rounded-full bg-[#3c3737] px-1.5 py-0 text-center text-[1.5rem] text-white hover:text-graymuted !ml-0 !text-[15px] !text-[#11ff42]"
          onClick={() => setShowCartModal(!showCartModal)}
        >
          {cart && Array.isArray(cart) && cart.length > 0 ? cart.length : 0}
        </div>
        {isUserLogin === true ? (
          <div className="relative">
            <div className="h-10 w-[37px] cursor-pointer rounded-full text-black" onClick={toggleShowHide}>
              <img src={prof} alt="sakib-images" className="w-full rounded-full border-2 border-[rgb(230,60,34)] p-0.5" />
            </div>
            {showLogin && (
              <div className="absolute right-[-3%] top-[30px] z-[1] mt-[5px] flex flex-col rounded-[5px] bg-white px-12 py-2">
                <Link to="/UserProfile" className="mx-auto my-[5px] text-black hover:text-[#1d9b34]">Profile</Link>
                {/* <Link to="/settings">Settings</Link>
                <Link to="/privacy">Privacy</Link>
                <Link to="/log-out">LogOut</Link> */}
              </div>
            )}
          </div>
        ) : (
          <div className="relative">
            <div className="ml-4 cursor-pointer text-[1.5rem] text-white hover:text-graymuted" onClick={toggleShowHide}>
              <FaUser />
            </div>
            {showLogin && (
              <div className="absolute right-[-3%] top-[30px] z-[1] mt-[5px] flex flex-col rounded-[5px] bg-white px-12 py-2">
                <Link to="/login" className="mx-auto my-[5px] text-black hover:text-[#1d9b34]">LogIn</Link>
                <Link to="/signup" className="mx-auto my-[5px] text-black hover:text-[#1d9b34]">SignUp</Link>
              </div>
            )}
          </div>
        )}
      </div>

      <div className="hidden max-[1150px]:flex">
        <GiHamburgerMenu
          color="#fff"
          fontSize={27}
          onClick={() => setToggleMenu(true)}
        />
        {toggleMenu && (
          <div className="flex__center animate-slide-bottom fixed inset-0 z-[5] h-screen w-full flex-col bg-richblack transition-all duration-500 ease-in-out">
            <MdOutlineRestaurantMenu
              fontSize={27}
              className="absolute right-5 top-5 cursor-pointer text-golden"
              onClick={() => setToggleMenu(false)}
            />
            <ul className="list-none">
              <li className="m-8 cursor-pointer text-center font-cormorant text-golden p__opensans hover:text-white">
                <a href="/">Home</a>
              </li>
              <li className="m-8 cursor-pointer text-center font-cormorant text-golden p__opensans hover:text-white">
                <Link to="/About">About Us</Link>
              </li>
              <li className="m-8 cursor-pointer text-center font-cormorant text-golden p__opensans hover:text-white">
                <Link to="/menu">Menu</Link>
              </li>
              <li className="m-8 cursor-pointer text-center font-cormorant text-golden p__opensans hover:text-white">
                <Link to="/Feature">Featured-Bonus</Link>
              </li>
              <li className="m-8 cursor-pointer text-center font-cormorant text-golden p__opensans hover:text-white">
                <Link to="/Subscription">Subscription</Link>
              </li>
              <li className="m-8 cursor-pointer text-center font-cormorant text-golden p__opensans hover:text-white">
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
