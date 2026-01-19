
import React from 'react';
import { PrintOrder, PriceBreakdown, BindingType } from '../types';
import { submitOrderToWebhook } from '../uploadService';

interface PricingCalculatorProps {
  order: PrintOrder;
  breakdown: PriceBreakdown;
  setOrder: (updates: Partial<PrintOrder>) => void;
  setIsSubmitting: (val: boolean) => void;
  setSubmitStatus: (status: { message: string, percent: number }) => void;
  setIsSuccess: (val: boolean) => void;
}

const PricingCalculator: React.FC<PricingCalculatorProps> = ({ 
  order, 
  breakdown, 
  setOrder,
  setIsSubmitting,
  setSubmitStatus,
  setIsSuccess
}) => {
  const handleCompleteOrder = async () => {
    const hasFiles = order.mode === 'STANDARD' ? order.contentFiles.length > 0 : 
                    (order.studentOrganizeByUs ? order.bulkFiles.length > 0 : order.weeks.some(w => w.files.length > 0));

    if (!hasFiles) {
      alert("⚠️ No files found. Please upload your documents before finishing.");
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus({ message: "Connecting to PressLogic...", percent: 5 });

    try {
      await submitOrderToWebhook(order, breakdown, (message, percent) => {
        setSubmitStatus({ message, percent });
      });
      setIsSuccess(true);
    } catch (error: any) {
      console.error("Order completion failed:", error);
      alert(
        "⚠️ UPLOAD COULD NOT START\n\n" +
        error.message + "\n\n" +
        "TROUBLESHOOTING:\n" +
        "• Refresh the page and try smaller files first.\n" +
        "• Ensure you clicked 'RUN ONCE' in Make.com.\n" +
        "• Check if an Ad-Blocker is active."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="sticky top-24 space-y-6">
      <div className="bg-white p-8 rounded-3xl border border-stone-200 shadow-sm">
        <h2 className="font-display text-xl font-bold mb-6 pb-4 border-b border-stone-100">Order Options</h2>
        
        <div className="space-y-4 mb-8">
          <label className="block text-sm font-bold text-stone-700 uppercase tracking-wider mb-2">Binding Type</label>
          
          <button 
            onClick={() => setOrder({ binding: BindingType.STANDARD })}
            className={`w-full p-4 rounded-2xl border-2 text-left transition-all ${order.binding === BindingType.STANDARD ? 'border-stone-900 bg-stone-50' : 'border-stone-100'}`}
          >
            <div className="flex justify-between items-center">
              <span className="font-bold">Standard Spiral</span>
              <span className="text-sm text-stone-500">Free</span>
            </div>
          </button>

          <button 
            onClick={() => setOrder({ binding: BindingType.FRENCH_LINK })}
            className={`w-full p-4 rounded-2xl border-2 text-left transition-all ${order.binding === BindingType.FRENCH_LINK ? 'border-stone-900 bg-stone-50' : 'border-stone-100'}`}
          >
            <div className="flex justify-between items-center">
              <span className="font-bold">Hand French Link</span>
              <span className="text-sm font-semibold">+$25</span>
            </div>
            <p className="text-[10px] text-stone-400 uppercase mt-1">Lay-flat stitching</p>
          </button>

          <button 
            onClick={() => setOrder({ binding: BindingType.HARDCOVER })}
            className={`w-full p-4 rounded-2xl border-2 text-left transition-all ${order.binding === BindingType.HARDCOVER ? 'border-stone-900 bg-stone-50' : 'border-stone-100'}`}
          >
            <div className="flex justify-between items-center">
              <span className="font-bold">Premium Hardcover</span>
              <span className="text-sm font-semibold">+$45</span>
            </div>
            <p className="text-[10px] text-stone-400 uppercase mt-1">Includes OCR re-typesetting</p>
          </button>
        </div>

        {(order.binding === BindingType.FRENCH_LINK || order.binding === BindingType.HARDCOVER) && (
          <div className="mb-8 p-4 bg-stone-50 rounded-2xl border border-stone-100">
            <div className="flex items-center justify-between">
              <div>
                <span className="font-bold block">Uniform Font (OCR)</span>
                <p className="text-[10px] text-stone-500 uppercase tracking-tighter">Digital re-typesetting for clarity</p>
              </div>
              <input 
                type="checkbox" 
                checked={order.binding === BindingType.HARDCOVER || order.useOCR} 
                disabled={order.binding === BindingType.HARDCOVER}
                onChange={(e) => setOrder({ useOCR: e.target.checked })}
                className="w-5 h-5 rounded border-stone-300 text-stone-900 focus:ring-stone-900 cursor-pointer"
              />
            </div>
            {order.binding === BindingType.FRENCH_LINK && order.useOCR && (
              <p className="text-[10px] font-bold text-stone-900 mt-2">+$25 UPCHARGE</p>
            )}
          </div>
        )}

        <div className="space-y-3 pt-6 border-t border-stone-100">
          <div className="flex justify-between text-sm">
            <span className="text-stone-500">Printing ({breakdown.pageCount} pgs)</span>
            <span className="font-medium">${breakdown.baseCost.toFixed(2)}</span>
          </div>
          {breakdown.bindingCost > 0 && (
            <div className="flex justify-between text-sm">
              <span className="text-stone-500">Binding</span>
              <span className="font-medium">${breakdown.bindingCost.toFixed(2)}</span>
            </div>
          )}
          {breakdown.ocrCost > 0 && (
            <div className="flex justify-between text-sm">
              <span className="text-stone-500">OCR Upcharge</span>
              <span className="font-medium">${breakdown.ocrCost.toFixed(2)}</span>
            </div>
          )}
          {breakdown.orgCost > 0 && (
            <div className="flex justify-between text-sm">
              <span className="text-stone-500">Organization Fee</span>
              <span className="font-medium">${breakdown.orgCost.toFixed(2)}</span>
            </div>
          )}
          
          <div className="flex justify-between text-xl font-bold pt-4">
            <span>Total</span>
            <span className="font-display">${breakdown.total.toFixed(2)}</span>
          </div>
        </div>

        <button 
          className="w-full bg-stone-900 text-white font-bold py-4 rounded-2xl mt-8 hover:bg-stone-800 transition-colors shadow-lg shadow-stone-200 flex items-center justify-center space-x-2"
          onClick={handleCompleteOrder}
        >
          <span>Complete Order</span>
          <i className="fas fa-arrow-right text-sm"></i>
        </button>

        <p className="text-[10px] text-center text-stone-400 mt-6 uppercase tracking-widest font-medium">
          Order will be sent to PressLogic Securely
        </p>
      </div>

      <div className="bg-stone-100 p-6 rounded-3xl border border-stone-200">
        <h3 className="font-bold text-sm mb-4">Volume Discounts Applied</h3>
        <div className="space-y-2">
          <div className="flex items-center text-xs">
            <div className={`w-3 h-3 rounded-full mr-2 ${breakdown.pageCount > 0 ? 'bg-green-500' : 'bg-stone-300'}`}></div>
            <span className="flex-grow">First 200 pgs</span>
            <span className="font-bold">Base Price</span>
          </div>
          <div className="flex items-center text-xs">
            <div className={`w-3 h-3 rounded-full mr-2 ${breakdown.pageCount > 200 ? 'bg-green-500' : 'bg-stone-300'}`}></div>
            <span className="flex-grow">201 - 600 pgs</span>
            <span className="font-bold text-green-600">20% Off</span>
          </div>
          <div className="flex items-center text-xs">
            <div className={`w-3 h-3 rounded-full mr-2 ${breakdown.pageCount > 600 ? 'bg-green-500' : 'bg-stone-300'}`}></div>
            <span className="flex-grow">600+ pgs</span>
            <span className="font-bold text-green-600">40% Off</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PricingCalculator;
