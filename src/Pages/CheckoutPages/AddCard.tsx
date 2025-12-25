import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import mastercard from "../../assets/mastercard.png"; // Use your mastercard logo asset

export default function AddCard() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white flex flex-col items-center p-6">
      <div className="w-full max-w-md flex flex-col">
        
        {/* Header - Matching previous screens */}
        <header className="relative flex items-center justify-center mt-2 mb-10 w-full">
          <button 
            onClick={() => navigate(-1)} 
            className="absolute left-0 p-2 -ml-2 md:hidden"
          >
            <ArrowLeft className="w-6 h-6 text-black" />
          </button>
          <h1 className="text-xl font-bold text-black">MeTime</h1>
        </header>

        {/* Title */}
        <h2 className="text-4xl font-bold text-[#0A1D37] mb-8">Add Card</h2>

        {/* Form Section */}
        <div className="space-y-6">
          
          {/* Cardholder Name */}
          <div className="space-y-2">
            <label className="text-gray-400 font-medium ml-1">Cardholder name</label>
            <input 
              type="text"
              placeholder="Jannet Klein"
              className="w-full border border-gray-200 rounded-2xl p-4 outline-none focus:border-green-400 transition-colors text-[#0A1D37] font-medium"
            />
          </div>

          {/* Card Number - With Mastercard Icon */}
          <div className="space-y-2">
            <label className="text-gray-400 font-medium ml-1">Card number</label>
            <div className="relative flex items-center">
              <input 
                type="text"
                placeholder="7236 xxxx xxxx 2345"
                className="w-full border  border-gray-200 focus:border-green-400 rounded-2xl p-4 pr-16 outline-none text-[#0A1D37] font-medium"
              />
              <img 
                src={mastercard} 
                alt="Mastercard" 
                className="absolute right-4 w-10 object-contain"
              />
            </div>
          </div>

          {/* Expiry and CVV Row */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-gray-400 font-medium ml-1">Exp. Date</label>
              <input 
                type="text"
                placeholder="MM/YY"
                className="w-full border border-gray-200 rounded-2xl p-4 outline-none focus:border-green-400 transition-colors text-[#0A1D37] font-medium"
              />
            </div>
            <div className="space-y-2">
              <label className="text-gray-400 font-medium ml-1">CVV</label>
              <input 
                type="password"
                placeholder="123"
                maxLength={3}
                className="w-full border border-gray-200 rounded-2xl p-4 outline-none focus:border-green-400 transition-colors text-[#0A1D37] font-medium"
              />
            </div>
          </div>
        </div>

        {/* Bottom Button - Responsive Margin */}
        <div className="mt-auto pt-20 mb-4">
          <button className="w-full bg-[#FFC0B8] text-white font-bold py-4 rounded-2xl shadow-sm active:scale-[0.98] transition-transform text-lg">
            Add Card
          </button>
        </div>

      </div>
    </div>
  );
}