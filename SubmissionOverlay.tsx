
import React from 'react';

interface SubmissionOverlayProps {
  message: string;
  percent: number;
}

const SubmissionOverlay: React.FC<SubmissionOverlayProps> = ({ message, percent }) => {
  return (
    <div className="fixed inset-0 bg-stone-900/90 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
      <div className="bg-white max-w-md w-full rounded-3xl p-8 shadow-2xl text-center">
        <div className="mb-6 relative">
          <div className="w-20 h-20 bg-stone-100 rounded-2xl flex items-center justify-center text-stone-900 text-3xl mx-auto">
            <i className="fas fa-cloud-upload-alt animate-bounce"></i>
          </div>
        </div>
        
        <h3 className="font-display text-2xl font-bold mb-2">Sending Files</h3>
        <p className="text-stone-500 mb-8">{message}</p>

        <div className="w-full bg-stone-100 h-2 rounded-full overflow-hidden mb-2">
          <div 
            className="bg-stone-900 h-full transition-all duration-300 ease-out"
            style={{ width: `${percent}%` }}
          />
        </div>
        <div className="flex justify-between text-[10px] font-bold text-stone-400 uppercase tracking-widest">
          <span>Uploading</span>
          <span>{percent}%</span>
        </div>

        <p className="mt-8 text-stone-400 text-xs italic">
          Please keep this window open until the upload is finished.
        </p>
      </div>
    </div>
  );
};

export default SubmissionOverlay;
