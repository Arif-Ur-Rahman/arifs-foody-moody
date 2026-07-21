import React from "react";
import ftResBg from "../../../assets/ft-res-bg.jpg";
const ReservationCard = () => {
  const reservation = [
    {
      day: "Monday To Friday",
      time: "7AM - 9PM",
    },
    {
      day: "Saturday & Sunday",
      time: "Close",
    },
  ];
  return (
    <div className="">
      <div className="relative max-[912px]:top-8 max-[500px]:left-0">
        <div
          className="relative -top-[30px] bg-[#f15f2a] bg-cover p-5 text-white"
          style={{ backgroundImage: `url(${ftResBg})` }}
        >
          <div className="relative border border-white px-5 pb-5 pt-2.5 before:absolute before:-right-[5px] before:-top-[5px] before:h-[10px] before:w-[10px] before:rounded-full before:bg-white before:content-[''] after:absolute after:-bottom-[5px] after:-left-[5px] after:h-[10px] after:w-[10px] after:rounded-full after:bg-white after:content-['']">
            <h3 className="text-center [font-family:Rancho,cursive]">Open Hour</h3>
            {reservation.map((data, index) => (
              <div key={index}>
                <div>
                  <div className="float-left w-[60%] overflow-hidden">
                    <div className="table w-full">
                      <div className="table-cell">
                        <p className="mb-4 text-[12px]">{data.day}:</p>
                      </div>
                      <div className="table-cell pl-[5px] text-[12px] tracking-[1px] opacity-70">.....</div>
                    </div>
                  </div>
                </div>
                <div>
                  <div>
                    <div>
                      <p className="mb-4">{data.time}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
            <h3 className="text-center [font-family:Rancho,cursive]">Reservation Numbers</h3>
            <p className="mb-4 text-center text-[30px] font-bold text-[#1d1b20]">(617)-276-8031</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReservationCard;
