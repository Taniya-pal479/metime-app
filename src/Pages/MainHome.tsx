import { useState } from 'react';
import { Search, Menu, Home, Calendar, User, Settings, Bell, Heart, X } from 'lucide-react';
import banner from "../assets/banner.png";
import hair from "../assets/hair.png";
import massage from "../assets/massage.png";
import nail4 from "../assets/sectionImg/nail4.png";
import { useNavigate } from 'react-router-dom';

const CATEGORIES = ["Recommended", "Packages", "Professionals", "Nails", "Hair", "Massage"];

const SERVICES = [
  { id: 1, title: 'Haircut', time: '45 mins', price: 90, image: hair },
  { id: 2, title: 'Massage', time: '60 mins', price: 60, image: massage },
  { id: 3, title: 'Pedicure', time: '40 mins', price: 45, image: nail4 },
  { id: 4, title: 'Facial', time: '30 mins', price: 55, image: 'https://media.istockphoto.com/id/921797424/photo/woman-in-mask-on-face-in-spa-beauty-salon.jpg?s=612x612&w=0&k=20&c=gGSPZOjIS2wcwQyOcjANOKpRVU0KR_iEDbRACnAoIXA=' },
];

// NEW: Banner Data
const BANNERS = [
  { id: 1, title: 'Find the best hair stylist for you.', image: banner },
  { id: 2, title: 'Relaxing spa packages starting at $50.', image: massage },
  { id: 3, title: 'Professional nail care and design.', image: nail4 },
];

export default function MainHome() {
  const [activeCategory, setActiveCategory] = useState("Recommended");
  const [isSidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white">
      {/* 1. TOP NAVIGATION BAR */}
      <header className="fixed top-0 left-0 right-0 h-16 bg-white border-b border-gray-100 flex items-center justify-between px-4 z-50">
        <div className="flex items-center gap-4">
          <h1 className="text-xl font-bold text-gray-900">MeTime</h1>
        </div>
        <div className="flex items-center gap-2 md:gap-4">
          <button className="p-2 hover:bg-gray-100 rounded-full relative">
            <Bell size={22} />
            <span className="absolute top-2 right-2 w-2 h-2 bg-brand-pink rounded-full border-2 border-white"></span>
          </button>
          <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-brand-pink/20 flex items-center justify-center text-brand-pink font-bold">C</div>
        </div>
      </header>

      {/* 2. SIDEBAR */}
      <aside className={`fixed left-0 top-0 bottom-0 w-64 bg-white border-r border-gray-100 p-4 z-[60] transition-transform duration-300 ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex justify-end mb-4">
          <button onClick={() => setSidebarOpen(false)}><X size={24} /></button>
        </div>
        <nav className="space-y-2">
          <SidebarItem icon={<Home size={22} />} label="Home" active />
          <SidebarItem icon={<Calendar size={22} />} label="Bookings" />
          <SidebarItem icon={<Heart size={22} />} label="Favorites" />
          <hr className="my-4 border-gray-50" />
          <SidebarItem icon={<User size={22} />} label="Profile" />
          <SidebarItem icon={<Settings size={22} />} label="Settings" />
        </nav>
      </aside>

      {/* 3. MAIN CONTENT AREA */}
      <main className="pt-20 pb-10 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="mb-6 flex items-center gap-4">
          <button onClick={() => setSidebarOpen(true)} className="p-2 -ml-2 hover:bg-gray-100 rounded-xl transition-colors">
            <Menu size={28} className="text-gray-900" />
          </button>
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
            Hello, <span className="text-brand-pink">Carol</span>
          </h2>
        </div>

        {/* SEARCH BAR */}
        <div className="relative mb-8 max-w-2xl">
          <div className="relative group">
            <input 
              type="text" 
              placeholder="Search for services or professionals..." 
              className="w-full bg-gray-50 border border-gray-200 py-3 pl-12 pr-4 rounded-2xl focus:outline-none focus:border-brand-pink focus:bg-white transition-all shadow-sm"
            />
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-brand-pink" size={20} />
          </div>
        </div>

        {/* UPDATED: Horizontal Scrollable Hero Banner */}
        <div className="relative mb-10 -mx-4 px-4 md:mx-0 md:px-0">
          <div className="flex overflow-x-auto gap-4 no-scrollbar snap-x snap-mandatory">
            {BANNERS.map((b) => (
              <div 
                key={b.id}
                className="relative shrink-0 w-[85%] md:w-full h-48 md:h-80 rounded-2xl md:rounded-[3rem] overflow-hidden snap-center group cursor-pointer shadow-lg"
              >
                <img 
                  src={b.image} 
                  alt={b.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-transparent flex items-center p-6 md:p-16">
                  <h3 className="text-white text-2xl md:text-5xl font-extrabold max-w-[250px] md:max-w-lg leading-tight">
                    {b.title}
                  </h3>
                </div>
              </div>
            ))}
          </div>
          
          {/* Scroll Indicators (Optional) */}
          <div className="flex justify-center gap-1.5 mt-4 md:hidden">
            <div className="w-6 h-1 bg-brand-pink rounded-full"></div>
            <div className="w-1.5 h-1 bg-gray-200 rounded-full"></div>
            <div className="w-1.5 h-1 bg-gray-200 rounded-full"></div>
          </div>
        </div>

        {/* Categories */}
        <div className="flex gap-3 overflow-x-auto no-scrollbar pb-6 mb-8 border-b border-gray-50">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-2 rounded-lg font-semibold whitespace-nowrap transition-all border ${
                activeCategory === cat 
                ? "bg-brand-pink text-white border-brand-pink shadow-md" 
                : "bg-white text-gray-500 border-gray-200 hover:border-brand-pink"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Services */}
        <section className="mb-10">
          <div className="flex items-center justify-between mb-6">
            <h4 className="text-xl font-bold text-gray-900">Services</h4>
            <button className="text-brand-pink text-sm font-bold hover:underline">View All</button>
          </div>

          <div className="flex gap-5 overflow-x-auto no-scrollbar pb-4 -mx-2 px-2">
            {SERVICES.map((service) => (
              <div key={service.id} className="group cursor-pointer shrink-0 w-[180px] md:w-[220px]">
                <div className="aspect-square rounded-lg overflow-hidden mb-3 relative shadow-sm border border-gray-100">
                  <img 
                    onClick={() => navigate("/details")} 
                    src={service.image} 
                    alt={service.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                  />
                </div>
                <div className="px-1">
                  <h5 className="font-bold text-gray-800 text-sm md:text-base truncate">{service.title}</h5>
                  <div className="flex justify-between items-center mt-1">
                    <p className="text-gray-400 text-[10px] md:text-xs font-medium">⏱ {service.time}</p>
                    <div className="text-xs font-black text-gray-900">${service.price}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

interface SidebarItemProps {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
}

function SidebarItem({ icon, label, active = false }:SidebarItemProps) {
  return (
    <button className={`w-full flex items-center gap-4 p-3 rounded-2xl transition-all ${
      active 
        ? "bg-brand-pink/10 text-brand-pink font-bold" 
        : "text-gray-500 hover:bg-gray-50 hover:text-gray-900"
    }`}>
      {icon}
      <span>{label}</span>
    </button>
  );
}