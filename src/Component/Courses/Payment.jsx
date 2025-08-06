

import React from "react";
import { useNavigate } from "react-router-dom";

const Payment = () => {
  const navigate = useNavigate();

  const handlePayment = () => {
 
    setTimeout(() => {
      alert("🎉 Payment Successful!");
      navigate("/"); 
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-[#111] text-white px-6 py-12">
      <div className="max-w-xl mx-auto bg-[#1c1c1e] p-8 rounded-xl shadow-lg">
        <h1 className="text-3xl font-bold mb-6 text-center">
          💳 Payment Details
        </h1>

        <div className="space-y-4">
          <div>
            <label className="block mb-1 text-sm text-gray-400">
              Cardholder Name
            </label>
            <input
              type="text"
              placeholder="John Doe"
              className="w-full p-3 rounded bg-gray-800 text-white outline-none"
            />
          </div>

          <div>
            <label className="block mb-1 text-sm text-gray-400">
              Card Number
            </label>
            <input
              type="text"
              placeholder="1234 5678 9012 3456"
              className="w-full p-3 rounded bg-gray-800 text-white outline-none"
            />
          </div>

          <div className="flex gap-4">
            <div className="flex-1">
              <label className="block mb-1 text-sm text-gray-400">
                Expiry Date
              </label>
              <input
                type="text"
                placeholder="MM/YY"
                className="w-full p-3 rounded bg-gray-800 text-white outline-none"
              />
            </div>
            <div className="flex-1">
              <label className="block mb-1 text-sm text-gray-400">CVV</label>
              <input
                type="text"
                placeholder="123"
                className="w-full p-3 rounded bg-gray-800 text-white outline-none"
              />
            </div>
          </div>
        </div>

        <button
          onClick={handlePayment}
          className="mt-8 w-full bg-green-600 hover:bg-green-700 py-3 rounded font-semibold transition"
        >
          Pay Now
        </button>
      </div>
    </div>
  );
};

export default Payment;
