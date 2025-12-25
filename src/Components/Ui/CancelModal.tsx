import React from 'react';

interface CancelModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

export default function CancelModal({ isOpen, onClose, onConfirm }: CancelModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/40 backdrop-blur-[2px]">
      {/* Modal Container */}
      <div className="bg-white w-full max-w-[320px] rounded-[32px] p-8 shadow-2xl animate-in zoom-in duration-200">
        
        {/* X Icon Container */}
        <div className="flex justify-center mb-8">
          <div className="w-20 h-20 bg-[#F47E61] rounded-2xl flex items-center justify-center rotate-3 shadow-lg shadow-[#F47E61]/30">
            <svg 
              viewBox="0 0 24 24" 
              className="w-12 h-12 text-white stroke-[3]" 
              fill="none" 
              stroke="currentColor"
            >
              <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </div>

        {/* Text Content */}
        <h3 className="text-center text-[#1A1A1A] text-xl font-bold leading-tight px-2">
          Are you sure, you want to <span className="text-[#F47E61]">cancel</span> this appointment?
        </h3>

        {/* Action Buttons */}
        <div className="mt-10 flex items-center gap-4">
          <button 
            onClick={onClose}
            className="flex-1 py-4 text-[#F47E61] font-bold text-lg hover:bg-gray-50 rounded-2xl transition-colors"
          >
            No
          </button>
          
          <button 
            onClick={onConfirm}
            className="flex-1 py-4 bg-[#F47E61] text-white font-bold text-lg rounded-2xl shadow-lg shadow-[#F47E61]/20 hover:opacity-90 active:scale-95 transition-all"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}