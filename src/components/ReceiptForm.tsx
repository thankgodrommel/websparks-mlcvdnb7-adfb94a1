import React, { useState, useEffect } from 'react';
import ReceiptPreview from './ReceiptPreview';
import { generateReceiptNumber } from '../utils/receiptUtils';
import { trackReceiptCreated } from '../lib/analyticsUsage';
import { database } from '../utils/database';

interface ReceiptFormProps {
  onLogout: () => void;
}

interface FeeItem {
  name: string;
  amount: number;
  selected: boolean;
}

const ReceiptForm: React.FC<ReceiptFormProps> = ({ onLogout }) => {
  const [studentName, setStudentName] = useState('');
  const [selectedClass, setSelectedClass] = useState('');
  const [term, setTerm] = useState('');
  const [balance, setBalance] = useState('');
  const [customItem, setCustomItem] = useState('');
  const [receiptNumber, setReceiptNumber] = useState('');
  const [showPreview, setShowPreview] = useState(false);
  const [logo, setLogo] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const [feeItems, setFeeItems] = useState<FeeItem[]>([
    { name: 'Previous Balance', amount: 0, selected: false },
    { name: 'Form', amount: 0, selected: false },
    { name: 'Badge', amount: 0, selected: false },
    { name: 'Registration Fee', amount: 0, selected: false },
    { name: 'Tuition Fee', amount: 0, selected: false },
    { name: 'Exam Fee (Internal Only)', amount: 0, selected: false },
    { name: 'Development Fee', amount: 0, selected: false },
    { name: 'P.T.A', amount: 0, selected: false },
    { name: 'Lesson Fee', amount: 0, selected: false },
    { name: 'Graduation Fee', amount: 0, selected: false },
    { name: 'Sports', amount: 0, selected: false },
    { name: 'Sanitary', amount: 0, selected: false },
    { name: 'Books', amount: 0, selected: false },
    { name: 'Others', amount: 0, selected: false }
  ]);

  const classes = [
    'Reception Class', 'Nursery 1', 'Nursery 2',
    'Primary 1', 'Primary 2', 'Primary 3', 'Primary 4', 'Primary 5',
    'JSS 1', 'JSS 2', 'JSS 3',
    'SS 1Art', 'SS 1Sc', 'SS 2Art', 'SS 2Sc', 'SS 3Art', 'SS 3Sc'
  ];

  useEffect(() => {
    const loadLogo = async () => {
      try {
        await database.init();
        const savedLogo = await database.getLogo();
        if (savedLogo) {
          setLogo(savedLogo);
        }
      } catch (error) {
        console.error('Error loading logo:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadLogo();
  }, []);

  const handleLogoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = async () => {
        const result = reader.result as string;
        setLogo(result);
        
        try {
          await database.saveLogo(result);
          showSuccessMessage('Logo saved successfully!');
        } catch (error) {
          console.error('Error saving logo:', error);
          showErrorMessage('Failed to save logo. Please try again.');
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const showSuccessMessage = (message: string) => {
    const successDiv = document.createElement('div');
    successDiv.className = 'fixed top-4 right-4 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg z-50 flex items-center space-x-2';
    successDiv.innerHTML = `<i class="bi bi-check-circle-fill"></i><span>${message}</span>`;
    document.body.appendChild(successDiv);
    
    window.setTimeout(() => {
      successDiv.remove();
    }, 3000);
  };

  const showErrorMessage = (message: string) => {
    const errorDiv = document.createElement('div');
    errorDiv.className = 'fixed top-4 right-4 bg-red-500 text-white px-6 py-3 rounded-lg shadow-lg z-50 flex items-center space-x-2';
    errorDiv.innerHTML = `<i class="bi bi-exclamation-circle-fill"></i><span>${message}</span>`;
    document.body.appendChild(errorDiv);
    
    window.setTimeout(() => {
      errorDiv.remove();
    }, 3000);
  };

  const handleAmountChange = (index: number, value: string) => {
    const newFeeItems = [...feeItems];
    newFeeItems[index].amount = parseFloat(value) || 0;
    newFeeItems[index].selected = parseFloat(value) > 0;
    setFeeItems(newFeeItems);
  };

  const calculateTotal = () => {
    return feeItems.reduce((sum, item) => sum + (item.selected ? item.amount : 0), 0);
  };

  const handleGenerateReceipt = () => {
    if (!studentName || !selectedClass || !term) {
      showErrorMessage('Please fill in all required fields');
      return;
    }

    const total = calculateTotal();
    if (total === 0) {
      showErrorMessage('Please add at least one fee item');
      return;
    }

    const newReceiptNumber = generateReceiptNumber();
    setReceiptNumber(newReceiptNumber);
    setShowPreview(true);
    trackReceiptCreated(newReceiptNumber, total);
  };

  const handleNewReceipt = () => {
    setShowPreview(false);
    setStudentName('');
    setSelectedClass('');
    setTerm('');
    setBalance('');
    setCustomItem('');
    setReceiptNumber('');
    setFeeItems(feeItems.map(item => ({ ...item, amount: 0, selected: false })));
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <i className="bi bi-hourglass-split text-5xl text-primary-500 animate-spin"></i>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  if (showPreview) {
    return (
      <ReceiptPreview
        receiptNumber={receiptNumber}
        studentName={studentName}
        selectedClass={selectedClass}
        term={term}
        balance={balance}
        feeItems={feeItems}
        customItem={customItem}
        total={calculateTotal()}
        logo={logo}
        onBack={handleNewReceipt}
      />
    );
  }

  return (
    <div className="min-h-screen p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
          <div className="bg-primary-500 text-white p-6 flex justify-between items-center">
            <div className="flex items-center space-x-4">
              <i className="bi bi-receipt text-4xl"></i>
              <div>
                <h1 className="text-2xl md:text-3xl font-bold">Receipt Generator</h1>
                <p className="text-sm opacity-90">Milton College of Arts & Science</p>
              </div>
            </div>
            <button
              onClick={onLogout}
              className="bg-white text-primary-500 px-4 py-2 rounded-lg font-semibold hover:bg-gray-100 transition-all flex items-center space-x-2"
            >
              <i className="bi bi-box-arrow-right"></i>
              <span>Logout</span>
            </button>
          </div>

          <div className="p-6 md:p-8">
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Upload School Logo (Saved Permanently)
              </label>
              <div className="flex items-center space-x-4">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleLogoUpload}
                  className="hidden"
                  id="logo-upload"
                />
                <label
                  htmlFor="logo-upload"
                  className="bg-primary-500 text-white px-4 py-2 rounded-lg cursor-pointer hover:bg-primary-600 transition-all flex items-center space-x-2"
                >
                  <i className="bi bi-upload"></i>
                  <span>Choose Logo</span>
                </label>
                {logo && (
                  <div className="flex items-center space-x-3">
                    <div className="w-16 h-16 border-2 border-gray-300 rounded-lg overflow-hidden">
                      <img src={logo} alt="School Logo" className="w-full h-full object-contain" />
                    </div>
                    <span className="text-sm text-green-600 flex items-center">
                      <i className="bi bi-check-circle-fill mr-1"></i>
                      Logo saved in database
                    </span>
                  </div>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Received From <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={studentName}
                  onChange={(e) => setStudentName(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
                  placeholder="Student Name"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Class <span className="text-red-500">*</span>
                </label>
                <select
                  value={selectedClass}
                  onChange={(e) => setSelectedClass(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
                  required
                >
                  <option value="">Select Class</option>
                  {classes.map((cls) => (
                    <option key={cls} value={cls}>{cls}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Term <span className="text-red-500">*</span>
                </label>
                <select
                  value={term}
                  onChange={(e) => setTerm(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
                  required
                >
                  <option value="">Select Term</option>
                  <option value="1st Term">1st Term</option>
                  <option value="2nd Term">2nd Term</option>
                  <option value="3rd Term">3rd Term</option>
                </select>
              </div>
            </div>

            <div className="mb-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Fee Items</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {feeItems.map((item, index) => (
                  <div key={index} className="flex items-center space-x-3 bg-gray-50 p-3 rounded-lg">
                    <input
                      type="checkbox"
                      checked={item.selected}
                      onChange={(e) => {
                        const newFeeItems = [...feeItems];
                        newFeeItems[index].selected = e.target.checked;
                        if (!e.target.checked) {
                          newFeeItems[index].amount = 0;
                        }
                        setFeeItems(newFeeItems);
                      }}
                      className="w-5 h-5 text-primary-500 rounded focus:ring-primary-500"
                    />
                    <label className="flex-1 text-sm font-medium text-gray-700">
                      {item.name}
                    </label>
                    <input
                      type="number"
                      value={item.amount || ''}
                      onChange={(e) => handleAmountChange(index, e.target.value)}
                      disabled={!item.selected}
                      className="w-32 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none disabled:bg-gray-100"
                      placeholder="Amount"
                      min="0"
                      step="0.01"
                    />
                  </div>
                ))}
              </div>
            </div>

            {feeItems[13].selected && (
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Specify Other Item
                </label>
                <input
                  type="text"
                  value={customItem}
                  onChange={(e) => setCustomItem(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
                  placeholder="Enter item name"
                />
              </div>
            )}

            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Balance (Optional)
              </label>
              <input
                type="number"
                value={balance}
                onChange={(e) => setBalance(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
                placeholder="Enter balance if any"
                min="0"
                step="0.01"
              />
            </div>

            <div className="bg-primary-50 p-6 rounded-lg mb-6">
              <div className="flex justify-between items-center">
                <span className="text-lg font-semibold text-gray-700">Total Amount:</span>
                <span className="text-3xl font-bold text-primary-500">
                  ₦{calculateTotal().toLocaleString('en-NG', { minimumFractionDigits: 2 })}
                </span>
              </div>
            </div>

            <button
              onClick={handleGenerateReceipt}
              className="w-full bg-primary-500 text-white py-4 rounded-lg font-semibold hover:bg-primary-600 transition-all transform hover:scale-105 shadow-lg flex items-center justify-center space-x-2"
            >
              <i className="bi bi-file-earmark-text"></i>
              <span>Generate Receipt</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReceiptForm;
