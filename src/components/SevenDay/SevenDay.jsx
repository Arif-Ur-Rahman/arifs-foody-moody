import React from 'react';
import Navbar from '../Navbar/Navbar';
import Footer from '../../container/Footer/Footer';
import OfferBanner from '../../assets/Banner/7_Day_order_in_a_row_Bonus.webp';

function SevenDay() {
  return (
    <div>
      <Navbar />

      {/* Hero Section */}
      <div className="bg-[#f5f5f5] px-4 py-12 text-center sm:px-6 sm:py-[100px]">
        <img
          src={OfferBanner}
          alt="Seven Days Bonus"
          className="mx-auto mb-8 w-full max-w-[700px] rounded-[10px]"
        />
        <h1 className="mb-5 text-2xl font-bold text-[#333] sm:text-4xl">Exclusive Seven Days Bonus</h1>
        <p className="text-base text-[#666] sm:text-lg">Order for 7 days in a row and get a special bonus!</p>
      </div>

      {/* Main Content */}
      <div className="mx-auto w-full max-w-[800px] px-4 py-10 sm:px-6">
        <h2 className="mb-3 text-xl font-bold text-[#333] sm:text-2xl">How It Works</h2>
        <p className="mb-5 leading-[1.6] text-[#666]">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer nec odio.
          Praesent libero. Sed cursus ante dapibus diam.
        </p>
        <ul className="mb-8 list-disc pl-5 text-[#666]">
          <li className="mb-1">Order for 7 consecutive days.</li>
          <li className="mb-1">Receive your special bonus on the 8th day.</li>
          <li className="mb-1">Enjoy exclusive benefits!</li>
        </ul>
        <div>
          <h3 className="mb-3 text-lg font-bold text-[#333] sm:text-xl">Bonus Details</h3>
          <p className="leading-[1.6] text-[#666]">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer nec odio.
            Praesent libero. Sed cursus ante dapibus diam.
          </p>
        </div>
      </div>

      <Footer />
    </div>
  );
}

export default SevenDay;
