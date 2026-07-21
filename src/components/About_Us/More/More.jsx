import React from "react";
import Image from "../../../assets/About/about-item-menu.png";
import { Link } from "react-router-dom";

const More = () => {
  return (
    <section className="my-5 overflow-x-hidden rounded-tr-[20rem] bg-[linear-gradient(to_right,#FFC727_30%,transparent_30%)] max-[767px]:rounded-tr-[8rem]">
      <img
        src="../../../assets/About/about-item-menu.png"
        className="hidden min-[1200px]:absolute min-[1200px]:ml-[94%] min-[1200px]:mt-[31%] min-[1200px]:block min-[1200px]:h-auto min-[1200px]:w-[100px]"
        alt=""
      />
      <div className="grid mx-[8%] my-[2%] max-w-full [grid-template-columns:repeat(auto-fit,minmax(50%,50%))] max-[768px]:m-[2%] max-[768px]:grid-cols-1">
        <div className="w-full max-w-full overflow-hidden max-[768px]:mt-8">
          <img src={Image} className="h-auto w-full animate-[spin_45s_linear_infinite] max-[768px]:mt-0 min-[769px]:max-[900px]:mt-36 min-[901px]:max-[1000px]:mt-32 min-[1001px]:max-[1300px]:mt-0" alt="" />
        </div>
        <div className="w-full">
          <div className="mt-28 w-full max-[768px]:mt-[-2rem] min-[769px]:max-[900px]:mt-8 min-[1001px]:max-[1300px]:mt-8 min-[1301px]:max-[1500px]:mt-4">
            <h1 className="text-[2rem] text-[#222020] min-[769px]:max-[1300px]:text-[2.4rem] min-[1525px]:text-[4.3rem]">
              Tasty Food Is Challenge And Foody Moody Assures That
            </h1>
            <p className="mb-0 mr-0 max-[768px]:mr-8 min-[769px]:max-[1300px]:mr-4">
              Indulge in Culinary Adventures with Foody Moody: Where Tasty Food
              is a Triumph. Embark on a Flavorful Journey with Foody Moody:
              Where Every Bite is a Delicious Challenge Met!
            </p>


            <div className="mt-8 flex flex-row gap-4 max-[350px]:flex-col max-[350px]:text-center">
              <Link to="/shef" className="rounded-[2rem] bg-[#FFC727] px-8 py-4 text-white">
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default More;
