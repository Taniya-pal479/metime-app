import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, X } from 'lucide-react'; // Added X for the modal

export default function YourBookings() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'past' | 'upcoming'>('past');
  
  // 1. ADD MODAL STATE
  const [isModalOpen, setIsModalOpen] = useState(false);

  const pastBookings = [
    { salon: "Luna's Salon", professional: "Paty Sinclair", distance: "5.0 Kms", service: "Basic Manicure 1 x", date: "8 Mar 2022", price: "$30" },
    { salon: "The Gallery Salon", professional: "Anna Smith", distance: "5.0 Kms", service: "Basic Manicure 1 x + Basic Pedicure 1 x", date: "12 May 2022", price: "$65" }
  ];

  const upcomingBookings = [
    { salon: "The Gallery Salon", professional: "Anna Smith", distance: "5.0 Kms", service: "Acrylic Extensions 1 x + Gel Manicure 1 x", date: "19 Oct 2023", price: "$150" },
    { salon: "The Gallery Salon", professional: "Anna Smith", distance: "5.0 Kms", service: "Gel Pedicure 1 x", date: "31 Oct 2023", price: "$55" }
  ];

  return (
    <div className="min-h-screen bg-white p-6 md:p-12 relative">
      {/* 2. CANCEL POP-UP OVERLAY */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-6">
          <div className="bg-white w-full max-w-sm rounded-[32px] p-8 flex flex-col items-center shadow-2xl animate-in zoom-in duration-200">
            {/* Red X Icon Box */}
            <div className="w-20 h-20 bg-[#F47E61] rounded-2xl flex items-center justify-center mb-6 rotate-3">
              <X size={48} className="text-white stroke-[3px]" />
            </div>
            
            <h3 className="text-center text-xl font-bold text-gray-900 mb-8 px-4 leading-tight">
              Are you sure, you want to <span className="text-[#F47E61]">cancel</span> this appointment?
            </h3>

            <div className="flex w-full gap-4">
              <button 
                onClick={() => setIsModalOpen(false)}
                className="flex-1 py-4 text-[#F47E61] font-bold text-lg"
              >
                No
              </button>
              <button 
                onClick={() => {
                   setIsModalOpen(false);
                   // Add logic to delete booking here
                }}
                className="flex-1 py-4 bg-[#F47E61] text-white font-bold text-lg rounded-2xl shadow-lg shadow-orange-200"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="max-w-2xl mx-auto">
        {/* Header Navigation */}
          <div className="flex items-center w-full justify-left md:justify-start gap-21">
            <button onClick={() => navigate(-1)} className="p-2 -ml-2 hover:bg-gray-100 rounded-full transition-colors md:hidden">
              <ArrowLeft size={24} className="text-gray-800" />
            </button>
            <h1 className="text-xl md:text-2xl font-bold text-gray-900 md:absolute md:-top-16">
              MeTime
            </h1>
          </div>

        <h2 className="text-xl text-gray-900 tracking-tight mb-8 mt-5">Your Bookings</h2>

        {/* Tab Selection Row */}
        <div className="flex w-full border-b border-gray-100 mb-10">
          <button
            onClick={() => setActiveTab('past')}
            className={`flex-1 py-1 text-medium transition-all border-b-4 ${
              activeTab === 'past' ? 'border-brand-pink text-brand-pink' : 'border-transparent text-gray-300'
            }`}
          >
            Past
          </button>
          <button
            onClick={() => setActiveTab('upcoming')}
            className={`flex-1 py-1 text-medium transition-all border-b-4 ${
              activeTab === 'upcoming' ? 'border-brand-pink text-brand-pink' : 'border-transparent text-gray-300'
            }`}
          >
            Upcoming
          </button>
        </div>

        {/* Dynamic Content Area */}
        <div className="space-y-10">
          {activeTab === 'past' ? (
            pastBookings.map((booking, idx) => (
              <div key={idx} className="border-b border-gray-100 pb-8 last:border-0">
                <h3 className="text-lg text-gray-900 mb-1  ">{booking.salon}</h3>
                <p className="text-gray-400  ">with {booking.professional} • {booking.distance}</p>
                <p className="text-gray-500">{booking.service}</p>
                <p className="text-gray-900  ">{booking.date} • {booking.price}</p>
              </div>
            ))
          ) : (
            upcomingBookings.map((booking, idx) => (
              <div key={idx} className="border-b border-gray-100 pb-8 last:border-0">
                <h3 className="text-lg text-gray-900 mb-1  ">{booking.salon}</h3>
                <p className="text-gray-400  ">with {booking.professional} • {booking.distance}</p>
                <p className="text-gray-500">{booking.service}</p>
                <p className="text-gray-900  ">{booking.date} • {booking.price}</p>
                {/* 3. TRIGGER MODAL ON CLICK */}
                <button 
                  onClick={() => setIsModalOpen(true)}
                  className="text-[#F47E61]   text-medium mt-2 hover:underline underline-offset-4"
                >
                  Cancel
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}