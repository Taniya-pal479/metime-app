import React from 'react';
import stylistImg from "../../assets/stylist_banner.png"; // Replace with your actual image path

export default function HeroBanner() {
  const banners = [
    {
      id: 1,
      title: "Find the best hair stylist for you.",
      image: stylistImg,
      bgColor: "bg-black/40",
    },
    {
      id: 2,
      title: "New summer styles available now.",
      image: stylistImg, // Replace with different image if available
      bgColor: "bg-blue-900/40",
    },
    {
      id: 3,
      title: "Book your facial treatment today.",
      image: stylistImg, // Replace with different image if available
      bgColor: "bg-purple-900/40",
    },
  ];

  return (
    <div className="w-full py-4">
      {/* Scrollable Container */}
      <div className="flex overflow-x-auto gap-4 px-6 no-scrollbar snap-x snap-mandatory">
        {banners.map((banner) => (
          <div 
            key={banner.id}
            className="relative min-w-[85%] md:min-w-[400px] aspect-[16/10] rounded-3xl overflow-hidden snap-center shadow-md flex-shrink-0"
          >
            {/* Background Image */}
            <img 
              src={banner.image} 
              alt="Banner" 
              className="absolute inset-0 w-full h-full object-cover"
            />
            
            {/* Dark Overlay to make text readable */}
            <div className={`absolute inset-0 ${banner.bgColor} transition-opacity`} />

            {/* Content */}
            <div className="relative h-full flex items-center p-8">
              <h2 className="text-white text-3xl md:text-4xl font-bold leading-tight max-w-[200px]">
                {banner.title}
              </h2>
            </div>
          </div>
        ))}
      </div>

      {/* Optional: Simple dot indicators */}
      <div className="flex justify-center gap-1.5 mt-4">
        <div className="w-6 h-1.5 rounded-full bg-[#FFC0B8]" />
        <div className="w-1.5 h-1.5 rounded-full bg-gray-200" />
        <div className="w-1.5 h-1.5 rounded-full bg-gray-200" />
      </div>
    </div>
  );
}