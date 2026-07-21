import React, { useContext } from "react";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../container/Footer/Footer";
import { FaTrash, FaChevronLeft, FaChevronRight } from "react-icons/fa"; // Import arrow icons
import { CartContext } from "../../context/rootContext";
import { Link } from "react-router-dom";

function Cart() {
  const { cart, setCart } = useContext(CartContext);

  const handleDeleteItem = (id) => {
    const updatedCartItems = cart.filter((item) => item.id !== id);
    setCart(updatedCartItems);
  };

  const handleQuantityChange = (id, newQuantity) => {
    const updatedCartItems = cart.map((item) => {
      if (item.id === id) {
        return { ...item, quantity: Math.max(1, newQuantity) }; // Ensure quantity is never less than 1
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

  return (
    <>
      <Navbar />
      <div className="mx-auto max-w-[1200px] p-4 sm:p-5">
        <h2 className="mb-5 text-xl text-[#333] sm:text-2xl">Shopping Cart</h2>
        {cart.length === 0 ? (
          <p className="mx-auto my-5 text-lg text-[#999]">Sorry, You Didn't Add Any Food To Cart</p>
        ) : (
          <>
          {/* Below `md` the table is replaced by the stacked card list further down. */}
          <div className="hidden overflow-hidden rounded-[5px] border border-[#ddd] md:block">
            <table className="w-full">
              <thead>
                <tr>
                  <th className="bg-[#f2f2f2] p-2.5 text-left font-bold">Food Number</th>
                  <th className="bg-[#f2f2f2] p-2.5 text-left font-bold">Food Image</th>
                  <th className="bg-[#f2f2f2] p-2.5 text-left font-bold">Food Name</th>
                  <th className="bg-[#f2f2f2] p-2.5 text-left font-bold">Food Price</th>
                  <th className="bg-[#f2f2f2] p-2.5 text-left font-bold">Food Quantity</th>
                  <th className="bg-[#f2f2f2] p-2.5 text-left font-bold">Total Price</th>
                  <th className="bg-[#f2f2f2] p-2.5 text-left font-bold">Action</th>
                </tr>
              </thead>
              <tbody>
                {cart.map((item, index) => (
                  <tr key={index}>
                    <td className="border-t border-[#ddd] p-2.5 text-left">{index + 1}</td>
                    <td className="border-t border-[#ddd] p-2.5 text-left">
                      <img src={item.image} alt="Foods" className="h-auto max-w-[100px]" />
                    </td>
                    <td className="border-t border-[#ddd] p-2.5 text-left">{item.title}</td>
                    <td className="border-t border-[#ddd] p-2.5 text-left">${item.newPrice ? item.newPrice.toFixed(2) : "N/A"}</td>
                    <td className="border-t border-[#ddd] p-2.5 text-left">
                      <div className="flex items-center">
                        <FaChevronLeft
                          className="cursor-pointer rounded-[3px] border border-black p-px"
                          onClick={() =>
                            handleQuantityChange(item.id, item.quantity - 1)
                          }
                        />
                        <input
                          type="number"
                          value={item.quantity || 1}
                          min={1}
                          onChange={(e) =>
                            handleQuantityChange(item.id, parseInt(e.target.value))
                          }
                          className="mx-2.5 w-[50px] rounded-[3px] border border-[#ddd] p-[6px] text-center"
                        />
                        <FaChevronRight
                          className="cursor-pointer rounded-[3px] border border-black p-px"
                          onClick={() =>
                            handleQuantityChange(item.id, item.quantity + 1)
                          }
                        />
                      </div>
                    </td>
                    <td className="border-t border-[#ddd] p-2.5 text-left">
                      ${item.newPrice && item.quantity
                        ? (item.newPrice * item.quantity).toFixed(2)
                        : item.newPrice}
                    </td>
                    <td className="border-t border-[#ddd] p-2.5 text-left">
                      <FaTrash
                        className="cursor-pointer text-[red]"
                        onClick={() => handleDeleteItem(item.id)}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex flex-col gap-4 md:hidden">
            {cart.map((item, index) => (
              <div key={index} className="flex gap-3 rounded-[5px] border border-[#ddd] p-3">
                <img src={item.image} alt="Foods" className="h-20 w-20 shrink-0 rounded-[5px] object-cover" />
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <p className="font-bold text-[#333]">{item.title}</p>
                    <FaTrash
                      className="mt-1 shrink-0 cursor-pointer text-[red]"
                      onClick={() => handleDeleteItem(item.id)}
                    />
                  </div>
                  <p className="text-sm text-[#666]">
                    ${item.newPrice ? item.newPrice.toFixed(2) : "N/A"} each
                  </p>
                  <div className="mt-2 flex items-center justify-between gap-2">
                    <div className="flex items-center">
                      <FaChevronLeft
                        className="cursor-pointer rounded-[3px] border border-black p-px"
                        onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                      />
                      <input
                        type="number"
                        value={item.quantity || 1}
                        min={1}
                        onChange={(e) =>
                          handleQuantityChange(item.id, parseInt(e.target.value))
                        }
                        className="mx-2 w-[50px] rounded-[3px] border border-[#ddd] p-1 text-center"
                      />
                      <FaChevronRight
                        className="cursor-pointer rounded-[3px] border border-black p-px"
                        onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                      />
                    </div>
                    <span className="font-bold">
                      ${item.newPrice && item.quantity
                        ? (item.newPrice * item.quantity).toFixed(2)
                        : item.newPrice}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
          </>
        )}

        {/* Order Total Table */}
        <div className="mt-6 flex items-center justify-between rounded-[5px] bg-[#f2f2f2] px-4 py-3 sm:justify-end sm:gap-6">
          <h3 className="text-lg font-bold text-[#333]">Order Total</h3>
          <span className="text-lg font-bold text-[#333]">${calculateTotalPrice()}</span>
        </div>
        {/* Order More Button */}
        <div className="mt-4 flex flex-col gap-2.5 sm:flex-row sm:justify-end">
          <Link to="/payment" className="rounded-[5px] bg-[#4caf50] px-5 py-2.5 text-center text-white no-underline">
            Proceed to Pay
          </Link>
          <Link to="/menu" className="rounded-[5px] bg-[#f44336] px-5 py-2.5 text-center text-white no-underline">
            Order More
          </Link>
        </div>
      </div>
      <Footer />
    </>
  );
}

export default Cart;
