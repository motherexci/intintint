
import React, { useState, useEffect, useCallback } from 'react';
import { AppMode, PrintOrder, BindingType, UploadedFile, PriceBreakdown, StudentWeek } from './types';
import Header from './components/Header';
import ModeSelection from './components/ModeSelection';
import StandardFlow from './components/StandardFlow';
import StudentFlow from './components/StudentFlow';
import PricingCalculator from './components/PricingCalculator';
import SubmissionOverlay from './components/SubmissionOverlay';
import SuccessScreen from './components/SuccessScreen';

const initialWeeks: StudentWeek[] = Array.from({ length: 15 }, (_, i) => ({
  weekNumber: i + 1,
  files: []
}));

const App: React.FC = () => {
  const [mode, setMode] = useState<AppMode>(AppMode.SELECTION);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState({ message: '', percent: 0 });
  const [isSuccess, setIsSuccess] = useState(false);
  
  const [order, setOrder] = useState<PrintOrder>({
    id: Math.random().toString(36).substr(2, 9).toUpperCase(),
    mode: AppMode.SELECTION,
    contentFiles: [],
    binding: BindingType.STANDARD,
    useOCR: false,
    studentOrganizeByUs: false,
    weeks: initialWeeks,
    bulkFiles: []
  });

  const [priceBreakdown, setPriceBreakdown] = useState<PriceBreakdown>({
    baseCost: 0,
    bindingCost: 0,
    ocrCost: 0,
    orgCost: 0,
    total: 0,
    pageCount: 0
  });

  const calculatePrice = useCallback(() => {
    let totalPages = 0;
    
    if (order.mode === AppMode.STANDARD) {
      totalPages = order.contentFiles.reduce((acc, f) => acc + f.pages, 0);
    } else {
      if (order.studentOrganizeByUs) {
        totalPages = order.bulkFiles.reduce((acc, f) => acc + f.pages, 0);
      } else {
        totalPages = order.weeks.reduce((acc, w) => acc + w.files.reduce((fa, f) => fa + f.pages, 0), 0);
      }
    }

    let baseCost = 0;
    if (totalPages <= 200) {
      baseCost = totalPages * 0.05;
    } else if (totalPages <= 600) {
      baseCost = (200 * 0.05) + ((totalPages - 200) * 0.04);
    } else {
      baseCost = (200 * 0.05) + (400 * 0.04) + ((totalPages - 600) * 0.03);
    }

    let bindingCost = 0;
    let ocrCost = 0;
    
    if (order.binding === BindingType.FRENCH_LINK) {
      bindingCost = 25;
      if (order.useOCR) ocrCost = 25;
    } else if (order.binding === BindingType.HARDCOVER) {
      bindingCost = 45;
      ocrCost = 0;
    }

    const orgCost = (order.mode === AppMode.STUDENT && order.studentOrganizeByUs) ? 10 : 0;

    setPriceBreakdown({
      baseCost,
      bindingCost,
      ocrCost,
      orgCost,
      pageCount: totalPages,
      total: baseCost + bindingCost + ocrCost + orgCost
    });
  }, [order]);

  useEffect(() => {
    calculatePrice();
  }, [order, calculatePrice]);

  const handleModeSelect = (selectedMode: AppMode) => {
    setMode(selectedMode);
    setOrder(prev => ({ ...prev, mode: selectedMode }));
  };

  const updateOrder = (updates: Partial<PrintOrder>) => {
    setOrder(prev => ({ ...prev, ...updates }));
  };

  const resetOrder = () => {
    setMode(AppMode.SELECTION);
    setIsSuccess(false);
    setOrder({
      id: Math.random().toString(36).substr(2, 9).toUpperCase(),
      mode: AppMode.SELECTION,
      contentFiles: [],
      binding: BindingType.STANDARD,
      useOCR: false,
      studentOrganizeByUs: false,
      weeks: initialWeeks,
      bulkFiles: []
    });
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header onLogoClick={() => setMode(AppMode.SELECTION)} />
      
      <main className="flex-grow container mx-auto px-4 py-8 max-w-6xl">
        {isSuccess ? (
          <SuccessScreen 
            orderId={order.id} 
            breakdown={priceBreakdown}
            bindingType={order.binding}
            onReset={resetOrder} 
          />
        ) : mode === AppMode.SELECTION ? (
          <ModeSelection onSelect={handleModeSelect} />
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              {mode === AppMode.STANDARD ? (
                <StandardFlow order={order} setOrder={updateOrder} />
              ) : (
                <StudentFlow order={order} setOrder={updateOrder} />
              )}
            </div>
            <div className="lg:col-span-1">
              <PricingCalculator 
                order={order} 
                breakdown={priceBreakdown} 
                setOrder={updateOrder} 
                setIsSubmitting={setIsSubmitting}
                setSubmitStatus={setSubmitStatus}
                setIsSuccess={setIsSuccess}
              />
            </div>
          </div>
        )}
      </main>

      {isSubmitting && (
        <SubmissionOverlay message={submitStatus.message} percent={submitStatus.percent} />
      )}

      <footer className="bg-stone-100 border-t border-stone-200 py-6 text-center text-stone-500 text-sm">
        &copy; 2025 PressLogic Print House. All rights reserved.
      </footer>
    </div>
  );
};

export default App;
