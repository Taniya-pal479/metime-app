import { useNavigate } from 'react-router-dom';
import { ArrowLeft, ChevronRight } from 'lucide-react';
import { Stepper } from '../../Components/Ui/Stepper';
import nail1 from "../../assets/sectionImg/nail1.png"
import nail2 from "../../assets/sectionImg/nail2.png"
import nail3 from "../../assets/sectionImg/nail3.png"
import nail4 from "../../assets/sectionImg/nail4.png"
import nail5 from "../../assets/sectionImg/nail5.png"
const NEED_OPTIONS = [
  { id: 1, title: 'Basic Manicure', price: 30, image: nail1 },
  { id: 2, title: 'Basic Pedicure', price: 35, image:  nail2 },
  { id: 3, title: 'Gel Manicure', price: 50, image: nail3 },
  { id: 4, title: 'Gel Pedicure', price: 55, image: nail4 },
  { id: 5, title: 'Acrylic Extensions', price: 100, image:  nail5 },
];

export default function Needs() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-6 md:p-12">
      <div className="w-full max-w-7xl grid grid-cols-1 md:grid-cols-2 gap-1 items-start">
        
        {/* LEFT SIDE: Branding & Progress (Consistent with Professional Page) */}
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
              <Stepper totalSteps={4} currentStep={1} />
            </div>

            <h2 className="text-2xl md:text-5xl text-gray-900 leading-tight mb-3">
              Now, choose one <br className="hidden md:block" /> 
               that fits your needs 
            </h2>
          </div>
        </div>

        {/* RIGHT SIDE: Stretched Service Rows */}
        <div className="flex flex-col w-full border-t border-gray-100">
          {NEED_OPTIONS.map((item) => (
            <button
              key={item.id}
              onClick={() => navigate('/onboarding/professional')}
              // isSelected effect from image_bdcf43.png (item id 2)
              className={`flex items-center justify-between w-full p-2 border-b border-gray-100 transition-all group ${
                item.id === 2 ? 'bg-brand-pink/5' : 'hover:bg-gray-50'
              }`}
            >
              <div className="flex items-center gap-6">
                <div className="w-20 h-20 rounded-2xl overflow-hidden shadow-sm border border-gray-100">
                  <img 
                    src={item.image} 
                    alt={item.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                  />
                </div>
                <div className="text-left">
                  <h3 className="text-medium font-semibold text-gray-900">{item.title}</h3>
                  <p className="text-gray-500 font-medium">${item.price}</p>
                </div>
              </div>
              
              <div className={`p-2 rounded-full transition-transform group-hover:translate-x-1 text-gray-800 hover:text-black-300 `}>
                <ChevronRight size={28} />
              </div>
            </button>
          ))}
        </div>

      </div>
    </div>
  );
}