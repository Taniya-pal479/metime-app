import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function ThankYou() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-between py-1 px-6 font-sans">
      
      {/* Success Illustration */}
      <div className="flex flex-col items-center w-full mt-10">
        <div className="relative w-32 h-32 md:w-40 md:h-40 bg-[#FFE4E1] rounded-full flex items-center justify-center mb-16">
          <div className="text-red-500 transform scale-[2.5] md:scale-[3]">
            ❤️
          </div>
        </div>

        {/* Success Message */}
        <div className="text-center space-y-2 mb-16">
          <h1 className="text-lg md:text-[32px] font-semibold text-[#1A1A1A] leading-tight">
            Thank you for booking
          </h1>
          <p className="text-lg md:text-[32px] font-normal text-[#1A1A1A]">
            with <span className=" ">MeTime</span>
          </p>
        </div>

        {/* Booking Details Section */}
        <div className="w-full max-w-xs text-center space-y-1">
          <p className="text-[#3a3939] text-medium  ">Your booking details:</p>
          
          <div className="space-y-4">
            <div className="flex justify-center gap-1 text-medium   text-[#1A1A1A]">
              <span>Tuesday, 19</span>
              <span>04:30pm</span>
            </div>
            
            <div className="space-y-1">
              <p className="text-[#131313] text-medium  ">At The Gallery Salon</p>
              <p className="text-[#1A1A1A] text-medium    underline decoration-1 underline-offset-4">
                8502 Preston Rd. Inglewood
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="w-full max-w-sm flex flex-col gap-6 mt-auto">
        <button 
          onClick={() => navigate('/status')}
          className="w-full py-4 bg-[#FFC5BF] text-white   text-medium rounded-lg shadow-sm hover:opacity-90 active:scale-[0.98] transition-all mt-10"
        >
          Keep booking
        </button>
        
        <button 
          onClick={() => navigate('/home')}
          className="text-[#FFC5BF]   text-medium hover:underline underline-offset-4 transition-all mb-4 "
        >
          Main page
        </button>
      </div>
      
    </div>
  );
}