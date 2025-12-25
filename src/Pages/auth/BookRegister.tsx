import { useNavigate } from 'react-router-dom';
import { ArrowLeft,Eye, EyeOff } from 'lucide-react';
import { Button } from '../../Components/Ui/Buttons';
import { useState } from 'react';

export default function Register() {
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-6 md:p-12">
      {/* Split-Screen Container */}
      <div className="w-full max-w-6xl grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        
        {/* LEFT SIDE: Branding (Desktop Only) */}
        <div className="hidden md:flex flex-col space-y-8">
           <h1 className="text-2xl font-bold text-gray-900 absolute top-12 left-12">MeTime</h1>
           <div className="max-w-md">
             <h2 className="text-6xl font-extrabold text-gray-900 leading-tight mb-6">
               Join <span className="text-brand-pink">MeTime</span> today!
             </h2>
             <p className="text-xl text-gray-500 leading-relaxed">
               Create an account to start booking the best beauty and wellness services in your area.
             </p>
           </div>
        </div>

        {/* RIGHT SIDE: Register Form */}
        <div className="w-full max-w-md mx-auto flex flex-col md:bg-gray-50 md:p-10 md:rounded-[3rem] md:shadow-xl">
          {/* Header */}
          <header className="flex items-center mb-8">
            <button onClick={() => navigate(-1)} className="p-2 -ml-2 md:hidden">
              <ArrowLeft size={24} />
            </button>
            <h1 className="flex-1 text-center font-bold text-xl md:hidden">MeTime</h1>
          </header>

          <div className="flex-1 space-y-6">
            <h2 className="text-4xl font-bold text-gray-900 mb-2">Sign up</h2>
            
            {/* Form Fields */}
            <div className="space-y-4">
              <div>
                <label className="block text-gray-400 mb-2 ml-1">Full Name</label>
                <input 
                  type="text" 
                  placeholder="Enter your full name"
                  className="w-full p-4 border border-gray-200 rounded-2xl focus:outline-none focus:border-brand-pink transition-colors"
                />
              </div>

              <div>
                <label className="block text-gray-400 mb-2 ml-1">Email</label>
                <input 
                  type="email" 
                  placeholder="Enter your email"
                  className="w-full p-4 border border-gray-200 rounded-2xl focus:outline-none focus:border-brand-pink transition-colors"
                />
              </div>

              <div className="relative">
  <input 
    type={showPassword ? "text" : "password"} 
    placeholder="Enter your password"
    className="w-full p-4 border border-gray-200 rounded-2xl focus:outline-none focus:border-brand-pink transition-colors pr-12"
  />
  <div 
    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 cursor-pointer p-1"
    onClick={() => setShowPassword(!showPassword)}
  >
    {/* If showPassword is true, it uses Eye. If false, it uses EyeOff */}
    {showPassword ? <Eye size={20} /> : <EyeOff size={20} />}
  </div>
</div>

              <div>
                <label className="block text-gray-400 mb-2 ml-1">Phone Number</label>
                <div className="flex gap-3">
                  <div className="flex items-center gap-2 p-4 border border-gray-200 rounded-2xl bg-white shrink-0">
                    <span>+55</span>
                    <ArrowLeft size={16} className="-rotate-90 text-gray-400" />
                  </div>
                  <input 
                    type="tel" 
                    placeholder="47 9 9991 5060"
                    className="flex-1 p-4 border border-gray-200 rounded-2xl focus:outline-none focus:border-brand-pink transition-colors"
                  />
                </div>
              </div>
            </div>

            <div className="pt-4">
              <Button variant="primary" onClick={() => navigate('/checkout')}>
                Register
              </Button>
            </div>

            <div className="text-center space-y-4 pt-4">
              <p className="text-gray-500">Already have an account?</p>
              <button 
                onClick={() => navigate('/login1')}
                className="w-full py-4 border-2 border-gray-100 rounded-2xl font-bold text-gray-400 hover:bg-gray-100 transition-colors"
              >
                Log In
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}