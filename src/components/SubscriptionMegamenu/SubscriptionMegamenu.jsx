import React from 'react';
import { Link } from 'react-router-dom';

const SubscriptionMegamenu = () => {
  return (
    // `before:` spans the `mt-[5px]` gap between the nav link and this panel.
    // The panel opens on the parent <li>'s hover, and that gap belongs to
    // neither box, so without the bridge the pointer drops out of the <li>
    // subtree on its way down and the panel closes. Same fix as Megamenu.
    <div className="absolute left-[-200px] top-full z-[1] mt-[5px] origin-top rounded-[10px] border border-[#092074] bg-[#07021a] p-2.5 shadow-[0_2px_5px_rgba(0,0,0,0.1)] before:absolute before:-top-[5px] before:left-0 before:h-[5px] before:w-full before:content-[''] motion-safe:animate-pop-in">
      <h3 className="mb-2.5">Subscription Plans</h3>
      <div className="flex animate-gradient-shift justify-between bg-[linear-gradient(to_right,#183d57,#da07af,rgb(0,0,0),rgb(86,72,72))] bg-[length:400%_auto] text-white">
        <Link to="/Subscription" className="m-[5px] w-[150px] flex-[0_1_30%] rounded-[5px] border border-[#ccc] bg-transparent p-2.5 text-center text-[#f9f7f7] no-underline transition-all duration-300 ease-out hover:-translate-y-1 hover:border-golden hover:bg-[#251b6d] hover:text-white hover:shadow-[0_10px_20px_-8px_rgba(220,202,135,0.5)]">
          <h4>Basic</h4>
          <p>Get access to basic features</p>
        </Link>
        <Link to="/Subscription" className="m-[5px] w-[150px] flex-[0_1_30%] rounded-[5px] border border-[#ccc] bg-transparent p-2.5 text-center text-[#f9f7f7] no-underline transition-all duration-300 ease-out hover:-translate-y-1 hover:border-golden hover:bg-[#251b6d] hover:text-white hover:shadow-[0_10px_20px_-8px_rgba(220,202,135,0.5)]">
          <h4>Premium</h4>
          <p>Unlock premium features and benefits</p>
        </Link>
        <Link to="/Subscription" className="m-[5px] w-[150px] flex-[0_1_30%] rounded-[5px] border border-[#ccc] bg-transparent p-2.5 text-center text-[#f9f7f7] no-underline transition-all duration-300 ease-out hover:-translate-y-1 hover:border-golden hover:bg-[#251b6d] hover:text-white hover:shadow-[0_10px_20px_-8px_rgba(220,202,135,0.5)]">
          <h4>Others</h4>
          <p>Explore other subscription options</p>
        </Link>
      </div>
    </div>
  );
}

export default SubscriptionMegamenu;
