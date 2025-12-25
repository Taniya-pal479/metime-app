interface BadgeProps {
  children: string;
  isActive?: boolean;
  onClick?: () => void;
}

export const Badge = ({ children, isActive = false, onClick }: BadgeProps) => {
  return (
    <button
      onClick={onClick}
      className={`px-6 py-2 rounded-full text-sm font-medium transition-all whitespace-nowrap
        ${isActive 
          ? "bg-[#FFC0B8] text-white shadow-md" 
          : "bg-white border border-gray-200 text-gray-500 hover:border-[#FFC0B8]/50"
        }`}
    >
      {children}
    </button>
  );
};