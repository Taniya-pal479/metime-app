import { Button } from '../../Components/Ui/Buttons';
import welcome from "../../assets/welcome.png";
import { useNavigate } from 'react-router-dom';

export default function Welcome() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white flex flex-col items-center p-6 md:p-12">
      <div className="w-full max-w-md md:max-w-6xl flex flex-col items-center">
        
        {/* 1. Logo */}
        <header className="mb-8 md:mb-12">
          <h1 className="text-xl md:text-2xl font-bold text-black">
            MeTime
          </h1>
        </header>

        {/* 2. Main Layout Grid */}
        <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
          
          {/* LEFT SIDE: Illustration */}
          <div className="relative flex justify-center items-center order-1">
            {/* Background Shape - Isolated in this relative container */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[60%] bg-[#FFC0B8]/20 rounded-full md:rounded-[100px] z-0" />
            
            <div className="relative z-10 w-full max-w-[350px] md:max-w-md lg:max-w-lg aspect-square">
              <img 
                src={welcome} 
                alt="Welcome Illustration" 
                className="w-full h-full object-contain scale-110 md:scale-100" 
              />
            </div>
          </div>

          {/* RIGHT SIDE: Content - Elevated Z-index to ensure clicks/hovers work */}
          <div className="relative z-20 flex flex-col items-center md:items-start text-center md:text-left order-2 space-y-6">
            <div className="space-y-4">
              <h2 className="text-xl md:text-5xl font-bold text-grey-900 leading-tight">
                Welcome to <br /> 
                The Gallery Salon!
              </h2>
              <p className="text-gray-500 text-base md:text-xl max-w-sm mx-auto md:mx-0">
                Follow the steps to schedule your next appointment with us.
              </p>
            </div>

            {/* Action Buttons: Row on mobile, Start button first on Desktop */}
<div className="w-full flex flex-row items-center justify-between md:justify-start gap-4 pt-8">
  
  {/* Skip Button - Using standard Tailwind colors */}
  <button 
    type="button"
    className="order-1 md:order-2 px-8 py-2 text-rose-400 font-semibold text-medium rounded-lg transition-colors duration-200 hover:bg-rose-200 hover:text-white cursor-pointer"
   
  >
    Skip
  </button>
  
  {/* Start Button Container */}
  <div className="order-2 md:order-1 flex-1 md:flex-none md:w-48 ">
          <button 
                type="button"
                className="order-2 md:order-1 flex-1 md:flex-none md:w-48 px-9 py-3 bg-rose-300 text-white font-bold text-lg rounded-lg shadow-sm hover:borger-2 hover:border-rose-300 hover:text-rose-300 hover:bg-white transition-all duration-200 cursor-pointer"
                onClick={() => navigate("/onboarding/service")}
              >
      Start
    </button>
  </div>

</div>
            
            <p className="text-gray-400 text-sm hidden md:block pt-4">
              Already have an account? <span onClick={()=>navigate("/login")} className="text-brand-pink font-bold cursor-pointer hover:underline">Log in</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}