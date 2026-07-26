import React, { useContext, useEffect, useRef, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCartPlus,
  faCheck,
  faEye,
  faMinus,
  faPlus,
  faXmark,
} from "@fortawesome/free-solid-svg-icons";
import Navbar from "../Navbar/Navbar";
import { Footer } from "../../container";
import { CartContext } from "../../context/rootContext";
import SubHeading from "../SubHeading/SubHeading";
import Reveal from "../Reveal/Reveal";

const MEAL_TABS = ["breakfast", "lunch", "dinner", "drinks", "dessert"];

// Every cuisine page is themed by the `--accent` custom property set on the
// page wrapper (see `src/constants/cuisines.js`). Tailwind class names have to
// be statically analysable, so the colour travels as a CSS variable and the
// utilities below read it through `[…var(--accent)]` arbitrary values. The
// fallback keeps the page in the house gold if a caller passes no cuisine.
const FALLBACK_ACCENT = "#DCCA87";
const FALLBACK_GLOW = "rgba(220, 202, 135, 0.3)";

// Quick-view / add-to-cart dialog. Split out of `FoodCard` so it can own its
// own quantity + "added" state and reset both every time it is opened —
// unmounting it on close is what does the resetting.
function FoodDetailsModal({ image, title, oldPrice, newPrice, ingredients, addToCart, onClose }) {
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const closeButtonRef = useRef(null);

  const discount =
    oldPrice > newPrice ? Math.round(((oldPrice - newPrice) / oldPrice) * 100) : 0;
  const ingredientList = String(ingredients || "")
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);

  // Escape to close, and hold the page still behind the overlay so the body
  // doesn't scroll under the dialog on touch devices.
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [onClose]);

  const handleAdd = () => {
    if (added) return;
    addToCart(quantity);
    setAdded(true);
    // Let the confirmation land before the dialog disappears.
    setTimeout(onClose, 900);
  };

  return (
    <div
      className="fixed inset-0 z-[9999] flex animate-fade-in items-center justify-center overflow-y-auto bg-black/80 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="presentation"
    >
      {/* Dark panel in the site palette — richblack card, Cormorant gold
          heading, hairline rules — with the cuisine accent carrying badge,
          price and CTA. `--accent` is inherited from the page wrapper. */}
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="food-modal-title"
        onClick={(e) => e.stopPropagation()}
        className="relative my-auto grid w-full max-w-[860px] animate-pop-in overflow-hidden rounded-2xl border border-white/10 bg-richblack shadow-[0_25px_60px_-15px_rgba(0,0,0,0.9)] md:grid-cols-2"
      >
        <button
          type="button"
          ref={closeButtonRef}
          onClick={onClose}
          aria-label="Close details"
          className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-black/50 text-white/80 backdrop-blur-sm transition-colors duration-300 hover:border-[color:var(--accent)] hover:bg-[var(--accent)] hover:text-richblack"
        >
          <FontAwesomeIcon icon={faXmark} />
        </button>

        <div className="relative h-52 sm:h-64 md:h-full md:min-h-[420px]">
          <img src={image} alt={title} className="h-full w-full object-cover" />
          {/* Bleeds the photo into the panel instead of ending on a hard edge. */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-richblack/80 via-transparent to-transparent md:bg-gradient-to-r md:from-transparent md:to-richblack/70" />
          {discount > 0 && (
            <span className="absolute left-4 top-4 rounded-full bg-[var(--accent)] px-3 py-1 text-sm font-bold text-richblack shadow-[0_8px_20px_-6px_var(--accent-glow)]">
              {discount}% OFF
            </span>
          )}
        </div>

        <div className="flex flex-col gap-5 p-5 sm:p-8">
          <div>
            <h2
              id="food-modal-title"
              className="font-cormorant text-[32px] font-bold capitalize leading-tight tracking-[0.04em] text-golden sm:text-[38px]"
            >
              {title}
            </h2>
            <div className="mt-3 h-px w-16 bg-gradient-to-r from-[var(--accent)] to-transparent" />
          </div>

          <div>
            <p className="mb-3 text-[11px] uppercase tracking-[0.25em] text-graymuted">
              Main Ingredients
            </p>
            <div className="flex flex-wrap gap-2">
              {ingredientList.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-white/10 bg-white/[0.06] px-3 py-1 font-opensans text-sm capitalize text-white/80"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-end gap-3 border-t border-white/10 pt-5">
            <span className="font-cormorant text-4xl font-bold text-[color:var(--accent)]">
              ${(newPrice * quantity).toFixed(2)}
            </span>
            {discount > 0 && (
              <>
                <span className="pb-1 font-opensans text-lg text-graymuted line-through">
                  ${(oldPrice * quantity).toFixed(2)}
                </span>
                <span className="pb-1.5 font-opensans text-sm font-bold text-golden">
                  Save ${((oldPrice - newPrice) * quantity).toFixed(2)}
                </span>
              </>
            )}
          </div>

          <div className="mt-auto flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="flex items-center justify-between gap-1 rounded-full border border-white/15 p-1 sm:justify-start">
              <button
                type="button"
                aria-label="Decrease quantity"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                disabled={quantity === 1}
                className="flex h-9 w-9 items-center justify-center rounded-full text-white transition-colors duration-300 hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:bg-transparent"
              >
                <FontAwesomeIcon icon={faMinus} size="xs" />
              </button>
              <span aria-live="polite" className="w-8 text-center font-bold text-white">
                {quantity}
              </span>
              <button
                type="button"
                aria-label="Increase quantity"
                onClick={() => setQuantity((q) => q + 1)}
                className="flex h-9 w-9 items-center justify-center rounded-full text-white transition-colors duration-300 hover:bg-white/10"
              >
                <FontAwesomeIcon icon={faPlus} size="xs" />
              </button>
            </div>

            <button
              type="button"
              onClick={handleAdd}
              className={`flex flex-1 items-center justify-center gap-2 rounded-full px-6 py-3 font-opensans text-[13px] font-bold uppercase tracking-[0.18em] transition-all duration-300 ${
                added
                  ? "bg-golden text-richblack"
                  : "bg-[var(--accent)] text-richblack hover:-translate-y-0.5 hover:shadow-[0_14px_28px_-12px_var(--accent-glow)]"
              }`}
            >
              <FontAwesomeIcon icon={added ? faCheck : faCartPlus} />
              {added ? "Added to Cart" : "Add to Cart"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function FoodCard({ image, title, oldPrice, newPrice, ingredients, addToCart }) {
  const [showModal, setShowModal] = useState(false);

  const toggleModal = () => {
    setShowModal(!showModal);
  };

  const discount =
    oldPrice > newPrice ? Math.round(((oldPrice - newPrice) / oldPrice) * 100) : 0;

  return (
    // The dialog is rendered as a SIBLING of the card, not inside it: the
    // card lifts on hover with a `transform`, and a transformed ancestor
    // becomes the containing block for `position: fixed` descendants — the
    // overlay would anchor itself to the card instead of the viewport.
    <>
    <div className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.07] to-white/[0.01] transition-all duration-500 ease-out hover:-translate-y-2 hover:border-[color:var(--accent)] hover:shadow-[0_28px_55px_-20px_var(--accent-glow)]">
      <div className="relative h-52 overflow-hidden sm:h-56">
        <img
          src={image}
          alt={title}
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        />
        {/* Sinks the photo into the card so the title below sits on darkness. */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-richblack via-richblack/25 to-transparent" />

        {discount > 0 && (
          <span className="absolute left-4 top-4 rounded-full bg-[var(--accent)] px-2.5 py-1 font-opensans text-[11px] font-bold uppercase tracking-wider text-richblack shadow-[0_8px_18px_-6px_var(--accent-glow)]">
            {discount}% off
          </span>
        )}

        {/* Touch devices have no hover, so the actions stay visible below `lg`
            and only become hover-reveal on pointer-driven screens. */}
        <div className="absolute right-4 top-4 flex flex-col gap-2 transition-all duration-500 ease-out lg:translate-x-3 lg:opacity-0 lg:group-hover:translate-x-0 lg:group-hover:opacity-100">
          <button
            type="button"
            aria-label={`Add ${title} to cart`}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-black/55 text-white backdrop-blur-sm transition-colors duration-300 hover:border-[color:var(--accent)] hover:bg-[var(--accent)] hover:text-richblack"
            onClick={() => addToCart(1)}
          >
            <FontAwesomeIcon icon={faCartPlus} />
          </button>
          <button
            type="button"
            aria-label={`View details for ${title}`}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-black/55 text-white backdrop-blur-sm transition-colors duration-300 hover:border-[color:var(--accent)] hover:bg-[var(--accent)] hover:text-richblack"
            onClick={toggleModal}
          >
            <FontAwesomeIcon icon={faEye} />
          </button>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6 pt-4">
        <h2 className="font-cormorant text-[26px] font-bold capitalize leading-snug tracking-[0.04em] text-golden">
          {title}
        </h2>
        <p className="mt-2 flex-1 font-opensans text-sm capitalize leading-relaxed text-graymuted">
          {ingredients}
        </p>

        <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
          <div className="flex items-baseline gap-2">
            <span className="font-cormorant text-[26px] font-bold text-[color:var(--accent)]">
              ${newPrice}
            </span>
            {oldPrice > newPrice && (
              <span className="font-opensans text-sm text-graymuted line-through">
                ${oldPrice}
              </span>
            )}
          </div>
          <button
            type="button"
            onClick={toggleModal}
            className="inline-flex items-center gap-2 font-opensans text-[11px] uppercase tracking-[0.22em] text-white transition-colors duration-300 hover:text-[color:var(--accent)]"
          >
            Details
            <span
              aria-hidden="true"
              className="transition-transform duration-300 ease-out group-hover:translate-x-1.5"
            >
              &rarr;
            </span>
          </button>
        </div>
      </div>

      {/* Accent rule that draws across the foot of the card on hover. */}
      <span className="pointer-events-none absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 bg-gradient-to-r from-transparent via-[var(--accent)] to-transparent transition-transform duration-500 ease-out group-hover:scale-x-100" />
    </div>

    {showModal && (
      <FoodDetailsModal
        image={image}
        title={title}
        oldPrice={oldPrice}
        newPrice={newPrice}
        ingredients={ingredients}
        addToCart={addToCart}
        onClose={() => setShowModal(false)}
      />
    )}
    </>
  );
}

// Shared page for every cuisine menu (Bangla, Indian, Thai, Japanese, Chinese,
// Netherlands). Each of those supplies its own `products` list plus the
// matching entry from `constants/cuisines.js`, which is what gives the page
// its flag, wording and accent colour.
function FoodMenu({ products, cuisine }) {
  const { cart, setCart } = useContext(CartContext);
  const [activeMenu, setActiveMenu] = useState("breakfast");

  const accent = cuisine?.accent || FALLBACK_ACCENT;
  const accentGlow = cuisine?.accentGlow || FALLBACK_GLOW;

  // Function to add item to the cart. `amount` comes from the quantity
  // stepper in the details modal; the card's cart icon adds a single item.
  const addToCart = (foodItem, amount = 1) => {
    const existingItem = cart.find((item) => item.id === foodItem.id);

    if (existingItem) {
      // If item already exists in cart, increase quantity
      const updatedCart = cart.map((item) =>
        item.id === foodItem.id ? { ...item, quantity: item.quantity + amount } : item
      );
      setCart(updatedCart);
    } else {
      setCart([...cart, { ...foodItem, quantity: amount }]);
    }
  };

  return (
    <div className="bg-richblack" style={{ "--accent": accent, "--accent-glow": accentGlow }}>
      <Navbar />

      <div className="app__bg">
        {/* Page head — flag, cuisine name in Cormorant gold, accent rule. */}
        <div className="relative overflow-hidden px-6 pb-10 pt-16 text-center sm:px-10">
          {/* Wash of the cuisine's own colour behind the title. */}
          <span className="pointer-events-none absolute left-1/2 top-0 h-64 w-[min(680px,90%)] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse,var(--accent-glow)_0%,transparent_70%)] blur-2xl" />

          {/* `blur` is opacity+filter+transform, but nothing fixed lives inside
              this header, so the transform is harmless here. */}
          <Reveal variant="blur" className="relative mx-auto max-w-[760px]">
            {cuisine?.flag && (
              <img
                src={cuisine.flag}
                alt={`${cuisine.name} flag`}
                className="mx-auto mb-6 h-9 w-14 rounded-[3px] object-cover shadow-[0_10px_24px_-10px_rgba(0,0,0,0.9)] ring-1 ring-white/20"
              />
            )}

            <SubHeading title={cuisine?.tagline || "Fresh food for good health"} />

            <h1 className="headtext__cormorant">
              {cuisine?.name ? `${cuisine.name} Menu` : "Our Menu"}
            </h1>

            <p className="p__opensans mx-auto mt-5 max-w-[560px] normal-case text-graymuted">
              {cuisine?.blurb || "Handpicked dishes, cooked to order and delivered warm."}
            </p>

            <div className="mx-auto mt-8 h-px w-40 bg-gradient-to-r from-transparent via-[var(--accent)] to-transparent" />
          </Reveal>
        </div>

        {/* Meal-time tabs as pills; the active one fills with the accent. */}
        <div className="mb-12 flex flex-wrap justify-center gap-2 px-4 sm:gap-3">
          {MEAL_TABS.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveMenu(tab)}
              className={`rounded-full border px-5 py-2 font-opensans text-[12px] uppercase tracking-[0.2em] transition-all duration-300 ${
                activeMenu === tab
                  ? "border-[color:var(--accent)] bg-[var(--accent)] font-bold text-richblack shadow-[0_10px_24px_-12px_var(--accent-glow)]"
                  : "border-white/15 text-graymuted hover:border-[color:var(--accent)] hover:text-white"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="mx-auto max-w-[1400px] px-4 pb-24 sm:px-8">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((data, index) => (
              // `fade` on purpose: the details modal is `position: fixed` and
              // lives inside the card, and a transform on an ancestor would
              // re-anchor it to the card instead of the viewport.
              <Reveal key={data.id} variant="fade" delay={(index % 3) * 120} className="h-full">
                <FoodCard
                  image={data?.image}
                  title={data?.title}
                  oldPrice={data?.oldPrice}
                  newPrice={data?.newPrice}
                  ingredients={data?.ingredients}
                  addToCart={(amount) => addToCart(data, amount)}
                />
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}

export default FoodMenu;
