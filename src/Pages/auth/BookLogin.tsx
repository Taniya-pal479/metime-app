import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, ChevronDown } from 'lucide-react';

export default function Login() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white flex flex-col items-center p-6">
      <div className="w-full max-w-md">
        
        {/* Header: Reduced top margin from mt-12 to mt-4 */}
        <header className="flex items-center justify-between mt-4 mb-10">
          <button onClick={() => navigate(-1)} className="p-2 -ml-2 md:hidden">
            <ArrowLeft className="w-6 h-6 text-black" />
          </button>
          <h1 className="text-xl font-bold text-black mr-8">MeTime</h1>
          <div className="w-6" /> {/* Spacer for centering */}
        </header>

        <div className="space-y-2 mb-8">
          <h2 className="text-4xl font-bold text-[#0A1D37]">Log in</h2>
          <p className="text-gray-400 text-lg leading-tight">
            Please confirm your country code <br /> and enter your phone number.
          </p>
        </div>

        {/* Input Group: Reduced internal padding from p-5 to p-3.5 */}
        <div className="space-y-4">
          {/* Country Selector */}
          <div className="flex items-center justify-between border border-gray-100 rounded-2xl p-3.5 shadow-sm cursor-pointer">
            <div className="flex items-center gap-4">
              <span className="font-bold text-black">BR</span>
              <span className="text-black font-medium">Brazil</span>
            </div>
            <ChevronDown className="w-5 h-5 text-gray-400" />
          </div>

          {/* Phone Input */}
          <div className="flex items-center border border-gray-100 rounded-2xl p-3.5 shadow-sm">
            <span className="text-gray-400 font-medium px-2 border-r border-gray-100">
              +55
            </span>
            <input 
              type="tel" 
              placeholder="00 0 0000 0000"
              className="flex-1 ml-4 outline-none text-gray-400 placeholder:text-gray-300"
            />
          </div>
        </div>

        {/* Action Button */}
        <button onClick={()=>navigate("/verify1")} className="w-full mt-12 bg-[#FFC0B8] text-white font-bold py-2 rounded-lg shadow-sm active:scale-[0.98] transition-transform">
          Continue
        </button>
      </div>
    </div>
  );
}