import React, { useState } from 'react';
import Navbar from '../../components/Navbar/Navbar';
import Footer from '../../container/Footer/Footer';
import { FaCreditCard, FaMoneyBillAlt } from 'react-icons/fa';
import { FaCcVisa, FaCcMastercard, FaPaypal, FaCcAmex } from 'react-icons/fa';

function Payment() {
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [selectedCard, setSelectedCard] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvc, setCvc] = useState('');

  const handlePaymentMethodChange = (method) => {
    setPaymentMethod(method);
    setSelectedCard('');
    setCardNumber('');
    setExpiry('');
    setCvc('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle payment processing here
  };

  return (
    <>
      <Navbar />
      <div className="mx-4 my-8 rounded-[5px] border border-[#ccc] p-4 sm:mx-auto sm:my-[50px] sm:w-4/5 sm:max-w-[600px] sm:p-5">
        <h1 className="mb-4 text-2xl font-bold">Payment</h1>
        <div className="mb-5 flex justify-center">
          <FaCreditCard
            className={`text-[40px] mx-2.5 cursor-pointer ${paymentMethod === 'card' ? 'text-[#007bff]' : ''}`}
            onClick={() => handlePaymentMethodChange('card')}
          />
          <FaMoneyBillAlt
            className={`text-[40px] mx-2.5 cursor-pointer ${paymentMethod === 'cash' ? 'text-[#007bff]' : ''}`}
            onClick={() => handlePaymentMethodChange('cash')}
          />
        </div>
        {paymentMethod === 'card' && (
          <div className="flex flex-col items-center">
            <h2>Select Card Type:</h2>
            <div className="mb-5 flex">
              <FaCcVisa
                className={`text-[30px] mr-2.5 cursor-pointer ${selectedCard === 'visa' ? 'text-[#007bff]' : 'text-[blue]'}`}
                onClick={() => setSelectedCard('visa')}
              />
              <FaCcMastercard
                className={`text-[30px] mr-2.5 cursor-pointer ${selectedCard === 'mastercard' ? 'text-[#007bff]' : 'text-[red]'}`}
                onClick={() => setSelectedCard('mastercard')}
              />
              <FaPaypal
                className={`text-[30px] mr-2.5 cursor-pointer ${selectedCard === 'paypal' ? 'text-[#007bff]' : 'text-[orange]'}`}
                onClick={() => setSelectedCard('paypal')}
              />
              <FaCcAmex
                className={`text-[30px] mr-2.5 cursor-pointer ${selectedCard === 'amex' ? 'text-[#007bff]' : 'text-[green]'}`}
                onClick={() => setSelectedCard('amex')}
              />
            </div>
            <form onSubmit={handleSubmit} className="flex w-full max-w-[400px] flex-col">
              <label htmlFor="cardNumber" className="mb-[5px]">Card Number:</label>
              <input
                type="text"
                id="cardNumber"
                value={cardNumber}
                onChange={(e) => setCardNumber(e.target.value)}
                required
                className="mb-[15px] rounded-[5px] border border-[#ccc] p-2.5"
              />

              <label htmlFor="expiry" className="mb-[5px]">Expiry Date:</label>
              <input
                type="text"
                id="expiry"
                value={expiry}
                onChange={(e) => setExpiry(e.target.value)}
                required
                className="mb-[15px] rounded-[5px] border border-[#ccc] p-2.5"
              />

              <label htmlFor="cvc" className="mb-[5px]">CVC:</label>
              <input
                type="text"
                id="cvc"
                value={cvc}
                onChange={(e) => setCvc(e.target.value)}
                required
                className="mb-[15px] rounded-[5px] border border-[#ccc] p-2.5"
              />

              <button type="submit" className="cursor-pointer rounded-[5px] bg-[#007bff] px-5 py-2.5 text-white hover:bg-[#0056b3]">
                Payment
              </button>
            </form>
          </div>
        )}
        {paymentMethod === 'cash' && (
          <div className="text-center">
            <h2>Cash On Delivery</h2>
            <p>Please have the exact amount ready for when your order arrives.</p>
          </div>
        )}
      </div>
      <Footer />
    </>
  );
}

export default Payment;
