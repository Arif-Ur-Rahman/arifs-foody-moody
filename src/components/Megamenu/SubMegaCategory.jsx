import React from "react";
const SubMegaCategory = ({ img, title, subTitle }) => {
  return (
    <div className="flex items-center gap-[5px] p-[0.2rem]">
      <div className="h-[50px] w-[50px] p-2">
        <img src={img} alt="" className="w-full" />
      </div>
      <div className="p-[0.2rem]">
        <h6 className="!font-bold text-sm !text-black">{title}</h6>
        <p className="text-sm leading-[15px] font-normal">{subTitle}</p>
      </div>
    </div>
  );
};

export default SubMegaCategory;
