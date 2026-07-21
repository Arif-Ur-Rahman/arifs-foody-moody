import React, { useState } from "react";
import Banner from "../../../assets/Food_Image/special_day_Gift.jpg";
import Navbar from "../../Navbar/Navbar";
import Footer from "../../../container/Footer/Footer";

function Gift() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    dob: "",
    contactNumber: "",
    address: "",
    anniversaryDate: "",
    specialGift: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Add your form submission logic here
    alert("Form submitted successfully!");
  };

  const field =
    "mb-4 w-full rounded-[5px] border border-[#ccc] p-2.5 text-base";
  const label = "mb-[5px] block font-medium text-[#333]";

  return (
    <>
      <div className="mx-auto bg-white shadow-[0px_4px_8px_rgba(0,0,0,0.1)]">
        <Navbar />
        <div className="mb-5">
          <img src={Banner} alt="Special Day Banner" className="w-full" />
        </div>
        <h1 className="mb-2.5 px-4 text-center text-[22px] text-[#333] sm:text-[28px]">Special Day Gift</h1>
        <p className="mb-5 px-4 text-center text-base text-[#666]">
          Select a special date in a year to receive your auto gift!
        </p>
        <form className="mx-auto w-full max-w-[600px] px-4 pb-10 sm:px-6" onSubmit={handleSubmit}>
          <label htmlFor="name" className={label}>Name:</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            className={field}
            onChange={handleChange}
            required
          />
          <label htmlFor="email" className={label}>Email:</label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            className={field}
            onChange={handleChange}
            required
          />
          <label htmlFor="dob" className={label}>Date of Birth:</label>
          <input
            type="date"
            id="dob"
            name="dob"
            value={formData.dob}
            className={field}
            onChange={handleChange}
            required
          />
          <label htmlFor="contactNumber" className={label}>Contact Number:</label>
          <input
            type="tel"
            id="contactNumber"
            name="contactNumber"
            value={formData.contactNumber}
            className={field}
            onChange={handleChange}
            required
          />
          <label htmlFor="address" className={label}>Address:</label>
          <textarea
            id="address"
            name="address"
            value={formData.address}
            className={field}
            onChange={handleChange}
            required
          />
          <label htmlFor="anniversaryDate" className={label}>Anniversary Date:</label>
          <input
            type="date"
            id="anniversaryDate"
            name="anniversaryDate"
            value={formData.anniversaryDate}
            className={field}
            onChange={handleChange}
            required
          />
          <label htmlFor="specialGift" className={label}>Select Special Gift:</label>
          <select
            id="specialGift"
            name="specialGift"
            value={formData.specialGift}
            onChange={handleChange}
            required
            className={field}
          >
            <option value="">Select</option>
            <option value="Anniversary Gift">Anniversary Gift</option>
            <option value="Birthday Gift">Birthday Gift</option>
          </select>
          <button type="submit" className="w-full cursor-pointer rounded-[5px] border-none bg-[#f15f2a] px-5 py-2.5 font-bold text-white transition-colors duration-300 hover:bg-[#f04c10] sm:w-auto">Submit</button>
        </form>
        <Footer />
      </div>
    </>
  );
}

export default Gift;
