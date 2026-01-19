
import React from 'react';
import { AppMode } from '../types';

interface ModeSelectionProps {
  onSelect: (mode: AppMode) => void;
}

const ModeSelection: React.FC<ModeSelectionProps> = ({ onSelect }) => {
  return (
    <div className="max-w-4xl mx-auto py-12 px-4">
      <div className="text-center mb-16">
        <h1 className="font-display text-5xl font-bold mb-4 text-stone-900">Choose Your Project Type</h1>
        <p className="text-stone-500 text-lg max-w-xl mx-auto">
          Whether it's a single masterpiece or a semester's worth of knowledge, we have the perfect binding for you.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        <button 
          onClick={() => onSelect(AppMode.STANDARD)}
          className="bg-white border-2 border-stone-200 p-8 rounded-3xl text-left hover:border-stone-900 transition-all group hover:shadow-xl hover:-translate-y-1"
        >
          <div className="w-14 h-14 bg-stone-100 rounded-2xl flex items-center justify-center text-2xl text-stone-900 mb-6 group-hover:bg-stone-900 group-hover:text-white transition-colors">
            <i className="fas fa-book-open"></i>
          </div>
          <h2 className="text-2xl font-bold mb-2 text-stone-900">One Book</h2>
          <p className="text-stone-500 mb-6">
            Perfect for short stories, pamphlets, or single novels. Upload multiple files to create one unified volume.
          </p>
          <div className="flex items-center text-stone-900 font-semibold group-hover:translate-x-2 transition-transform">
            Get Started <i className="fas fa-arrow-right ml-2 text-sm"></i>
          </div>
        </button>

        <button 
          onClick={() => onSelect(AppMode.STUDENT)}
          className="bg-stone-900 border-2 border-stone-900 p-8 rounded-3xl text-left hover:bg-stone-800 transition-all group hover:shadow-xl hover:-translate-y-1"
        >
          <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center text-2xl text-white mb-6">
            <i className="fas fa-graduation-cap"></i>
          </div>
          <h2 className="text-2xl font-bold mb-2 text-white">The Student</h2>
          <p className="text-stone-400 mb-6">
            Designed for the semester. Upload your syllabus and organize readings by week. Save up to 40% with volume printing.
          </p>
          <div className="flex items-center text-white font-semibold group-hover:translate-x-2 transition-transform">
            Start Semester Prep <i className="fas fa-arrow-right ml-2 text-sm"></i>
          </div>
        </button>
      </div>

      <div className="mt-16 bg-blue-50 border border-blue-100 rounded-2xl p-6 flex items-start space-x-4">
        <div className="text-blue-600 mt-1">
          <i className="fas fa-info-circle text-xl"></i>
        </div>
        <div>
          <h3 className="font-bold text-blue-900">Volume Discount Policy</h3>
          <p className="text-blue-800/80 text-sm">
            We honor continuous volume discounts for student orders from the same syllabus. If your professor uploads readings later, you can add them to your order and keep your discount bucket!
          </p>
        </div>
      </div>
    </div>
  );
};

export default ModeSelection;
