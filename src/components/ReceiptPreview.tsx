import React, { useRef } from 'react';
import { generatePDF } from '../utils/pdfGenerator';
import { numberToWords } from '../utils/numberToWords';
import { trackReceiptPrinted } from '../lib/analyticsUsage';

interface FeeItem {
  name: string;
  amount: number;
  selected: boolean;
}

interface ReceiptPreviewProps {
  receiptNumber: string;
  studentName: string;
  selectedClass: string;
  term: string;
  balance: string;
  feeItems: FeeItem[];
  customItem: string;
  total: number;
  logo: string | null;
  onBack: () => void;
}

const ReceiptPreview: React.FC<ReceiptPreviewProps> = ({
  receiptNumber,
  studentName,
  selectedClass,
  term,
  balance,
  feeItems,
  customItem,
  total,
  logo,
  onBack
}) => {
  const receiptRef = useRef<HTMLDivElement>(null);

  const handlePrint = async () => {
    if (receiptRef.current) {
      await generatePDF(receiptRef.current, receiptNumber, logo);
      trackReceiptPrinted(receiptNumber, total);
    }
  };

  const getCurrentDateTime = () => {
    const now = new Date();
    return now.toLocaleString('en-NG', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="min-h-screen p-4 md:p-8 bg-gray-100">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <div className="flex justify-between items-center mb-6">
            <button
              onClick={onBack}
              className="bg-gray-500 text-white px-6 py-2 rounded-lg hover:bg-gray-600 transition-all flex items-center space-x-2"
            >
              <i className="bi bi-arrow-left"></i>
              <span>Back</span>
            </button>
            <button
              onClick={handlePrint}
              className="bg-primary-500 text-white px-6 py-2 rounded-lg hover:bg-primary-600 transition-all flex items-center space-x-2"
            >
              <i className="bi bi-printer"></i>
              <span>Print Receipt</span>
            </button>
          </div>

          <div ref={receiptRef} className="bg-white p-8 relative" style={{ width: '302px', margin: '0 auto' }}>
            {logo && (
              <div className="absolute inset-0 flex items-center justify-center opacity-10 pointer-events-none">
                <img src={logo} alt="Watermark" className="w-48 h-48 object-contain" />
              </div>
            )}

            <div className="relative z-10">
              <div className="text-center mb-4">
                {logo && (
                  <div className="flex justify-center mb-2">
                    <img src={logo} alt="School Logo" className="w-16 h-16 object-contain" />
                  </div>
                )}
                <h1 className="text-lg font-bold text-primary-500">MILTON COLLEGE</h1>
                <p className="text-xs">Arts & Science, Kaduna Nigeria</p>
                <p className="text-xs font-semibold mt-2">OFFICIAL RECEIPT</p>
              </div>

              <div className="border-t-2 border-b-2 border-primary-500 py-2 mb-3">
                <div className="flex justify-between text-xs mb-1">
                  <span className="font-semibold">Receipt No:</span>
                  <span>{receiptNumber}</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="font-semibold">Date:</span>
                  <span>{getCurrentDateTime()}</span>
                </div>
              </div>

              <div className="mb-3 text-xs">
                <div className="mb-1">
                  <span className="font-semibold">Received from:</span> {studentName}
                </div>
                <div className="mb-1">
                  <span className="font-semibold">Class:</span> {selectedClass}
                </div>
                <div className="mb-1">
                  <span className="font-semibold">Term:</span> {term}
                </div>
              </div>

              <table className="w-full text-xs mb-3">
                <thead>
                  <tr className="border-b border-gray-300">
                    <th className="text-left py-1">Description</th>
                    <th className="text-right py-1">Amount (₦)</th>
                  </tr>
                </thead>
                <tbody>
                  {feeItems.filter(item => item.selected).map((item, index) => (
                    <tr key={index} className="border-b border-gray-200">
                      <td className="py-1">
                        {item.name === 'Others' && customItem ? customItem : item.name}
                      </td>
                      <td className="text-right py-1">
                        {item.amount.toLocaleString('en-NG', { minimumFractionDigits: 2 })}
                      </td>
                    </tr>
                  ))}
                  <tr className="font-bold border-t-2 border-primary-500">
                    <td className="py-2">TOTAL</td>
                    <td className="text-right py-2">
                      {total.toLocaleString('en-NG', { minimumFractionDigits: 2 })}
                    </td>
                  </tr>
                </tbody>
              </table>

              <div className="mb-3 text-xs">
                <div className="mb-1">
                  <span className="font-semibold">Amount in words:</span>
                </div>
                <div className="italic">
                  {numberToWords(total)} Naira Only
                </div>
              </div>

              {balance && parseFloat(balance) > 0 && (
                <div className="mb-3 text-xs">
                  <span className="font-semibold">Balance:</span> ₦{parseFloat(balance).toLocaleString('en-NG', { minimumFractionDigits: 2 })}
                </div>
              )}

              <div className="border-t border-gray-300 pt-3 mt-4">
                <div className="text-xs text-center">
                  <p className="font-semibold mb-2">Thank you for your payment</p>
                  <p className="text-xs text-gray-600">This is a computer-generated receipt</p>
                </div>
              </div>

              <div className="text-center text-xs text-gray-500 mt-3 pt-2 border-t">
                <p>Milton College of Arts & Science</p>
                <p>{getCurrentDateTime()}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReceiptPreview;
