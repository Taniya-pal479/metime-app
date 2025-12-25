import { useNavigate } from "react-router-dom";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLogin: () => void;
  onCreateAccount: () => void;
}

export const Modal = ({ isOpen, onClose, onLogin, onCreateAccount }: ModalProps) => {
    const navigate=useNavigate()
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
      {/* Dark Overlay */}
      <div 
        className="absolute inset-0 bg-black/40 backdrop-blur-sm" 
        onClick={onClose} 
      />

      {/* Modal Content */}
      <div className="relative bg-white w-full max-w-sm md:max-w-lg rounded-[40px] p-10 flex flex-col items-center text-center shadow-2xl animate-in fade-in zoom-in duration-300">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">Hey there!</h2>
        <p className="text-gray-500 text-lg mb-10 leading-relaxed">
          Before schedule, please enter your account or create one!
        </p>

        <div className="w-full space-y-4">
          <button 
            onClick={onLogin}
            className="w-full bg-[#FFC0B8] text-white py-4 rounded-2xl font-bold text-lg hover:bg-[#ffada3] transition-colors shadow-md"
          >
            Log In
          </button>
          
          <button 
            onClick={()=>navigate("/signup")}
            className="w-full text-[#FFC0B8] font-bold text-lg hover:underline py-2"
          >
            Create Account
          </button>
        </div>
      </div>
    </div>
  );
};