interface ServiceCardProps {
  image: string;
  name: string;
  duration: string;
  price: number;
}

export const ServiceCard = ({ image, name, duration, price }: ServiceCardProps) => {
  return (
    <div className="min-w-[160px] bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100 p-2">
      {/* Image Container */}
      <div className="h-24 w-full rounded-2xl overflow-hidden">
        <img 
          src={image} 
          alt={name} 
          className="w-full h-full object-cover"
        />
      </div>

      {/* Content */}
      <div className="mt-3 px-1 pb-2">
        <h3 className="font-bold text-brand-dark text-sm">{name}</h3>
        
        <div className="flex items-center gap-1 mt-1 text-gray-400">
          <span className="text-[10px]">🕒 {duration}</span>
        </div>

        <div className="mt-2 font-bold text-brand-dark">
          ${price}
        </div>
      </div>
    </div>
  );
};