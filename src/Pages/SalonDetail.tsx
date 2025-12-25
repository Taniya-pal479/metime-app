import { ArrowLeft, Phone, MessageSquare, MapPin, Share2, Star, Edit3 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../Components/Ui/Buttons';

export default function SalonDetail() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white pb-10">
      {/* 1. HERO SECTION */}
      <div className="relative h-[40vh] md:h-[60vh] w-full overflow-hidden">
        <img 
          src="https://appointible.com/wp-content/uploads/2022/12/beauty-salon-owner-smiling-1024x683.png.webp" 
          alt="The Gallery Salon" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
        
        <div className="absolute top-6 left-6 md:top-10 md:left-12 flex items-center gap-4">
          <button 
            onClick={() => navigate(-1)} 
            className="p-3 bg-white/20 backdrop-blur-md rounded-full text-white hover:bg-white/40 transition-colors"
          >
            <ArrowLeft size={24} />
          </button>
          <span className="text-white font-bold text-xl md:hidden">MeTime</span>
        </div>

        <div className="absolute bottom-8 left-6 md:bottom-16 md:left-24 text-white">
          <h1 className="text-4xl md:text-7xl font-black mb-2 text-white">The Gallery Salon</h1>
          <div className="flex items-center gap-3 text-lg opacity-90">
            <MapPin size={20} className="text-brand-pink" />
            <span>8502 Preston Rd. Inglewood</span>
            <span className="mx-2">•</span>
            <span className="font-bold text-brand-pink">$$</span>
          </div>
        </div>
      </div>

      {/* 2. CONTENT AREA */}
      <div className="max-w-5xl mx-auto px-4 md:px-12 py-4">
        <div className="space-y-12">
          
          {/* Quick Action Buttons */}
          <div className="grid grid-cols-4 gap-4 max-w-2xl mb-3 mx-auto md:mx-0">
            <ActionButton icon={<Phone />} label="Call" />
            <ActionButton icon={<MessageSquare />} label="Message" />
            <ActionButton icon={<MapPin />} label="Directions" />
            <ActionButton icon={<Share2 />} label="Share" />
          </div>

          {/* Compact Coupon Row */}
          <div className="flex flex-row gap-3 w-full overflow-x-auto no-scrollbar py-2 mb-3">
            <Coupon discount="10% off" desc="use code FREE10" />
            <Coupon discount="30% off" desc="on Debit Card" />
          </div>

          {/* Reviews Section */}
          <section className="bg-gray-50 p-6 md:p-10 rounded-[2.5rem] space-y-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div>
                <h3 className="text-lg text-gray-900">Customer reviews</h3>
                <div className="flex items-center gap-3 mt-2">
                  <span className="text-medium   text-gray-900">4.8 out of 5</span>
                  <div>
                    
                    <p className="text-gray-400 text-xs mt-1">27 global ratings</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Star Progress Bars with Transparent Grey Background */}
            <div className="max-w-2xl space-y-3">
              <RatingRow stars={5} percent={80} />
              <RatingRow stars={4} percent={10} />
              <RatingRow stars={3} percent={5} />
              <RatingRow stars={2} percent={5} />
              <RatingRow stars={1} percent={0} />
            </div>

            {/* Primary Action at the bottom */}
            <div className="pt-4">
              <button
              
                className="w-full md:w-auto flex items-center justify-center gap-2 px-12 py-4 rounded-lg shadow-lg border-2 border-gray-500"
                onClick={() => console.log("Open Review Modal")}
              >
                <Edit3 size={18} />
                Write a review
              </button>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

// Sub-components
function ActionButton({ icon, label }: { icon: any, label: string }) {
  return (
    <button className="flex flex-col items-center gap-2 group">
      <div className="w-14 h-14 flex items-center justify-center bg-gray-50 rounded-2xl group-hover:bg-brand-pink group-hover:text-white transition-all">
        {icon}
      </div>
      <span className="text-xs font-bold text-gray-500 group-hover:text-gray-900">{label}</span>
    </button>
  );
}

function Coupon({ discount, desc }: { discount: string, desc: string }) {
  return (
    <div className="flex items-center gap-2 px-4 py-2 border border-gray-100 bg-white rounded-full shadow-sm shrink-0">
      <span className="text-xs font-bold text-gray-900">{discount}</span>
      <span className="w-1 h-1 bg-gray-300 rounded-full" />
      <span className="text-[10px] font-normal text-gray-500 whitespace-nowrap">{desc}</span>
    </div>
  );
}

// Updated RatingRow with transparent grey background for the track
function RatingRow({ stars, percent }: { stars: number, percent: number }) {
  return (
    <div className="flex items-center gap-4">
      <div className="flex gap-1 w-20">
        {[...Array(5)].map((_, i) => (
          <Star key={i} size={14} className={i < stars ? "fill-yellow-400 text-yellow-400" : "text-gray-200"} />
        ))}
      </div>
      {/* Track with transparent grey background */}
      
      <span className="text-xs font-bold text-gray-400 w-8">{percent}%</span>
    </div>
  );
}