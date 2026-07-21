import React, { useContext, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCartPlus, faEye } from "@fortawesome/free-solid-svg-icons";
import Navbar from "../Navbar/Navbar";
import { Footer } from "../../container";
import { CartContext } from "../../context/rootContext";

const MEAL_TABS = ["breakfast", "lunch", "dinner", "drinks", "dessert"];

function FoodCard({ image, title, oldPrice, newPrice, ingredients, addToCart }) {
  const [showModal, setShowModal] = useState(false);

  const toggleModal = () => {
    setShowModal(!showModal);
  };
  return (
    <div className="group relative overflow-hidden rounded-lg border border-[#ccc] transition-shadow duration-300 ease-in-out hover:shadow-[0_0_15px_rgba(0,0,0,0.5)]">
      <img src={image} alt="Food" className="h-auto w-full" />
      <div className="p-[15px]">
        <h2 className="text-center text-xl font-bold not-italic text-[#333] [font-family:'Pacifico',cursive] sm:text-2xl">{title}</h2>
        <div className="absolute top-[15px] flex w-[calc(100%-30px)] justify-between text-white">
          <div className="flex h-[30px] min-w-[30px] items-center justify-center rounded-full px-2 bg-[#ccc]">
            <span className="font-bold">${oldPrice}</span>
          </div>
          <div className="flex h-[30px] min-w-[30px] items-center justify-center rounded-full px-2 bg-[green]">
            <span className="font-bold">
              ${newPrice}
            </span>
          </div>
        </div>
        <div>
          <span>Main Ingredients: {ingredients}</span>
        </div>
        {/* Touch devices have no hover, so the actions stay visible below `lg`
            and only become hover-reveal on pointer-driven screens. */}
        <div className="absolute right-[15px] top-1/2 flex -translate-y-1/2 flex-col gap-2 lg:invisible lg:gap-0 lg:group-hover:visible">
          <button type="button" aria-label={`Add ${title} to cart`} className="flex h-10 w-10 items-center justify-center rounded-full bg-[#474444] text-white transition-colors duration-300 ease-in-out hover:cursor-pointer hover:bg-[orange]" onClick={addToCart}>
            <FontAwesomeIcon icon={faCartPlus} />
          </button>
          <button type="button" aria-label={`View details for ${title}`} className="flex h-10 w-10 items-center justify-center rounded-full bg-[#474444] text-white transition-colors duration-300 ease-in-out hover:cursor-pointer hover:bg-[orange]" onClick={toggleModal}>
            <FontAwesomeIcon icon={faEye} />
          </button>
        </div>
      </div>
      {showModal && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center overflow-y-auto bg-[rgba(0,0,0,0.5)] p-4">
          <div className="relative my-auto w-full max-w-[600px] rounded-lg bg-white p-4 shadow-[0_2px_5px_rgba(0,0,0,0.2)] sm:p-5">
            <span onClick={toggleModal} className="absolute right-2.5 top-2.5 cursor-pointer text-2xl text-[#555]">
              &times;
            </span>
            <img src={image} alt="Food" className="mb-5 max-h-[200px] w-full rounded-lg object-cover sm:max-h-[300px]" />
            <h2 className="mb-2.5 text-xl sm:text-2xl">{title}</h2>
            <div className="mb-2.5 flex flex-wrap gap-x-4">
              <span>Old Price: ${oldPrice}</span>
              <span>New Price: ${newPrice}</span>
            </div>
            <div className="mb-2.5">Main Ingredients: {ingredients}</div>
            <button onClick={addToCart} className="w-full cursor-pointer rounded-[5px] border-none bg-[#007bff] px-5 py-2.5 text-[#a90a0a] hover:bg-[#0056b3] sm:w-auto">Buy</button>
          </div>
        </div>
      )}
    </div>
  );
}

// Shared page for every cuisine menu (Bangla, Indian, Thai, Japanese, Chinese,
// Netherlands) — each of those only supplies its own `products` list.
function FoodMenu({ products }) {
  const { cart, setCart } = useContext(CartContext);
  const [activeMenu, setActiveMenu] = useState("breakfast");

  // Function to add item to the cart
  const addToCart = (foodItem) => {
    const existingItem = cart.find((item) => item.id === foodItem.id);

    if (existingItem) {
      // If item already exists in cart, increase quantity
      const updatedCart = cart.map((item) =>
        item.id === foodItem.id ? { ...item, quantity: item.quantity + 1 } : item
      );
      setCart(updatedCart);
    } else {
      // If item is not in cart, add with quantity 1
      setCart([...cart, { ...foodItem, quantity: 1 }]);
    }
  };

  return (
    <>
      <Navbar />
      <div className="mb-[15px] mt-5 flex flex-wrap justify-center gap-x-2.5 px-4">
        {MEAL_TABS.map((tab) => (
          <button
            key={tab}
            className={`p-[5px] ${activeMenu === tab ? "border-b-2 border-b-[red]" : ""}`}
            onClick={() => setActiveMenu(tab)}
          >
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </div>
      <div className="mx-auto max-w-[1400px] p-4 sm:p-5">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((data) => (
            <FoodCard
              key={data.id}
              image={data?.image}
              title={data?.title}
              oldPrice={data?.oldPrice}
              newPrice={data?.newPrice}
              ingredients={data?.ingredients}
              addToCart={() => addToCart(data)}
            />
          ))}
        </div>
      </div>
      <Footer />
    </>
  );
}

export default FoodMenu;
