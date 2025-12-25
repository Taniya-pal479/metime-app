import { ChevronRight } from 'lucide-react'; // Optional: npm install lucide-react

interface ServiceRowProps {
  image: string;
  title: string;
  price: number;
  isSelected?: boolean;
  onClick: () => void;
}

export const ServiceRow = ({ image, title, price, isSelected, onClick }: ServiceRowProps) => {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center p-4 transition-all duration-300 ${
        isSelected ? 'bg-[#FFC0B8]/10' : 'bg-transparent'
      }`}
    >
      {/* Service Image */}
      <img 
        src={image} 
        alt={title} 
        className="w-16 h-16 rounded-2xl object-cover shadow-sm" 
      />
      
      {/* Info */}
      <div className="ml-4 flex flex-col items-start flex-1">
        <h3 className="font-semibold text-gray-800 text-lg">{title}</h3>
        <span className="text-gray-400 font-medium">${price}</span>
      </div>

      {/* Arrow Icon */}
      <ChevronRight className={`text-gray-400 ${isSelected ? 'text-brand-pink' : ''}`} size={24} />
    </button>
  );
};