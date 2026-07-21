// Menu.jsx

import React from 'react';
import Navbar from '../Navbar/Navbar';
import Footer from '../../container/Footer/Footer';
import { Link } from 'react-router-dom';

// Images:
import BD from '../../assets/Food_Image/Food1.jpg';
import IND from '../../assets/Food_Image/food2.jpg';
import JP from '../../assets/Food_Image/food3.jpg';
import NL from '../../assets/Food_Image/food4.jpeg';

const Menu = () => {
  return (
    <div>
      <Navbar />
      <div className="mx-auto max-w-[1200px] p-5">
        <div className="mb-5 text-center">
          <h2 className="text-2xl">
            Fresh food for good health
          </h2>
        </div>

        <div className="grid grid-cols-3 gap-5 max-[768px]:grid-cols-1">
          <div className="relative rounded-[10px] bg-[#dee7f0] p-5 shadow-[0_4px_8px_rgba(183,1,1,0.1)] max-[768px]:p-[15px]">
            <img src={IND} width="162px" height="211px" alt="" />

            <Link to="/indian-menu" className="absolute bottom-2.5 left-1/2 -translate-x-1/2 cursor-pointer rounded-[5px] border-none bg-[#007bff] px-[15px] py-2 text-white transition-colors duration-300 hover:bg-[#0056b3] max-[768px]:px-3 max-[768px]:py-1.5">
              View Indian Menu
            </Link>
          </div>

          <div className="relative rounded-[10px] bg-[#dee7f0] p-5 shadow-[0_4px_8px_rgba(183,1,1,0.1)] max-[768px]:p-[15px]">
            <img src={BD} width="162px" height="211px" alt="" />

            <Link to="/BanglaFood" className="absolute bottom-2.5 left-1/2 -translate-x-1/2 cursor-pointer rounded-[5px] border-none bg-[#007bff] px-[15px] py-2 text-white transition-colors duration-300 hover:bg-[#0056b3] max-[768px]:px-3 max-[768px]:py-1.5">
              View BD Menu
            </Link>
          </div>

          <div className="relative rounded-[10px] bg-[#dee7f0] p-5 shadow-[0_4px_8px_rgba(183,1,1,0.1)] max-[768px]:p-[15px]">
            <img src={JP} width="162px" height="211px" alt="" />

            <Link to="/Netherlands-Food" className="absolute bottom-2.5 left-1/2 -translate-x-1/2 cursor-pointer rounded-[5px] border-none bg-[#007bff] px-[15px] py-2 text-white transition-colors duration-300 hover:bg-[#0056b3] max-[768px]:px-3 max-[768px]:py-1.5">
              View Dutch Menu
            </Link>
          </div>

          <div className="relative rounded-[10px] bg-[#dee7f0] p-5 shadow-[0_4px_8px_rgba(183,1,1,0.1)] max-[768px]:p-[15px]">
            <img src={NL} width="162px" height="211px" alt="" />

            <Link to="/JapaneseMenu" className="absolute bottom-2.5 left-1/2 -translate-x-1/2 cursor-pointer rounded-[5px] border-none bg-[#007bff] px-[15px] py-2 text-white transition-colors duration-300 hover:bg-[#0056b3] max-[768px]:px-3 max-[768px]:py-1.5">
              View Japanese Menu
            </Link>
          </div>

          <div className="relative rounded-[10px] bg-[#dee7f0] p-5 shadow-[0_4px_8px_rgba(183,1,1,0.1)] max-[768px]:p-[15px]">
            <img src={BD} width="162px" height="211px" alt="" />

            <Link to="/ThaiFood" className="absolute bottom-2.5 left-1/2 -translate-x-1/2 cursor-pointer rounded-[5px] border-none bg-[#007bff] px-[15px] py-2 text-white transition-colors duration-300 hover:bg-[#0056b3] max-[768px]:px-3 max-[768px]:py-1.5">
              View ThaiFood Menu
            </Link>
          </div>

          <div className="relative rounded-[10px] bg-[#dee7f0] p-5 shadow-[0_4px_8px_rgba(183,1,1,0.1)] max-[768px]:p-[15px]">
            <img src={IND} width="162px" height="211px" alt="" />

            <Link to="/ChaineseFood" className="absolute bottom-2.5 left-1/2 -translate-x-1/2 cursor-pointer rounded-[5px] border-none bg-[#007bff] px-[15px] py-2 text-white transition-colors duration-300 hover:bg-[#0056b3] max-[768px]:px-3 max-[768px]:py-1.5">
              View Chainese Food
            </Link>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Menu;
