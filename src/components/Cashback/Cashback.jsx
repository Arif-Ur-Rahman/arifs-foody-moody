import React from "react";
import cashback from "../../assets/Food_Image/Cashback.webp";
import Navbar from "../../components/Navbar/Navbar";
import PreLoader from "../preLoader/PreLoader";

function Cashback() {
  return (
    <>
      <PreLoader
        title1="200%"
        title2="Cash-Back"
        title3="Offer"
        assets={[cashback]}
      />
      <Navbar />
      <div className="mx-auto w-full max-w-[1100px] bg-white pb-10 shadow-[0_2px_4px_rgba(0,0,0,0.1)]">
        <div className="mb-5">
          <img src={cashback} alt="Cashback Banner" className="w-full" />
        </div>
        <h1 className="mb-5 px-4 text-[24px] font-bold text-[#333] sm:px-6 sm:text-[32px]">200% Cashback Offer</h1>
        <div className="mx-auto w-full max-w-[800px] px-4 sm:px-6">
          <p className="mb-4 leading-[1.6] text-[#444]">
            Enjoy our exclusive 200% cashback offer on every full payment order!
            Earn euro points in your account that can be used later, with the
            flexibility to use up to 50% of the euro points from your future
            order amount.
          </p>
          <p className="mb-4 leading-[1.6] text-[#444]">
            Points are valid for 6 months. When using cashback in an order, no
            additional cashback is earned. Take advantage of this amazing offer
            and save on your next meal!
          </p>
        </div>
        <div className="mx-auto w-full max-w-[800px] px-4 sm:px-6">
          <p className="text-sm text-[#999]">
            Terms and conditions apply. Visit our website for more details.
          </p>
          <p className="mt-2.5 text-sm text-[#999]">
            <strong className="font-bold text-[#333]">Note:</strong> Offer subject to change without prior notice.
          </p>
        </div>
      </div>
    </>
  );
}

export default Cashback;
