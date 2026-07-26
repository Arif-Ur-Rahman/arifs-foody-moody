// Form.jsx

import React, { useState } from 'react';
import ReCAPTCHA from 'react-google-recaptcha';
import { SubHeading, Reveal } from '../../components';

// The same three chefs the hero introduces and the navbar's chef megamenu
// lists. The fourth entry this used to carry existed only here, and reused
// Shef 1's photograph.
import { CHEFS as chefsList } from '../../constants/chef';

// One string for every field, so the dark card's inputs stay identical.
const LABEL = 'p__opensans mb-[5px] mt-4 block font-medium normal-case text-crimson';
const FIELD =
  'w-full rounded-[5px] border border-white/15 bg-[#1a1a1a] p-2.5 font-opensans text-base text-white placeholder:text-graymuted transition-colors duration-200 focus:border-golden focus:outline-none focus:ring-1 focus:ring-golden/60 max-[768px]:text-sm';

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
    <div className="app__bg section__padding w-full">
      <Reveal
        variant="up"
        className="mx-auto max-w-[600px] rounded-[10px] border border-golden/25 bg-richblack/95 p-[30px] py-10 shadow-[0_20px_60px_-25px_rgba(0,0,0,0.9)] max-[768px]:max-w-[90%] max-[768px]:p-5"
      >
        <SubHeading title="book your evening" />
        <h1 className="mb-2 font-cormorant text-[28px] font-bold capitalize tracking-[0.04em] text-golden sm:text-[36px]">
          Request a Chef
        </h1>

        <form onSubmit={handleSubmit}>
          <div>
            <label htmlFor="name" className={LABEL}>
              Name
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your name"
              className={FIELD}
              required
            />
          </div>
          <div>
            <label htmlFor="email" className={LABEL}>
              Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              className={FIELD}
              required
            />
          </div>
          <div>
            <label htmlFor="contactNumber" className={LABEL}>
              Contact Number
            </label>
            <input
              type="tel"
              id="contactNumber"
              name="contactNumber"
              value={formData.contactNumber}
              onChange={handleChange}
              placeholder="Enter your contact number"
              className={FIELD}
              required
            />
          </div>
          <div>
            <label htmlFor="address" className={LABEL}>
              Address
            </label>
            <input
              type="text"
              id="address"
              name="address"
              value={formData.address}
              onChange={handleChange}
              placeholder="Enter your address"
              className={FIELD}
              required
            />
          </div>
          <div>
            <label htmlFor="event" className={LABEL}>
              Event
            </label>
            <input
              type="text"
              id="event"
              name="event"
              value={formData.event}
              onChange={handleChange}
              placeholder="Enter the event details"
              className={FIELD}
              required
            />
          </div>
          <div>
            <label htmlFor="selectedChef" className={LABEL}>
              Select Chef
            </label>
            <select
              id="selectedChef"
              name="selectedChef"
              value={formData.selectedChef}
              onChange={handleChefSelect}
              className={FIELD}
              required
            >
              <option value="">Select a chef</option>
              {chefsList.map((chef) => (
                <option key={chef.id} value={chef.name}>
                  {chef.name} — {chef.speciality}
                </option>
              ))}
            </select>
            {formData.selectedChef && (
              <img
                src={chefsList.find((chef) => chef.name === formData.selectedChef)?.img}
                alt="Chef"
                className="mt-3 h-auto w-full max-w-[200px] rounded-[5px] border border-golden/25 bg-[#1a1a1a] p-2 motion-safe:animate-fade-in"
              />
            )}
          </div>
          <div>
            <label htmlFor="specialNote" className={LABEL}>
              Any Special Note
            </label>
            <textarea
              id="specialNote"
              name="specialNote"
              value={formData.specialNote}
              onChange={handleChange}
              placeholder="Enter any special note here"
              rows={4}
              className={FIELD}
            />
          </div>
          {/* Google reCAPTCHA */}
          <div className="mt-4 h-[78px] overflow-hidden">
            <div className="origin-top-left scale-[0.78] sm:scale-100">
              <ReCAPTCHA
                theme="dark"
                sitekey="6LeZAKApAAAAADIDKMBS_b0nhKqsNWLQB04fgP9a"
                onChange={(value) => setIsCaptchaVerified(value)}
              />
            </div>
          </div>
          <div>
            <button type="submit" className="btn__foody mt-4 w-full sm:w-auto">
              Submit
            </button>
          </div>
        </form>
      </Reveal>
    </div>
  );
};

export default Form;
