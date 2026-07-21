import React from "react";

const FoodDetailsModal = ({ name, details, closeModal }) => {
  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-[rgba(0,0,0,0.5)]">
      <div className="relative w-full max-w-[600px] rounded-lg bg-white p-5 shadow-[0_2px_5px_rgba(0,0,0,0.2)]">
        <span className="absolute right-2.5 top-2.5 cursor-pointer text-2xl text-[#555]" onClick={closeModal}>
          &times;
        </span>
        <h2>{name}</h2>
        <p>{details}</p>
      </div>
    </div>
  );
};

export default FoodDetailsModal;