import React from 'react';
import OfferBanner from '../../../assets/Banner/7_Day_order_in_a_row_Bonus.webp';
import Navbar from "../../../components/Navbar/Navbar";
import Footer from "../../../container/Footer/Footer"

function SevenOrder() {
  return (
    <div className="mx-auto bg-white shadow-[0px_4px_8px_rgba(0,0,0,0.1)]">
        <Navbar />
      <div className="mb-5">
        <img src={OfferBanner} alt="Offer Banner" className="mb-2.5 w-full" />
        <h1 className="mb-2.5 px-4 text-center text-[22px] text-[#333] sm:text-[28px]">Bonus Food Offer!</h1>
        <p className="mb-5 px-4 text-center text-base text-[#666]">Order 7 times in a row and get a bonus food item for free!</p>
      </div>
      <div className="mx-auto mb-10 w-full max-w-[800px] px-4 sm:px-6">
        <h2 className="mb-2.5 text-xl text-[#333] sm:text-2xl">Bonus Food Details:</h2>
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
