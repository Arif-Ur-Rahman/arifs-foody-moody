import React, { useState } from "react";
import Navbar from "../Navbar/Navbar";
import { Footer } from "../../container";
import { AiOutlineClose } from "react-icons/ai"; // Import the close icon from react-icons
import ReCAPTCHA from "react-google-recaptcha"; // Import ReCAPTCHA component

const Subscriptions = () => {
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    contact: "",
    address: "",
  });
  const [selectedPlan, setSelectedPlan] = useState("");
  const [planPrice, setPlanPrice] = useState(0);
  const [recaptchaToken, setRecaptchaToken] = useState("");

  const handleSubscribeClick = (plan, price) => {
    setSelectedPlan(plan);
    setPlanPrice(price);
    setShowForm(true);
  };

  const handleCloseForm = () => {
    setShowForm(false);
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleRecaptchaChange = (token) => {
    setRecaptchaToken(token);
  };

  const handleSubmitForm = (event) => {
    event.preventDefault();
    // Form submission logic here, including sending data to server or API
    console.log("Form data:", formData);
    console.log("Selected Plan:", selectedPlan);
    console.log("Plan Price:", planPrice);
    console.log("ReCAPTCHA Token:", recaptchaToken);
    // Reset form and state after submission
    setFormData({
      name: "",
      email: "",
      contact: "",
      address: "",
    });
    setSelectedPlan("");
    setPlanPrice(0);
    setRecaptchaToken("");
    setShowForm(false);

    alert("Thanks for subscribing! We will get back to you soon.");
  };

  return (
    <>
      <Navbar />

      <div className="bg-[#333333] p-4 sm:p-5">
        <h1 className="text-center text-[24px] text-white sm:text-[34px]">We Have 3 Subscription systems</h1>

        <section className="text-white">
          <div className="mx-auto mb-[30px] flex w-full flex-wrap justify-center gap-x-10">
            <div className="relative mb-5 mt-5 flex w-full max-w-[330px] flex-[0_1_330px] flex-col items-stretch rounded-[10px] border border-[rgba(255,255,255,0.4)] bg-[rgba(255,255,255,0.08)] text-center text-white transition-[border-color,background] duration-300 hover:border-[rgba(255,255,255,1)] hover:bg-[rgba(255,255,255,0.18)]">
              <h3 className="relative my-2 p-6 text-[28px] font-normal after:absolute after:bottom-0 after:left-[35%] after:h-[2px] after:w-[30%] after:bg-[red] after:content-['']">Basic</h3>
              <div className="relative pt-[18px] text-5xl font-normal">
                <span className="align-super text-[26px]">$</span>9.90
              </div>
              <p className="mx-auto px-5 py-[14px] text-base">Become Our Regular Client</p>
              <ul className="mx-[30px] list-none px-0 py-[30px] text-left text-xl">
                <li className="leading-[1.4]"><span className="mr-[14px] inline-block align-middle">✓</span>Order Anytime</li>
                <li className="leading-[1.4]"><span className="mr-[14px] inline-block align-middle">✓</span>Multiple Food Order</li>
                <li className="leading-[1.4]"><span className="mr-[14px] inline-block align-middle">✓</span>Food-Order for Occasion</li>
              </ul>
              <button
                className="mx-5 mb-5 mt-auto flex-none cursor-pointer rounded-[5px] border-none bg-[#f15f2a] px-5 py-4 font-bold text-white transition-colors duration-300 hover:bg-[#f04c10] hover:text-white focus:bg-[#f04c10] focus:text-white focus:outline-none"
                onClick={() => handleSubscribeClick("Basic", 9.9)}
              >
                Subscribe
              </button>
            </div>

            <div className="relative mb-5 mt-5 flex w-full max-w-[330px] flex-[0_1_330px] flex-col items-stretch rounded-[10px] border border-[rgba(255,255,255,0.4)] bg-[rgba(255,255,255,0.08)] text-center text-white transition-[border-color,background] duration-300 hover:border-[rgba(255,255,255,1)] hover:bg-[rgba(255,255,255,0.18)]">
              <h3 className="relative my-2 p-6 text-[28px] font-normal after:absolute after:bottom-0 after:left-[35%] after:h-[2px] after:w-[30%] after:bg-[red] after:content-['']">Standard</h3>
              <div className="relative pt-[18px] text-5xl font-normal">
                <span className="align-super text-[26px]">$</span>29.90
              </div>
              <p className="mx-auto px-5 py-[14px] text-base">Become Our Standard Client</p>
              <ul className="mx-[30px] list-none px-0 py-[30px] text-left text-xl">
                <li className="leading-[1.4]"><span className="mr-[14px] inline-block align-middle">✓</span>Order Anytime</li>
                <li className="leading-[1.4]"><span className="mr-[14px] inline-block align-middle">✓</span>Multiple Food Order</li>
                <li className="leading-[1.4]"><span className="mr-[14px] inline-block align-middle">✓</span>Food-Order for Occasion</li>
                <li className="leading-[1.4]"><span className="mr-[14px] inline-block align-middle">✓</span>Birthday/Anniversary Gift</li>
                <li className="leading-[1.4]"><span className="mr-[14px] inline-block align-middle">✓</span>7 Days Order Bonus</li>
              </ul>
              <button
                className="mx-5 mb-5 mt-auto flex-none cursor-pointer rounded-[5px] border-none bg-[#f15f2a] px-5 py-4 font-bold text-white transition-colors duration-300 hover:bg-[#f04c10] hover:text-white focus:bg-[#f04c10] focus:text-white focus:outline-none"
                onClick={() => handleSubscribeClick("Standard", 29.9)}
              >
                Subscribe
              </button>
            </div>

            <div className="relative mb-5 mt-5 flex w-full max-w-[330px] flex-[0_1_330px] flex-col items-stretch rounded-[10px] border border-[rgba(255,255,255,0.4)] bg-[rgba(255,255,255,0.08)] text-center text-white transition-[border-color,background] duration-300 hover:border-[rgba(255,255,255,1)] hover:bg-[rgba(255,255,255,0.18)]">
              <h3 className="relative my-2 p-6 text-[28px] font-normal after:absolute after:bottom-0 after:left-[35%] after:h-[2px] after:w-[30%] after:bg-[red] after:content-['']">Premium</h3>
              <div className="relative pt-[18px] text-5xl font-normal">
                <span className="align-super text-[26px]">$</span>59.90
              </div>
              <p className="mx-auto px-5 py-[14px] text-base">Gigantic business solution</p>
              <ul className="mx-[30px] list-none px-0 py-[30px] text-left text-xl">
                <li className="leading-[1.4]"><span className="mr-[14px] inline-block align-middle">✓</span>Order Anytime</li>
                <li className="leading-[1.4]"><span className="mr-[14px] inline-block align-middle">✓</span>Multiple Food Order</li>
                <li className="leading-[1.4]"><span className="mr-[14px] inline-block align-middle">✓</span>Food-Order for Occasion</li>
                <li className="leading-[1.4]"><span className="mr-[14px] inline-block align-middle">✓</span>Birthday/Anniversary Gift</li>
                <li className="leading-[1.4]"><span className="mr-[14px] inline-block align-middle">✓</span>7 Days Order Bonus</li>
                <li className="leading-[1.4]"><span className="mr-[14px] inline-block align-middle">✓</span>Food of The Day</li>
                <li className="leading-[1.4]"><span className="mr-[14px] inline-block align-middle">✓</span>Chef-At-Home Service</li>
              </ul>
              <button
                className="mx-5 mb-5 mt-auto flex-none cursor-pointer rounded-[5px] border-none bg-[#f15f2a] px-5 py-4 font-bold text-white transition-colors duration-300 hover:bg-[#f04c10] hover:text-white focus:bg-[#f04c10] focus:text-white focus:outline-none"
                onClick={() => handleSubscribeClick("Premium", 59.9)}
              >
                Subscribe
              </button>
            </div>
          </div>
        </section>
      </div>

      {showForm && (
        <div className="fixed inset-0 z-[1000] flex items-center justify-center overflow-y-auto bg-[rgba(0,0,0,0.5)] pb-10">
          <div className="relative mx-auto mt-[50px] w-full max-w-[450px] rounded-[10px] bg-white p-[15px] text-center shadow-[0_2px_5px_rgba(0,0,0,0.1)]">
            <AiOutlineClose className="absolute right-2.5 top-2.5 cursor-pointer text-[24px] text-[#333]" onClick={handleCloseForm} />
            <h2 className="mb-[5px] text-[28px] text-[#f15f2a]">Subscription Form</h2>
            <p>Selected Plan: {selectedPlan}</p>
            <p>Plan Price: ${planPrice}</p>
            <form onSubmit={handleSubmitForm}>
              <label htmlFor="name" className="mb-[5px] block text-left text-[#333]">Name:</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="mb-2.5 w-full rounded-[5px] border border-[#ccc] p-2 leading-[0.5]"
              />

              <label htmlFor="email" className="mb-[5px] block text-left text-[#333]">Email:</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="mb-2.5 w-full rounded-[5px] border border-[#ccc] p-2 leading-[0.5]"
              />

              <label htmlFor="contact" className="mb-[5px] block text-left text-[#333]">Contact:</label>
              <input
                type="tel"
                id="contact"
                name="contact"
                value={formData.contact}
                onChange={handleChange}
                required
                className="mb-2.5 w-full rounded-[5px] border border-[#ccc] p-2 leading-[0.5]"
              />

              <label htmlFor="address" className="mb-[5px] block text-left text-[#333]">Address:</label>
              <textarea
                id="address"
                name="address"
                value={formData.address}
                onChange={handleChange}
                required
                className="mb-2.5 w-full rounded-[5px] border border-[#ccc] p-2 leading-[0.5]"
              />

              <div className="mb-2.5 h-[78px] overflow-hidden">
                <div className="origin-top-left scale-[0.78] sm:scale-100">
                  <ReCAPTCHA
                    sitekey="6LeZAKApAAAAADIDKMBS_b0nhKqsNWLQB04fgP9a"
                    onChange={handleRecaptchaChange}
                  />
                </div>
              </div>
              <button
                type="submit"
                className="w-full cursor-pointer rounded-[5px] border-none bg-[#f15f2a] px-5 py-[5px] text-base font-bold text-white transition-colors duration-300 hover:bg-[#f04c10]"
              >
                Submit
              </button>
            </form>
          </div>
        </div>
      )}

      <Footer />
    </>
  );
};

export default Subscriptions;
