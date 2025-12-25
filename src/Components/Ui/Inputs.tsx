import type { InputHTMLAttributes, ReactNode } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  icon?: ReactNode;
}

export const Input = ({ label, icon, className = '', ...props }: InputProps) => {
  return (
    <div className="flex flex-col gap-2 w-full">
      {label && <label className="text-sm font-medium text-gray-700 ml-1">{label}</label>}
      <div className="relative">
        {icon && (
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
            {icon}
          </span>
        )}
        <input 
          className={`w-full bg-gray-50 border border-gray-100 p-4 rounded-2xl 
            focus:outline-none focus:ring-2 focus:ring-[#FFC0B8]/30 transition-all
            ${icon ? 'pl-12' : 'pl-4'} ${className}`}
          {...props} 
        />
      </div>
    </div>
  );
};