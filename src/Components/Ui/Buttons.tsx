import type { ButtonHTMLAttributes, ReactNode } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'outline';
}

export const Button = ({ children, variant = 'primary', className = '', ...props }: ButtonProps) => {
  const baseStyles = "w-full py-3 rounded-2xl font-semibold transition-all active:scale-[0.98]";
  
  const variants = {
    primary: "bg-[#FFC0B8] text-white shadow-sm hover:bg-[#ffada3]",
    secondary: "bg-gray-100 text-gray-800 flex items-center justify-center gap-2",
    outline: "border-2 border-[#FFC0B8] text-[#FFC0B8]"
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${className}`} 
      {...props}
    >
      {children}
    </button>
  );
};