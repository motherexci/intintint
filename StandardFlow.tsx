
import React, { useState } from 'react';
import { PrintOrder, UploadedFile } from '../types';
import FileUpload from './FileUpload';

interface StandardFlowProps {
  order: PrintOrder;
  setOrder: (updates: Partial<PrintOrder>) => void;
}

const StandardFlow: React.FC<StandardFlowProps> = ({ order, setOrder }) => {
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleContentUpload = (newFiles: UploadedFile[]) => {
    setOrder({ contentFiles: [...order.contentFiles, ...newFiles] });
  };

  const handleInstructionsUpload = (files: UploadedFile[]) => {
    setOrder({ instructionsFile: files[0] });
  };

  const removeContent = (id: string) => {
    setOrder({ contentFiles: order.contentFiles.filter(f => f.id !== id) });
  };

  const removeInstructions = () => {
    setOrder({ instructionsFile: undefined });
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="bg-white p-8 rounded-3xl border border-stone-200 shadow-sm">
        <h2 className="font-display text-2xl font-bold mb-6">Standard Project Upload</h2>
        
        <FileUpload 
          label="1. Content Files"
          files={order.contentFiles}
          onUpload={handleContentUpload}
          onRemove={removeContent}
          description="Upload multiple documents to be bound into one book"
          isAnalyzing={isAnalyzing}
          setIsAnalyzing={setIsAnalyzing}
        />

        <div className="h-px bg-stone-100 my-8" />

        <FileUpload 
          label="2. Special Instructions (PDF Only)"
          files={order.instructionsFile ? [order.instructionsFile] : []}
          onUpload={handleInstructionsUpload}
          onRemove={removeInstructions}
          multiple={false}
          icon="fa-sticky-note"
          description="Upload a PDF with specific formatting or layout requests"
        />
      </div>

      <div className="bg-stone-900 text-white p-8 rounded-3xl">
        <h3 className="text-xl font-bold mb-4">Project Preview</h3>
        {order.contentFiles.length > 0 ? (
          <div className="flex items-center space-x-4">
            <div className="relative group">
               <div className="w-16 h-20 bg-stone-100 rounded border-l-4 border-stone-300 flex items-center justify-center text-stone-400">
                 <i className="fas fa-file-alt text-2xl"></i>
               </div>
               <div className="absolute -top-2 -right-2 bg-stone-500 text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center font-bold">
                 {order.contentFiles.length}
               </div>
            </div>
            <div>
              <p className="font-medium">Binding together {order.contentFiles.length} files</p>
              <p className="text-stone-400 text-sm">Estimated {order.contentFiles.reduce((a, b) => a + b.pages, 0)} total pages</p>
            </div>
          </div>
        ) : (
          <p className="text-stone-400">Upload content to see project summary...</p>
        )}
      </div>
    </div>
  );
};

export default StandardFlow;
