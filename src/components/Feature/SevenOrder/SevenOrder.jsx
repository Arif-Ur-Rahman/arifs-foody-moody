import React from 'react';
import OfferBanner from '../../../assets/Banner/7_Day_order_in_a_row_Bonus.webp';
import Navbar from "../../../components/Navbar/Navbar";
import Footer from "../../../container/Footer/Footer"

function SevenOrder() {
  return (
    <div className="mx-auto rounded-lg border border-[#ccc] bg-white shadow-[0px_4px_8px_rgba(0,0,0,0.1)]">
        <Navbar />
      <div className="mb-5">
        <img src={OfferBanner} alt="Offer Banner" className="mb-2.5 w-full" />
        <h1 className="mb-2.5 text-center text-[28px] text-[#333]">Bonus Food Offer!</h1>
        <p className="mb-5 text-center text-base text-[#666]">Order 7 times in a row and get a bonus food item for free!</p>
      </div>
      <div className="mb-5">
        <h2 className="mb-2.5 text-2xl text-[#333]">Bonus Food Details:</h2>
        <ul className="list-none p-0">
          <li className="mb-[5px] text-base text-[#333]">Special Bonus Food Item</li>
          <li className="mb-[5px] text-base text-[#333]">Free of charge</li>
          <li className="mb-[5px] text-base text-[#333]">Available for 7 consecutive orders</li>
        </ul>
      </div>
      <Footer />
    </div>
  );
}

export default SevenOrder;
