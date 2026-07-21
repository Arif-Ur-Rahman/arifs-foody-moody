import React from "react";
import cashback from "../../assets/Food_Image/Cashback.webp";
import Navbar from "../../components/Navbar/Navbar";
import PreLoader from "../preLoader/PreLoader";

function Cashback() {
  return (
    <>
      <PreLoader title1="200%" title2="Cash-Back" title3="Offer" />
      <Navbar />
      <div className="mx-auto bg-white shadow-[0_2px_4px_rgba(0,0,0,0.1)] max-[1200px]:max-w-[900px] max-[992px]:max-w-[700px]">
        <div className="mb-5">
          <img src={cashback} alt="Cashback Banner" className="w-full" />
        </div>
        <h1 className="mb-5 text-[32px] font-bold text-[#333] max-[768px]:text-[28px]">200% Cashback Offer</h1>
        <div className="mx-auto max-w-[800px] max-[1200px]:max-w-[90%] max-[768px]:max-w-full">
          <p className="cashback-description">
            Enjoy our exclusive 200% cashback offer on every full payment order!
            Earn euro points in your account that can be used later, with the
            flexibility to use up to 50% of the euro points from your future
            order amount.
          </p>
          <p className="cashback-info">
            Points are valid for 6 months. When using cashback in an order, no
            additional cashback is earned. Take advantage of this amazing offer
            and save on your next meal!
          </p>
        </div>
        <div className="cashback-footer">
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
