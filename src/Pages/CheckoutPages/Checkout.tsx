import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, X, ChevronRight, Apple } from 'lucide-react';
import { Stepper } from '../../Components/Ui/Stepper';
import masterCard from "../../assets/masterCard.png";
import card from "../../assets/card.png"
import papal from "../../assets/papal.png"
import cash from "../../assets/cash.png"

export default function Checkout() {
  const navigate = useNavigate();
  const [isPopupOpen, setIsPopupOpen] = useState(false);

  const appointmentDetails = [
    { label: "Date", value: "Tuesday, 19", time: "04:30pm" },
    { label: "Service", value: "Basic pedicure with Paty" },
    { label: "Location", value: "8502 Preston Rd. Inglewood", underline: true },
    { label: "Payment", value: "**** 2345", isCard: true, clickable: true },
    { label: "Total", value: "$35", isPrice: true },
  ];

  const paymentMethods = [
    { name: 'Apple Pay', icon: <Apple className="w-6 h-6" />, type: 'icon' },
    { name: 'PayPal', icon:papal, type: 'img' },
    { name: 'Cash', icon: cash, type: 'img' },
    { name: '7236 xxxx xxxx 2345',icon:card, subText: 'Remove', type: 'img' },
  ];

  return (
    <div className="relative min-h-screen bg-white flex flex-col items-center p-6 overflow-hidden">
      <div className="w-full max-w-md flex flex-col">
        {/* Header and Progress remains the same... */}
        <header className="relative flex items-center justify-center mt-2 mb-6 w-full">
          <button onClick={() => navigate(-1)} className="absolute left-0 p-2 md:hidden"><ArrowLeft /></button>
          <h1 className="text-xl font-bold">Checkout</h1>
        </header>

          <div className="w-full max-w-sm text-center md:text-left space-y-6">
                    <div className="w-full flex justify-center md:justify-center mb-1">
                       <Stepper totalSteps={4} currentStep={3} />
                     </div>
         
                     <h2 className="text-xl md:text-3xl text-gray-800 leading-tight mb-3">
                      Please check the details and confirm your appointment
                     </h2>
                   </div>



        {/* Details List */}
        <div className="space-y-8 pt-10 border-t border-gray-50">
          {appointmentDetails.map((item, index) => (
            <div 
              key={index} 
              className={`flex justify-between items-start mb-2 ${item.clickable ? 'cursor-pointer active:opacity-60' : ''}`}
              onClick={() => item.clickable && setIsPopupOpen(true)}
            >
              <span className="text-gray-400 text-lg">{item.label}</span>
              <div className="flex flex-col items-end">
                <div className="flex items-center ">
                  {item.isCard && <img src={masterCard} className="w-8" alt="card" />}
                  <span className={`text-[#0A1D37]   text-medium ${item.underline ? 'underline' : ''}`}>
                    {item.value}
                  </span>
                </div>
                {item.time && <span className="text-[#0A1D37] ">{item.time}</span>}
              </div>
            </div>
          ))}
        </div>

        <button onClick={()=>navigate("/thanku")}className="w-full bg-[#FFC0B8] text-white font-bold py-4 rounded-lg mt-16 text-xl mt-40">Book</button>
      </div>

      {/* BOTTOM POPUP OVERLAY */}
      {isPopupOpen && (
        <>
          {/* Dark Overlay Background */}
          <div 
            className="fixed inset-0 bg-black/40 z-40 transition-opacity"
            onClick={() => setIsPopupOpen(false)}
          />
          
          {/* Bottom Sheet Content */}
          <div className="fixed bottom-0 left-0 right-0 bg-white rounded-t-[32px] z-50 p-6 animate-slide-up">
            <div className="flex items-center mb-6">
              <button onClick={() => setIsPopupOpen(false)} className="p-1"><X className="w-6 h-6" /></button>
              <h3 className="text-xl font-bold ml-4 text-[#0A1D37]">Add payment method</h3>
            </div>

           <div className="divide-y divide-gray-100">
  {paymentMethods.map((method, idx) => (
    <div key={idx} className="flex items-center justify-between py-4 cursor-pointer active:bg-gray-50">
      <div className="flex items-center gap-4">
        <div className="w-10 flex justify-center">
          {method.type === 'icon' && method.icon}
          {method.type === 'img' && <img src={method.icon as string} className="w-6" />}
          {method.type === 'text' && <span className="text-xl">{method.icon}</span>}
          {method.type === 'card' && <div className="w-8 h-5 border border-gray-400 rounded-sm" />}
        </div>
        <span onClick={() => navigate("/addcard")} className="text-[#0A1D37] font-semibold">
          {method.name}
        </span>
      </div>

      {method.subText ? (
        /* 2. Apply the onClick here */
        <span 
          
          className="text-red-400 font-semibold hover:text-red-600 transition-colors p-2 -mr-2 cursor-pointer"
        >
          {method.subText}
        </span>
      ) : (
        <ChevronRight className="text-gray-300" />
      )}
    </div>
  ))}
</div>
          </div>
        </>
      )}
    </div>
  );
}