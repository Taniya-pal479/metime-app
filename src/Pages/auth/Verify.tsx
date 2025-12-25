import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function EnterCode() {
  const navigate = useNavigate();
  const [timer, setTimer] = useState(13);
  const [otp, setOtp] = useState(['', '', '', '', '']);
  
  // Use 'any' or '(HTMLInputElement | null)[]' to prevent ref type errors
  const inputs = useRef<any>([]);

  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (timer > 0) {
      interval = setInterval(() => setTimer(prev => prev - 1), 1000);
    }
    return () => clearInterval(interval);
  }, [timer]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>, index: number) => {
    const value = e.target.value;
    if (!/^\d*$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value.substring(value.length - 1);
    setOtp(newOtp);

    if (value && index < 4) {
      inputs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>, index: number) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputs.current[index - 1]?.focus();
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col items-center p-6 md:p-12">
      <div className="w-full max-w-md flex flex-col">
        
        {/* Responsive Header */}
        <header className="relative flex items-center justify-center mt-2 mb-12 w-full">
          <button 
            onClick={() => navigate(-1)} 
            className="absolute left-0 p-2 -ml-2 md:hidden hover:bg-gray-100 rounded-full transition-colors"
          >
            <ArrowLeft className="w-6 h-6 text-black" />
          </button>
          <h1 className="text-xl font-bold text-black tracking-tight">MeTime</h1>
        </header>

        {/* Text Section */}
        <div className="space-y-2 mb-10">
          <h2 className="text-4xl font-bold text-[#0A1D37] tracking-tight">Enter code</h2>
          <div className="text-[#A0A0A0] text-lg leading-snug">
            <p>We've sent an SMS with an activation</p>
            <p>code to your phone</p>
            <p className="text-black font-bold mt-1">+55 47 9 9991 5060</p>
          </div>
        </div>

        {/* OTP Input Section - FIXED REF */}
        <div className="flex justify-between items-center gap-3 mb-10 w-full">
          {otp.map((digit, index) => (
            <input
              key={index}
              ref={(el) => { inputs.current[index] = el; }} // THE FIX
              type="text"
              inputMode="numeric"
              maxLength={1}
              value={digit}
              onChange={(e) => handleChange(e, index)}
              onKeyDown={(e) => handleKeyDown(e, index)}
              className="flex-1 w-full aspect-square text-center text-2xl font-bold border border-gray-200 rounded-full focus:border-[#FFC5BF] focus:ring-2 focus:ring-[#FFC5BF]/20 outline-none transition-all"
            />
          ))}
        </div>

        {/* Resend Timer */}
        <div className="flex justify-center items-center gap-2 mb-12">
          <button 
            className={`font-bold ${timer === 0 ? 'text-[#FFC5BF]' : 'text-gray-300'}`} 
            disabled={timer > 0}
          >
            Send code again
          </button>
          <span className="font-bold text-black min-w-[50px]">
            00:{timer < 10 ? `0${timer}` : timer}
          </span>
        </div>

        {/* Verify Button */}
        <button 
          onClick={() => navigate('/checkout')} 
          className="w-full bg-[#FFC5BF] text-white font-bold py-2 rounded-lg shadow-lg shadow-[#FFC5BF]/20 hover:brightness-95 transition-all active:scale-[0.98]"
        >
          Verify
        </button>
      </div>
    </div>
  );
}