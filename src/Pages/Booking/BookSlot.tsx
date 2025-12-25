import { useState } from 'react';
import { ChevronRight, Star } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
const DAYS = [
  { day: '17', label: 'Sun', disabled: false},
  { day: '18', label: 'Mon', disabled: false },
  { day: '19', label: 'Tue', disabled: false },
  { day: '20', label: 'Wed', disabled: false },
  { day: '21', label: 'Thu', disabled: false },
];

const TIME_SLOTS = [
  { time: '10:00 am', available: false },
  { time: '11:00 am', available: true },
  { time: '01:30 pm', available: true },
  { time: '03:00 pm', available: true },
  { time: '07:00 pm', available: true },
  { time: '05:00 pm', available: false },
];

export default function BookingSlots() {
  const [selectedDay, setSelectedDay] = useState('20');
  const [selectedTime, setSelectedTime] = useState('01:30 pm');
  const navigate=useNavigate()

  return (
    <div className="min-h-screen bg-white pb-24 md:pb-12">
      <main className="max-w-2xl mx-auto px-6 py-12">
        <div className="flex items-center w-full justify-left md:justify-start gap-21">
            <button onClick={() => navigate(-1)} className="p-2 -ml-2 hover:bg-gray-100 rounded-full transition-colors md:hidden">
              <ArrowLeft size={24} className="text-gray-800" />
            </button>
            <h1 className="text-xl md:text-2xl font-bold text-gray-900 md:absolute md:-top-16">
              MeTime
            </h1>
          </div>   

        {/* Profile Card */}
        <div className="flex flex-col items-center mb-12">
          <div className="relative mb-4">
            <img 
              src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=400&fit=crop" 
              className="w-24 h-24 md:w-32 md:h-32 rounded-[2rem] object-cover shadow-xl border-4 border-white"
            />
            <div className="absolute -bottom-2 -right-2 bg-white px-2 py-0.5 rounded-full shadow-md flex items-center gap-1 border border-gray-50">
               
            </div>
          </div>
          <h2 className="text-2xl md:text-3xl   text-gray-900">Anna Smith</h2>
          <p className="text-gray-400 font-bold uppercase tracking-widest text-xs mt-1">Nail Designer</p>
          <div className='flex flex-row gap-1 items-center'><Star size={12} className="fill-yellow-400 text-yellow-400" /><span className="text-xs  ">5.0</span></div>
               
        </div>

        <h3 className="text-lg md:text-4xl   text-gray-900 mb-10 text-center tracking-tight">Select date & time</h3>

        {/* Day Horizontal Scroller */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-6">
            <span className="  text-lg text-gray-900">Day</span>
            <button className="flex items-center gap-1 text-gray-400 font-bold hover:text-brand-pink transition-colors">
              October <ChevronRight size={20} />
            </button>
          </div>
          <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2">
            {DAYS.map((d) => (
              <button
                key={d.day}
                disabled={d.disabled}
                onClick={() => setSelectedDay(d.day)}
                className={`flex flex-col items-center justify-center min-w-[75px] md:min-w-[90px] h-20 md:h-28 rounded-lg border-2 transition-all duration-300 ${
                  d.disabled ? 'opacity-20 border-gray-100 cursor-not-allowed' : 
                  selectedDay === d.day 
                    ? 'border-brand-pink/40 bg-brand-pink/5 text-brand-pink shadow-lg shadow-pink-100' 
                    : 'border-gray-100 text-gray-400 hover:border-brand-pink/20 hover:text-gray-600'
                }`}
              >
                <span className="text-2xl font-black mb-1">{d.day}</span>
                <span className="text-[10px] font-black uppercase tracking-tighter">{d.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Availability Grid */}
        <div className="mb-12">
          <span className=" text-lg text-gray-900 block mb-6">Availability</span>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-1">
            {TIME_SLOTS.map((slot) => (
              <button
                key={slot.time}
                disabled={!slot.available}
                onClick={() => setSelectedTime(slot.time)}
                className={`py-2 rounded-lg border-2   text-sm md:text-base transition-all duration-300 ${
                  !slot.available ? 'opacity-10 border-gray-100 bg-gray-50 cursor-not-allowed' :
                  selectedTime === slot.time 
                    ? 'border-brand-pink/40 bg-brand-pink/5 text-brand-pink shadow-md shadow-pink-50' 
                    : 'border-gray-200 text-gray-500 hover:border-brand-pink/20 hover:text-gray-600'
                }`}
              >
                {slot.time}
              </button>
            ))}
          </div>
        </div>

        {/* CTA Button */}
        <div className="fixed bottom-6 left-6 right-6 md:relative md:bottom-0 md:left-0 md:right-0">
           <button onClick={()=>navigate("/signup1")} className="w-full py-4 rounded-lg bg-brand-pink text-white   text-xl shadow-2xl shadow-pink-200 hover:scale-[1.02] active:scale-95 transition-all">
             Book
           </button>
        </div>
      </main>
    </div>
  );
}