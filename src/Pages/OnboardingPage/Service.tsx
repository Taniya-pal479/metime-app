import { useState } from 'react';
import { Stepper } from '../../Components/Ui/Stepper';
import { Modal } from '../../Components/Ui/Modal';
import nails from "../../assets/nails.png";
import eyes from "../../assets/eyes.png";
import massage from "../../assets/massage.png";
import hair from "../../assets/hair.png";
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

const SERVICES = [
  { id: 'nail', name: 'Nail', image: nails },
  { id: 'eyebrows', name: 'Eyebrows', image: eyes },
  { id: 'massage', name: 'Massage', image: massage },
  { id: 'hair', name: 'Hair', image: hair },
];

export default function ServiceSelection() {
  const navigate = useNavigate();
  // State to control the "Hey there!" login modal
  const [showLoginPrompt, setShowLoginPrompt] = useState(false);

  // Triggered when any service image is clicked
  const handleServiceClick = () => {
    setShowLoginPrompt(true);
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-6 md:p-12">
      
      {/* 1. LOGIN MODAL - Appears on top for both Mobile & Desktop */}
      <Modal 
        isOpen={showLoginPrompt} 
        onClose={() => setShowLoginPrompt(false)}
        onLogin={() => navigate('/login')}
        onCreateAccount={() => navigate('/signup')}
      />

      {/* 2. MAIN LAYOUT CONTAINER */}
      <div className="w-full max-w-6xl grid grid-cols-1 md:grid-cols-2 gap-1 items-start">
        
        {/* LEFT SIDE: Branding & Progress (Stays fixed on Desktop) */}
        <div className="flex flex-col items-center md:items-start space-y-8 md:sticky md:top-24">
          <div className="flex items-center w-full justify-left md:justify-start gap-21">
            <button onClick={() => navigate(-1)} className="p-2 -ml-2 hover:bg-gray-100 rounded-full transition-colors md:hidden">
              <ArrowLeft size={24} className="text-gray-800" />
            </button>
            <h1 className="text-xl md:text-2xl font-bold text-gray-900 md:absolute md:-top-16">
              MeTime
            </h1>
          </div>

          <div className="w-full max-w-sm text-center md:text-left space-y-6">
            

            <div className="w-full flex justify-center md:justify-start mb-1">
              <Stepper totalSteps={4} currentStep={0} />
            </div>

             <h2 className="text-2xl md:text-5xl   text-gray-900 leading-tight">
              Please, choose <br className="hidden md:block" /> 
               a service: 
            </h2>

            <p className="text-gray-500 text-lg hidden md:block">
              Select the category that best fits your needs today.
            </p>
          </div>
        </div>

        {/* RIGHT SIDE: Interactive Grid */}
        <div className="flex flex-col gap-10">
          <div className="grid grid-cols-2 gap-x-6 gap-y-10">
            {SERVICES.map((service) => (
              <button
                key={service.id}
                 onClick={() => navigate("/onboarding/needs")} 
                className="flex flex-col items-center group active:scale-95 transition-transform"
              >
                <div className="w-full aspect-square rounded-lg md:rounded-[56px] overflow-hidden mb-4 shadow-sm border border-gray-100">
                  <img
                    src={service.image}
                    alt={service.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <span className="text-lg md:text-xl font-bold text-gray-800 group-hover:text-brand-pink transition-colors">
                  {service.name}
                </span>
              </button>
            ))}
          </div>

          <div className="text-center md:text-right pt-6">
            <button 
               onClick={handleServiceClick} // Triggers the Modal instead of direct navigation
              className="text-[#FFC0B8] font-semibold text-lg hover:underline underline-offset-8"
            >
              Skip
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}