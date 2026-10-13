import React from 'react';
import { X, AlertCircle } from 'lucide-react';

const HiringModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Dark Overlay (Backdrop) */}
      <div 
        className="fixed inset-0 bg-black/50 backdrop-blur-sm transition-opacity" 
        onClick={onClose}
      ></div>

      {/* Modal Content */}
      <div className="relative bg-white rounded-lg shadow-xl w-full max-w-md transform transition-all scale-100">
        
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-100">
          <h3 className="text-lg font-semibold text-gray-900">Application Status</h3>
          <button
            onClick={onClose}
            aria-label="Close"
            className="text-gray-400 hover:text-gray-500 transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Body */}
        <div className="p-6">
          <div className="flex items-start gap-4">
            <div className="bg-brand-50 p-2 rounded-full">
              <AlertCircle className="text-brand-primary" size={24} />
            </div>
            <div>
              <p className="text-gray-600 leading-relaxed">
                This opening is closed. Please check back later, or email your resume for future opportunities.
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex justify-end p-4 border-t border-gray-100 bg-gray-50 rounded-b-lg">
          <button 
            onClick={onClose}
            className="px-4 py-2 bg-brand-primary text-white text-sm font-medium rounded hover:bg-brand-hover transition-colors shadow-sm"
          >
            Understood
          </button>
        </div>

      </div>
    </div>
  );
};

export default HiringModal;