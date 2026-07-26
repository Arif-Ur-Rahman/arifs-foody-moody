import React, { useContext } from "react";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../container/Footer/Footer";
import { FaTrash, FaChevronLeft, FaChevronRight } from "react-icons/fa"; // Import arrow icons
import { CartContext } from "../../context/rootContext";
import { Link } from "react-router-dom";
import { SubHeading, Reveal } from "../../components";

// Column heads and the stepper repeat across the table and the mobile cards,
// so their styling lives here rather than being pasted at every call site.
const TH =
  "bg-[#141414] p-3 text-left font-cormorant text-lg font-bold capitalize tracking-[0.04em] text-golden";
const TD = "border-t border-white/10 p-3 text-left";
const STEPPER =
  "flex h-7 w-7 items-center justify-center rounded-[3px] border border-white/20 text-white transition-colors duration-200 hover:border-golden hover:text-golden";
const QTY_INPUT =
  "mx-2 w-[54px] rounded-[3px] border border-white/15 bg-[#1a1a1a] p-[6px] text-center font-opensans text-white transition-colors duration-200 focus:border-golden focus:outline-none focus:ring-1 focus:ring-golden/60";
const TRASH =
  "shrink-0 cursor-pointer text-[#e04b34] transition-all duration-200 hover:scale-110 hover:text-[#ff6a52]";

const money = (value) => (typeof value === "number" && !isNaN(value) ? value.toFixed(2) : null);

const lineTotal = (item) =>
  money(item.newPrice * item.quantity) ?? money(item.newPrice) ?? "N/A";

// One stepper, rendered in both the table row and the mobile card. It lives at
// module scope on purpose: declared inside `Cart` it would be a fresh component
// type on every render, so React would remount the number input and drop focus
// after each keystroke.
const QuantityStepper = ({ item, onChange }) => (
  <div className="flex items-center">
    <button
      type="button"
      aria-label={`Decrease quantity of ${item.title}`}
      className={STEPPER}
      onClick={() => onChange(item.id, item.quantity - 1)}
    >
      <FaChevronLeft size={11} />
    </button>
    <input
      type="number"
      aria-label={`Quantity of ${item.title}`}
      value={item.quantity || 1}
      min={1}
      onChange={(e) => onChange(item.id, parseInt(e.target.value, 10))}
      className={QTY_INPUT}
    />
    <button
      type="button"
      aria-label={`Increase quantity of ${item.title}`}
      className={STEPPER}
      onClick={() => onChange(item.id, item.quantity + 1)}
    >
      <FaChevronRight size={11} />
    </button>
  </div>
);

function Cart() {
  const { cart, setCart } = useContext(CartContext);

  const handleDeleteItem = (id) => {
    const updatedCartItems = cart.filter((item) => item.id !== id);
    setCart(updatedCartItems);
  };

  const handleQuantityChange = (id, newQuantity) => {
    // Clearing the number input hands us NaN; fall back to 1 rather than
    // writing NaN into the cart and blanking out every total on the page.
    const quantity = Number.isNaN(newQuantity) ? 1 : Math.max(1, newQuantity);
    const updatedCartItems = cart.map((item) => {
      if (item.id === id) {
        return { ...item, quantity };
      }
      return item;
    });
    setCart(updatedCartItems);
  };

  const calculateTotalPrice = () => {
    let totalPrice = 0;
    cart.forEach((item) => {
      if (
        typeof item.newPrice === "number" &&
        typeof item.quantity === "number" &&
        !isNaN(item.newPrice) &&
        !isNaN(item.quantity)
      ) {
        totalPrice += item.newPrice * item.quantity;
      }
    });
    return totalPrice.toFixed(2);
  };

  const itemCount = cart.reduce((count, item) => count + (item.quantity || 1), 0);

  return (
    <>
      <Navbar />
      <div className="app__bg section__padding min-h-[70vh] w-full">
        <div className="mx-auto max-w-[1200px]">
          <Reveal variant="blur" className="mb-8">
            <SubHeading title="your table is nearly set" />
            <h1 className="headtext__cormorant">Shopping Cart</h1>
            {cart.length > 0 && (
              <p className="p__opensans mt-2 text-graymuted">
                {itemCount} {itemCount === 1 ? "item" : "items"} waiting to be cooked.
              </p>
            )}
          </Reveal>

          {cart.length === 0 ? (
            <Reveal
              variant="up"
              className="rounded-[10px] border border-golden/25 bg-richblack/95 px-6 py-16 text-center shadow-[0_20px_60px_-25px_rgba(0,0,0,0.9)]"
            >
              <p className="font-cormorant text-2xl capitalize tracking-[0.04em] text-golden sm:text-3xl">
                Your cart is empty
              </p>
              <p className="p__opensans mx-auto mt-3 max-w-[420px] text-graymuted">
                Nothing here yet — pick something from the menu and we&apos;ll start
                the pans.
              </p>
              <Link to="/menu" className="btn__foody mt-8 inline-block no-underline">
                Browse The Menu
              </Link>
            </Reveal>
          ) : (
            <>
              {/* Below `md` the table is replaced by the stacked card list further down. */}
              <Reveal
                variant="up"
                className="hidden overflow-hidden rounded-[10px] border border-golden/20 bg-richblack/95 shadow-[0_20px_60px_-25px_rgba(0,0,0,0.9)] md:block"
              >
                <table className="w-full">
                  <thead>
                    <tr>
                      <th className={TH}>Food Number</th>
                      <th className={TH}>Food Image</th>
                      <th className={TH}>Food Name</th>
                      <th className={TH}>Food Price</th>
                      <th className={TH}>Food Quantity</th>
                      <th className={TH}>Total Price</th>
                      <th className={TH}>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {cart.map((item, index) => (
                      <tr
                        key={item.id}
                        className="p__opensans normal-case text-white transition-colors duration-200 hover:bg-white/[0.04]"
                      >
                        <td className={`${TD} text-golden`}>{index + 1}</td>
                        <td className={TD}>
                          <img
                            src={item.image}
                            alt={item.title}
                            className="h-auto max-w-[100px] rounded-[5px] transition-transform duration-300 ease-out hover:scale-105"
                          />
                        </td>
                        <td className={`${TD} font-cormorant text-lg tracking-[0.04em]`}>
                          {item.title}
                        </td>
                        <td className={`${TD} text-graymuted`}>
                          ${money(item.newPrice) ?? "N/A"}
                        </td>
                        <td className={TD}>
                          <QuantityStepper item={item} onChange={handleQuantityChange} />
                        </td>
                        <td className={`${TD} font-bold text-golden`}>${lineTotal(item)}</td>
                        <td className={TD}>
                          <button
                            type="button"
                            aria-label={`Remove ${item.title} from cart`}
                            onClick={() => handleDeleteItem(item.id)}
                          >
                            <FaTrash className={TRASH} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </Reveal>

              <div className="flex flex-col gap-4 md:hidden">
                {cart.map((item, index) => (
                  <Reveal
                    key={item.id}
                    variant="up"
                    delay={index * 80}
                    className="flex gap-3 rounded-[10px] border border-golden/20 bg-richblack/95 p-3 shadow-[0_14px_40px_-25px_rgba(0,0,0,0.9)]"
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-20 w-20 shrink-0 rounded-[5px] object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <p className="font-cormorant text-lg font-bold capitalize tracking-[0.04em] text-golden">
                          {item.title}
                        </p>
                        <button
                          type="button"
                          aria-label={`Remove ${item.title} from cart`}
                          className="mt-1"
                          onClick={() => handleDeleteItem(item.id)}
                        >
                          <FaTrash className={TRASH} />
                        </button>
                      </div>
                      <p className="p__opensans text-sm normal-case text-graymuted">
                        ${money(item.newPrice) ?? "N/A"} each
                      </p>
                      <div className="mt-2 flex items-center justify-between gap-2">
                        <QuantityStepper item={item} onChange={handleQuantityChange} />
                        <span className="font-opensans font-bold text-golden">
                          ${lineTotal(item)}
                        </span>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>

              {/* Order Total */}
              <Reveal
                variant="fade"
                className="mt-6 flex items-center justify-between rounded-[10px] border border-golden/30 bg-richblack/95 px-5 py-4 sm:justify-end sm:gap-8"
              >
                <h3 className="font-cormorant text-xl font-bold capitalize tracking-[0.04em] text-white">
                  Order Total
                </h3>
                <span className="font-opensans text-xl font-bold text-golden">
                  ${calculateTotalPrice()}
                </span>
              </Reveal>

              {/* Actions */}
              <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:justify-end">
                <Link
                  to="/menu"
                  className="inline-block rounded-[5px] border-2 border-golden/60 px-5 py-2.5 text-center font-opensans text-base font-bold uppercase text-golden no-underline transition-all duration-300 ease-out hover:-translate-y-[3px] hover:border-golden hover:bg-golden/10"
                >
                  Order More
                </Link>
                <Link to="/payment" className="btn__foody no-underline">
                  Proceed To Pay
                </Link>
              </div>
            </>
          )}
        </div>
      </div>
      <Footer />
    </>
  );
}

export default Cart;
