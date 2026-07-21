import React, { useContext, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCartPlus, faEye } from "@fortawesome/free-solid-svg-icons";
import food1 from "../../assets/Food_Image/Food1.jpg";
import food2 from "../../assets/Food_Image/food2.jpg";
import food3 from "../../assets/Food_Image/food3.jpg";
import food4 from "../../assets/Food_Image/food4.jpeg";
import { CartContext } from "../../context/rootContext";

const products = [
  {
    id: 1,
    image: food4,
    title: "Delicious Food 1",
    oldPrice: 20,
    newPrice: 18,
    quantity:1,
    ingredients: "Rice, Chicken, Vegetables",
  },
  {
    id: 2,
    image: food3,
    title: "Delicious Food 2",
    oldPrice: 20,
    newPrice: 18,
    quantity:1,
    ingredients: "Rice, Chicken, Vegetables",
  },
  {
    id: 3,
    image: food2,
    title: "Delicious Food 3",
    oldPrice: 20,
    newPrice: 18,
    quantity:1,
    ingredients: "Rice, Chicken, Vegetables",
  },
  {
    id: 4,
    image: food1,
    title: "Delicious Food 4",
    oldPrice: 20,
    newPrice: 18,
    quantity:1,
    ingredients: "Rice, Chicken, Vegetables",
  },
  {
    id: 5,
    image: food4,
    title: "Delicious Food 5",
    oldPrice: 20,
    newPrice: 18,
    quantity:1,
    ingredients: "Rice, Chicken, Vegetables",
  },
  {
    id: 6,
    image: food4,
    title: "Delicious Food 6",
    oldPrice: 20,
    newPrice: 18,
    quantity:1,
    ingredients: "Rice, Chicken, Vegetables",
  },
  {
    id: 7,
    image: food4,
    title: "Delicious Food 7",
    oldPrice: 20,
    newPrice: 18,
    quantity:1,
    ingredients: "Rice, Chicken, Vegetables",
  },
  {
    id: 8,
    image: food4,
    title: "Delicious Food 8",
    oldPrice: 20,
    newPrice: 18,
    quantity:1,
    ingredients: "Rice, Chicken, Vegetables",
  },
  {
    id: 9,
    image: food4,
    title: "Delicious Food 9",
    oldPrice: 20,
    newPrice: 18,
    quantity:1,
    ingredients: "Rice, Chicken, Vegetables",
  },
];

function Menu() {
  const { cart, setCart } = useContext(CartContext);

  // Function to add item to the cart
  const addToCart = (foodItem) => {
    const existingItemIndex = cart.findIndex((item) => item.id === foodItem.id);
  
    if (existingItemIndex !== -1) {
      // If item already exists in cart, update its quantity
      const updatedCart = [...cart];
      updatedCart[existingItemIndex].quantity += 1;
      setCart(updatedCart);
    } else {
      // If item is not in cart, add it with quantity 1
      const updatedCart = [...cart, { ...foodItem }];
      setCart(updatedCart);
    }
  };

  return (
    <div className="p-5">
      <div className="flex flex-wrap justify-around">
        {products.map((data) => (
          <FoodCard
            key= {data.id}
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
  );
}

function FoodCard({
  image,
  title,
  oldPrice,
  newPrice,
  ingredients,
  addToCart,
}) {
  const [showModal, setShowModal] = useState(false);

  const toggleModal = () => {
    setShowModal(!showModal);
  };
  return (
    <div className="group relative mb-5 w-[calc(33.33%-90px)] overflow-hidden rounded-lg border border-[#ccc] transition-shadow duration-300 ease-in-out hover:shadow-[0_0_15px_rgba(0,0,0,0.5)] max-[768px]:w-[calc(90%-20px)]">
      <img src={image} alt="Food" className="h-auto w-full" />
      <div className="p-[15px]">
        <h2 className="text-center text-2xl font-bold not-italic text-[#333] [font-family:'Pacifico',cursive]">{title}</h2>
        <div className="absolute top-[15px] flex w-[calc(100%-30px)] justify-between text-white">
          <div className="flex h-[30px] w-[30px] items-center justify-center rounded-full bg-[#ccc]">
            <span className="font-bold">${oldPrice}</span>
          </div>
          <div className="flex h-[30px] w-[30px] items-center justify-center rounded-full bg-[green]">
            <span className="font-bold">
              ${newPrice}
            </span>
          </div>
        </div>
        <div>
          <span>Main Ingredients: {ingredients}</span>
        </div>
        <div className="invisible absolute right-[15px] top-1/2 -translate-y-1/2 group-hover:visible">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#474444] text-white transition-colors duration-300 ease-in-out hover:cursor-pointer hover:bg-[orange]" onClick={addToCart}>
            <FontAwesomeIcon icon={faCartPlus} />
          </div>
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#474444] text-white transition-colors duration-300 ease-in-out hover:cursor-pointer hover:bg-[orange]" onClick={toggleModal}>
            <FontAwesomeIcon icon={faEye} />
          </div>
        </div>
      </div>
      {showModal && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-[rgba(0,0,0,0.5)]">
          <div className="relative w-full max-w-[600px] rounded-lg bg-white p-5 shadow-[0_2px_5px_rgba(0,0,0,0.2)]">
            <span onClick={toggleModal} className="absolute right-2.5 top-2.5 cursor-pointer text-2xl text-[#555]">
              &times;
            </span>
            <img src={image} alt="Food" className="mb-5 max-h-[300px] w-full rounded-lg object-cover" />
            <h2 className="mb-2.5 text-2xl">{title}</h2>
            <div className="mb-2.5">
              <span>Old Price: ${oldPrice}</span>
              <span>New Price: ${newPrice}</span>
            </div>
            <div className="mb-2.5">Main Ingredients: {ingredients}</div>
            <button onClick={addToCart} className="cursor-pointer rounded-[5px] border-none bg-[#007bff] px-5 py-2.5 text-[#a90a0a] hover:bg-[#0056b3]">Buy</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Menu;
