// Form.jsx

import React, { useState } from 'react';
import ReCAPTCHA from 'react-google-recaptcha';
import Shef1Image from '../../assets/Shef1.png';
import Shef2Image from '../../assets/Shef2.png';
import Shef3Image from '../../assets/Shef3.png';

const chefsList = [
  { name: 'Mr. Shef 1', image: Shef1Image },
  { name: 'Mr. Shef 2', image: Shef2Image },
  { name: 'Mr. Shef 3', image: Shef3Image },
  { name: 'Mr. Shef 4', image: Shef1Image },
];

const Form = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    contactNumber: '',
    address: '',
    event: '',
    selectedChef: '',
    specialNote: '',
  });
  const [isCaptchaVerified, setIsCaptchaVerified] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isCaptchaVerified) {
      alert('Please verify the reCAPTCHA.');
      return;
    }
    // Your submit logic here, like sending formData to the server
    console.log('Form submitted:', formData);
  };

  const handleChefSelect = (e) => {
    const selectedChefName = e.target.value;
    setFormData((prevData) => ({
      ...prevData,
      selectedChef: selectedChefName,
    }));
  };

  return (
    <div className="mx-auto max-w-[600px] rounded-[10px] bg-white p-[30px] py-10 shadow-[0_0_10px_rgba(0,0,0,0.1)] max-[768px]:max-w-[90%] max-[768px]:p-5">
        <h1 className="mb-2 text-xl font-bold text-[#333] sm:text-2xl">Request a Chef</h1>
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="name" className="mb-[5px] mt-4 block font-medium text-[#333]">
            Name
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter your name"
            className="w-full rounded-[5px] border border-[#ccc] p-2.5 text-base max-[768px]:text-sm"
            required
          />
        </div>
        <div>
          <label htmlFor="email" className="mb-[5px] mt-4 block font-medium text-[#333]">
            Email
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter your email"
            className="w-full rounded-[5px] border border-[#ccc] p-2.5 text-base max-[768px]:text-sm"
            required
          />
        </div>
        <div>
          <label htmlFor="contactNumber" className="mb-[5px] mt-4 block font-medium text-[#333]">
            Contact Number
          </label>
          <input
            type="tel"
            id="contactNumber"
            name="contactNumber"
            value={formData.contactNumber}
            onChange={handleChange}
            placeholder="Enter your contact number"
            className="w-full rounded-[5px] border border-[#ccc] p-2.5 text-base max-[768px]:text-sm"
            required
          />
        </div>
        <div>
          <label htmlFor="address" className="mb-[5px] mt-4 block font-medium text-[#333]">
            Address
          </label>
          <input
            type="text"
            id="address"
            name="address"
            value={formData.address}
            onChange={handleChange}
            placeholder="Enter your address"
            className="w-full rounded-[5px] border border-[#ccc] p-2.5 text-base max-[768px]:text-sm"
            required
          />
        </div>
        <div>
          <label htmlFor="event" className="mb-[5px] mt-4 block font-medium text-[#333]">
            Event
          </label>
          <input
            type="text"
            id="event"
            name="event"
            value={formData.event}
            onChange={handleChange}
            placeholder="Enter the event details"
            className="w-full rounded-[5px] border border-[#ccc] p-2.5 text-base max-[768px]:text-sm"
            required
          />
        </div>
        <div>
          <label htmlFor="selectedChef" className="mb-[5px] mt-4 block font-medium text-[#333]">
            Select Chef
          </label>
          <select
            id="selectedChef"
            name="selectedChef"
            value={formData.selectedChef}
            onChange={handleChefSelect}
            className="w-full rounded-[5px] border border-[#ccc] p-2.5 text-base max-[768px]:text-sm"
            required
          >
            <option value="">Select a chef</option>
            {chefsList.map((chef, index) => (
              <option key={index} value={chef.name}>
                {chef.name}
              </option>
            ))}
          </select>
          {formData.selectedChef && (
            <img src={chefsList.find((chef) => chef.name === formData.selectedChef)?.image} alt="Chef" className="mt-3 h-auto w-full max-w-[200px] rounded-[5px]" />
          )}
        </div>
        <div>
          <label htmlFor="specialNote" className="mb-[5px] mt-4 block font-medium text-[#333]">
            Any Special Note
          </label>
          <textarea
            id="specialNote"
            name="specialNote"
            value={formData.specialNote}
            onChange={handleChange}
            placeholder="Enter any special note here"
            rows={4}
            className="w-full rounded-[5px] border border-[#ccc] p-2.5 text-base max-[768px]:text-sm"
          />
        </div>
        {/* Google reCAPTCHA */}
        <div className="h-[78px] overflow-hidden">
          <div className="origin-top-left scale-[0.78] sm:scale-100">
            <ReCAPTCHA
              sitekey="6LeZAKApAAAAADIDKMBS_b0nhKqsNWLQB04fgP9a"
              onChange={(value) => setIsCaptchaVerified(value)}
            />
          </div>
        </div>
        <div>
          <button type="submit" className="mt-4 w-full cursor-pointer rounded-[5px] border-none bg-[#f15f2a] px-5 py-2.5 font-bold text-white transition-colors duration-300 hover:bg-[#f04c10] sm:w-auto">
            Submit
          </button>
        </div>
      </form>
    </div>
  );
};

export default Form;
