import React from 'react';
import Navbar from '../../components/Navbar/Navbar';
import Footer from '../../container/Footer/Footer';
import offerimg from '../../assets/Banner/Image.png';
import dealBanner from '../../assets/Banner/Deal_of_the_day.webp';
import { Link } from 'react-router-dom';

const Deal = () => {
  return (
    <>
      <Navbar />
      <div
        className="bg-black px-4 py-16 text-center bg-cover bg-center bg-no-repeat sm:px-6 sm:py-[100px]"
        style={{ backgroundImage: `url(${dealBanner})` }}
      >
        <h1 className="mb-5 text-3xl font-bold text-white sm:text-5xl">Exclusive Deal of the Day</h1>
        <p className="mb-10 text-lg text-white sm:text-2xl">Don't miss out on our special offer!</p>
        <Link to="/BanglaFood" className="inline-block rounded-lg bg-[#007bff] px-[30px] py-[15px] text-base text-white no-underline transition-colors duration-300 ease-in-out hover:bg-[#e04f11] sm:text-xl">Get Deal Now</Link>
      </div>
      <div className="mx-auto w-full max-w-[1200px] bg-white p-6 shadow-[0_2px_4px_rgba(0,0,0,0.1)] sm:p-10 lg:rounded-[10px] lg:p-[50px]">
        <h2 className="mb-[30px] text-2xl font-bold text-[#333] sm:text-4xl">Special Offer</h2>
        <div className="flex flex-col items-center gap-8 md:flex-row md:gap-10">
          <div className="w-full md:flex-1">
            <img src={ offerimg } alt="Deal of the Day" className="h-auto w-full rounded-[10px]" />
          </div>
          <div className="w-full md:flex-[2]">
            <p className="mb-5 leading-[1.6] text-[#666]">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer nec odio.
              Praesent libero. Sed cursus ante dapibus diam.
            </p>
            <p className="mb-5 leading-[1.6] text-[#666]">
              In hac habitasse platea dictumst. Maecenas ullamcorper, odio vel suscipit
              lobortis, elit erat tempus arcu, vitae posuere justo turpis ut felis.
            </p>
            <p className="text-2xl font-bold text-[#333]">Price: $XX.XX</p>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Deal;
