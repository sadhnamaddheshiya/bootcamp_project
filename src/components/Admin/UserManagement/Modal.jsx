import React from "react";
import { X } from "lucide-react";
function Modal({ children, onClose }) {
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl shadow-lg w-full max-w-3xl max-h-[90vh] overflow-y-auto p-5 relative">
         <button
          onClick={onClose}
          className="absolute top-9 right-5 text-gray-500 hover:text-gray-700"
        >
          <X />
        </button>
        {children}
      </div>
    </div>
  );
}
export default Modal;
