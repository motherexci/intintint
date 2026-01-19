
import React, { useRef } from 'react';
import { UploadedFile } from '../types';
import { analyzeDocuments } from '../geminiService';

interface FileUploadProps {
  label: string;
  files: UploadedFile[];
  onUpload: (files: UploadedFile[]) => void;
  onRemove: (id: string) => void;
  multiple?: boolean;
  icon?: string;
  description?: string;
  isAnalyzing?: boolean;
  setIsAnalyzing?: (val: boolean) => void;
}

const FileUpload: React.FC<FileUploadProps> = ({ 
  label, 
  files, 
  onUpload, 
  onRemove, 
  multiple = true, 
  icon = "fa-cloud-upload-alt",
  description = "PDF, JPG, PNG supported",
  isAnalyzing,
  setIsAnalyzing
}) => {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const fileList = e.target.files;
    if (!fileList || fileList.length === 0) return;

    if (setIsAnalyzing) setIsAnalyzing(true);

    try {
      const newFiles: UploadedFile[] = [];
      for (let i = 0; i < fileList.length; i++) {
        const file = fileList[i];
        const base64 = await toBase64(file);
        newFiles.push({
          id: Math.random().toString(36).substr(2, 9),
          name: file.name,
          size: file.size,
          type: file.type,
          base64,
          pages: 1 
        });
      }

      // Quick Analysis (3s max)
      const analysis = await analyzeDocuments(newFiles);
      const updatedFiles = newFiles.map(f => ({
        ...f,
        pages: Math.max(1, Math.floor(analysis.pages / newFiles.length))
      }));

      onUpload(updatedFiles);
    } catch (err) {
      console.error("Upload preparation failed:", err);
    } finally {
      if (setIsAnalyzing) setIsAnalyzing(false);
      if (inputRef.current) inputRef.current.value = '';
    }
  };

  const toBase64 = (file: File): Promise<string> => 
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = error => reject(error);
    });

  return (
    <div className="mb-6">
      <label className="block text-sm font-bold text-stone-700 mb-2 uppercase tracking-wider">{label}</label>
      <div 
        onClick={() => !isAnalyzing && inputRef.current?.click()}
        className={`border-2 border-dashed rounded-2xl p-6 text-center transition-all ${
          isAnalyzing ? 'bg-stone-100 border-stone-300 cursor-wait' : 'bg-white border-stone-200 cursor-pointer hover:border-stone-400 hover:bg-stone-50'
        }`}
      >
        <input 
          type="file" 
          ref={inputRef}
          onChange={handleFileChange}
          multiple={multiple}
          className="hidden"
          accept=".pdf,.jpg,.jpeg,.png"
        />
        {isAnalyzing ? (
          <div className="flex flex-col items-center py-2">
            <div className="relative w-10 h-10 mb-3">
               <div className="absolute inset-0 border-4 border-stone-200 rounded-full"></div>
               <div className="absolute inset-0 border-4 border-stone-900 border-t-transparent rounded-full animate-spin"></div>
            </div>
            <p className="text-stone-500 font-medium">Scanning documents...</p>
          </div>
        ) : (
          <>
            <i className={`fas ${icon} text-stone-300 text-4xl mb-3`}></i>
            <p className="text-stone-900 font-medium">Click to upload or drag and drop</p>
            <p className="text-stone-400 text-sm mt-1">{description}</p>
          </>
        )}
      </div>

      {files.length > 0 && (
        <div className="mt-4 space-y-2">
          {files.map(file => (
            <div key={file.id} className="flex items-center justify-between bg-white p-3 rounded-xl border border-stone-200 shadow-sm animate-in fade-in slide-in-from-left-2 duration-300">
              <div className="flex items-center space-x-3 overflow-hidden">
                <i className={`fas ${file.type.includes('pdf') ? 'fa-file-pdf text-red-500' : 'fa-file-image text-blue-500'}`}></i>
                <div className="truncate">
                  <p className="text-sm font-bold truncate max-w-[200px]">{file.name}</p>
                  <p className="text-[10px] text-stone-400 uppercase font-mono">
                    {(file.size / 1024 / 1024).toFixed(2)} MB • {file.pages} {file.pages === 1 ? 'page' : 'pages'}
                  </p>
                </div>
              </div>
              <button 
                onClick={(e) => { e.stopPropagation(); onRemove(file.id); }}
                className="text-stone-300 hover:text-red-500 transition-colors p-2"
              >
                <i className="fas fa-trash-alt text-xs"></i>
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default FileUpload;
