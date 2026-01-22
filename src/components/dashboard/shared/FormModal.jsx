import { X } from 'lucide-react';
import React, { ReactNode } from 'react';
import { FaTimes } from 'react-icons/fa';


export default function FormModal({ isOpen, onClose, title, children }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex min-h-screen items-center justify-center p-4">
        <div className="fixed inset-0 bg-black opacity-50"></div>
        <div className="relative bg-white rounded-lg shadow-xl max-w-2xl w-full">
          <div className="flex justify-between items-center p-4 border-b border-green-200 bg-green-700 rounded-t-lg flex-shrink-0">
            <h3 className="text-xl font-semibold text-white">🌾{title}</h3>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-white"
            >
              <FaTimes className="h-6 w-6" />
            </button>
          </div>
          <div className="flex-1 bg-green-50">
            {children}
          </div>
        </div>
      </div>
    </div>
    // <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
    //   <div className="bg-white rounded-xl shadow-2xl max-h-[95vh] flex flex-col">
    //     <div className="flex justify-between items-center p-4 border-b border-green-200 bg-green-700 rounded-t-xl flex-shrink-0">
    //       <h2 className="text-xl font-semibold text-white">{title}</h2>
    //       <button
    //         onClick={onClose}
    //         className="text-white hover:text-gray-200 transition-colors"
    //       >
    //         <X className="w-6 h-6" />
    //       </button>
    //     </div>
    //     <div className="flex-1 bg-green-50">
    //       {children}
    //     </div>
    //   </div>
    // </div>
  
  );
}