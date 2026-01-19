
import React from 'react';
import { PriceBreakdown, BindingType } from '../types';

interface SuccessScreenProps {
  orderId: string;
  breakdown: PriceBreakdown;
  bindingType: BindingType;
  onReset: () => void;
}

const SuccessScreen: React.FC<SuccessScreenProps> = ({ orderId, breakdown, bindingType, onReset }) => {
  const depositAmount = 20.00;
  const balanceAmount = Math.max(0, breakdown.total - depositAmount);

  // You can replace this string with your actual Stripe Payment Link
  const STRIPE_LINK = "https://buy.stripe.com/your_payment_link_here";

  const handlePayment = () => {
    window.open(STRIPE_LINK, '_blank');
  };

  return (
    <div className="max-w-3xl mx-auto py-12 px-4 animate-in fade-in zoom-in duration-500">
      <div className="text-center mb-10">
        <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-3xl mx-auto mb-6">
          <i className="fas fa-check"></i>
        </div>
        <h1 className="font-display text-4xl font-bold mb-2 text-stone-900">Upload Successful!</h1>
        <p className="text-stone-500 text-lg">Your files are secured in our system under ID <span className="font-mono font-bold text-stone-900">#{orderId}</span></p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 items-start">
        {/* Receipt Side */}
        <div className="bg-white border border-stone-200 rounded-3xl overflow-hidden shadow-xl shadow-stone-200/50">
          <div className="bg-stone-900 text-white p-6">
            <h2 className="font-display text-xl font-bold">Estimated Receipt</h2>
            <p className="text-stone-400 text-xs uppercase tracking-widest mt-1">PressLogic Print House</p>
          </div>
          
          <div className="p-8 space-y-4">
            <div className="flex justify-between text-sm">
              <span className="text-stone-500">Printing ({breakdown.pageCount} pages)</span>
              <span className="font-medium font-mono">${breakdown.baseCost.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-stone-500">Binding ({bindingType.replace('_', ' ')})</span>
              <span className="font-medium font-mono">${breakdown.bindingCost.toFixed(2)}</span>
            </div>
            {breakdown.ocrCost > 0 && (
              <div className="flex justify-between text-sm">
                <span className="text-stone-500">OCR Retypesetting</span>
                <span className="font-medium font-mono">${breakdown.ocrCost.toFixed(2)}</span>
              </div>
            )}
            {breakdown.orgCost > 0 && (
              <div className="flex justify-between text-sm">
                <span className="text-stone-500">Organization Fee</span>
                <span className="font-medium font-mono">${breakdown.orgCost.toFixed(2)}</span>
              </div>
            )}

            <div className="h-px bg-stone-100 my-4" />

            <div className="flex justify-between items-end">
              <span className="text-stone-500 text-sm">Total Estimated Order</span>
              <span className="text-2xl font-display font-bold text-stone-900 font-mono">${breakdown.total.toFixed(2)}</span>
            </div>

            <div className="mt-8 pt-6 border-t border-stone-100 space-y-3">
              <div className="flex justify-between items-center p-3 bg-stone-50 rounded-xl border border-stone-200">
                <span className="font-bold text-stone-700">Due Now (Deposit)</span>
                <span className="text-xl font-bold text-stone-900 font-mono">${depositAmount.toFixed(2)}</span>
              </div>
              <div className="flex justify-between items-center p-3">
                <span className="text-stone-500 font-medium">Due at Pick-up</span>
                <span className="text-lg font-semibold text-stone-600 font-mono">${balanceAmount.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Action Side */}
        <div className="space-y-6">
          <div className="bg-stone-900 text-white p-8 rounded-3xl shadow-lg">
            <h3 className="text-xl font-bold mb-4">Final Step: Secure Your Slot</h3>
            <p className="text-stone-400 text-sm mb-6 leading-relaxed">
              To begin the manual binding process (especially for French Link and Hardcover), we require a flat $20.00 deposit. The remaining balance is payable when you collect your masterpiece.
            </p>
            <button 
              onClick={handlePayment}
              className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-4 rounded-xl transition-all transform hover:-translate-y-1 active:scale-95 flex items-center justify-center space-x-3"
            >
              <i className="fab fa-stripe text-2xl"></i>
              <span>Pay $20.00 Deposit</span>
            </button>
            <p className="text-[10px] text-center text-stone-500 mt-4 uppercase tracking-widest">
              Secure Checkout via Stripe
            </p>
          </div>

          <div className="bg-white border border-stone-200 p-6 rounded-3xl">
            <h4 className="font-bold text-sm mb-3">What happens next?</h4>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <i className="fas fa-microchip text-stone-400 mt-1 text-xs"></i>
                <p className="text-xs text-stone-600">AI analysis verifies the final page count for accuracy.</p>
              </li>
              <li className="flex items-start space-x-3">
                <i className="fas fa-print text-stone-400 mt-1 text-xs"></i>
                <p className="text-xs text-stone-600">Documents move to our production queue within 2 hours of payment.</p>
              </li>
              <li className="flex items-start space-x-3">
                <i className="fas fa-envelope text-stone-400 mt-1 text-xs"></i>
                <p className="text-xs text-stone-600">You'll receive an email with your collection time.</p>
              </li>
            </ul>
          </div>

          <button 
            onClick={onReset}
            className="w-full py-3 text-stone-400 hover:text-stone-600 text-sm font-medium transition-colors"
          >
            I'll pay later, start another order
          </button>
        </div>
      </div>
    </div>
  );
};

export default SuccessScreen;
