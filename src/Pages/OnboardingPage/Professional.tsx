import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Star } from 'lucide-react';
import { Stepper } from '../../Components/Ui/Stepper';

const PROFESSIONALS = [
  { id: 1, name: 'Anna Smith', role: 'Nail designer', rating: 5.0, image: 'https://plus.unsplash.com/premium_photo-1689568126014-06fea9d5d341?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8cHJvZmlsZXxlbnwwfHwwfHx8MA%3D%3D' },
  { id: 2, name: 'Jordan Mcmiller', role: 'Nail designer', rating: 4.9, image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
  { id: 3, name: 'Paty Sinclair', role: 'Nail designer', rating: 4.9, image: 'https://plus.unsplash.com/premium_photo-1690407617542-2f210cf20d7e?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
];

export default function Professional() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-6 md:p-12">
      <div className="w-full max-w-7xl grid grid-cols-1 md:grid-cols-2 gap-1 items-start">
        
        {/* LEFT SIDE: Branding & Progress */}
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
              <Stepper totalSteps={4} currentStep={2} />
            </div>

            <h2 className="text-2xl md:text-5xl text-gray-900 leading-tight">
              Choose a  professional <br className="hidden md:block" /> 
              & see available slots
            </h2>
          </div>
        </div>

        {/* RIGHT SIDE: Stretched Professional Rows */}
        <div className="flex flex-col w-full space-y-4">
          <div className="flex flex-col w-full border-t border-gray-100">
            {PROFESSIONALS.map((pro) => (
              <button
                key={pro.id}
                onClick={() => navigate("/book")}
                className="flex items-center justify-between w-full p-2 border-b border-gray-100 hover:bg-pink-50/30 transition-colors group"
              >
                <div className="flex items-center gap-6">
                  <div className="w-20 h-20 rounded-2xl overflow-hidden shadow-sm">
                    <img src={pro.image} alt={pro.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="text-left">
                    <h3 className="text-m font-medium text-gray">{pro.name}</h3>
                    <p className="text-gray-500">{pro.role}</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-2 bg-white px-3 py-1 rounded-full shadow-sm border border-gray-50">
                  <Star className="text-yellow-400 fill-yellow-400" size={18} />
                  <span className="font-bold text-gray-800">{pro.rating.toFixed(1)}</span>
                </div>
              </button>
            ))}
          </div>

          {/* Footer Link */}
          <div className="pt-8 text-center">
            <button 
              onClick={() => navigate("/prefrence")}
              className="text-brand-pink   text-lg hover:underline underline-offset-8 decoration-2"
            >
              I don't have a preference
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}