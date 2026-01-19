
import React, { useState } from 'react';
import { PrintOrder, UploadedFile, StudentWeek } from '../types';
import FileUpload from './FileUpload';

interface StudentFlowProps {
  order: PrintOrder;
  setOrder: (updates: Partial<PrintOrder>) => void;
}

const StudentFlow: React.FC<StudentFlowProps> = ({ order, setOrder }) => {
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const toggleOrganization = (val: boolean) => {
    setOrder({ studentOrganizeByUs: val });
  };

  const handleSyllabusUpload = (files: UploadedFile[]) => {
    setOrder({ syllabusFile: files[0] });
  };

  const handleBulkUpload = (files: UploadedFile[]) => {
    setOrder({ bulkFiles: [...order.bulkFiles, ...files] });
  };

  const handleWeekUpload = (weekNum: number, files: UploadedFile[]) => {
    const newWeeks = order.weeks.map(w => 
      w.weekNumber === weekNum ? { ...w, files: [...w.files, ...files] } : w
    );
    setOrder({ weeks: newWeeks });
  };

  const removeWeekFile = (weekNum: number, fileId: string) => {
    const newWeeks = order.weeks.map(w => 
      w.weekNumber === weekNum ? { ...w, files: w.files.filter(f => f.id !== fileId) } : w
    );
    setOrder({ weeks: newWeeks });
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="bg-white p-8 rounded-3xl border border-stone-200 shadow-sm">
        <h2 className="font-display text-2xl font-bold mb-6">Semester Setup</h2>

        <div className="grid md:grid-cols-2 gap-4 mb-8">
          <button 
            onClick={() => toggleOrganization(false)}
            className={`p-4 rounded-2xl border-2 text-left transition-all ${!order.studentOrganizeByUs ? 'border-stone-900 bg-stone-50' : 'border-stone-100 hover:border-stone-200'}`}
          >
            <div className="flex justify-between items-center mb-2">
              <span className="font-bold">Self-Organization</span>
              {!order.studentOrganizeByUs && <i className="fas fa-check-circle text-stone-900"></i>}
            </div>
            <p className="text-sm text-stone-500">Manually upload readings into weekly slots. Each week becomes its own book.</p>
          </button>

          <button 
            onClick={() => toggleOrganization(true)}
            className={`p-4 rounded-2xl border-2 text-left transition-all ${order.studentOrganizeByUs ? 'border-stone-900 bg-stone-50' : 'border-stone-100 hover:border-stone-200'}`}
          >
            <div className="flex justify-between items-center mb-2">
              <span className="font-bold">Organize For Me (+$10)</span>
              {order.studentOrganizeByUs && <i className="fas fa-check-circle text-stone-900"></i>}
            </div>
            <p className="text-sm text-stone-500">Upload everything in bulk + your syllabus. We will organize it based on the dates provided.</p>
          </button>
        </div>

        <FileUpload 
          label="Syllabus (Required)"
          files={order.syllabusFile ? [order.syllabusFile] : []}
          onUpload={handleSyllabusUpload}
          onRemove={() => setOrder({ syllabusFile: undefined })}
          multiple={false}
          icon="fa-calendar-alt"
          description="Syllabus helps us verify continuous volume discounts"
        />

        <div className="h-px bg-stone-100 my-8" />

        {order.studentOrganizeByUs ? (
          <div>
            <h3 className="font-bold mb-4 uppercase text-xs tracking-widest text-stone-500">Bulk Reading Upload</h3>
            <FileUpload 
              label="All Semester Readings"
              files={order.bulkFiles}
              onUpload={handleBulkUpload}
              onRemove={(id) => setOrder({ bulkFiles: order.bulkFiles.filter(f => f.id !== id) })}
              isAnalyzing={isAnalyzing}
              setIsAnalyzing={setIsAnalyzing}
              description="Drop all your reading PDFs/Images here"
            />
          </div>
        ) : (
          <div>
            <h3 className="font-bold mb-4 uppercase text-xs tracking-widest text-stone-500">Weekly Organization</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {order.weeks.map(week => (
                <div key={week.weekNumber} className="border border-stone-100 rounded-2xl p-4 bg-stone-50/50 hover:bg-stone-50 transition-colors">
                  <div className="flex justify-between items-center mb-3">
                    <span className="font-bold text-sm">Week {week.weekNumber}</span>
                    <span className="text-[10px] text-stone-400 font-mono">{week.files.reduce((a, b) => a + b.pages, 0)} Pgs</span>
                  </div>
                  <FileUpload 
                    label=""
                    files={week.files}
                    onUpload={(files) => handleWeekUpload(week.weekNumber, files)}
                    onRemove={(id) => removeWeekFile(week.weekNumber, id)}
                    description="Upload"
                    icon="fa-plus"
                  />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default StudentFlow;
