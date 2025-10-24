import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router';
import { useAuth } from '../../context/AuthContext';
import { apiService, API_ENDPOINTS } from '../../services/apiService';
import PageMeta from '../../components/common/PageMeta';

interface PaymentData {
  amount: number;
  currency: string;
  paymentMethod: 'telebirr' | 'mpesa' | 'cbe_birr' | 'bank_transfer';
  phoneNumber: string;
  accountNumber?: string;
  bankName?: string;
  description: string;
  orderId?: string;
  landId?: string;
}

interface PaymentMethod {
  id: string;
  name: string;
  icon: string;
  description: string;
  fees: string;
  processingTime: string;
  isAvailable: boolean;
}

const PaymentForm: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [paymentData, setPaymentData] = useState<PaymentData>({
    amount: 0,
    currency: 'ETB',
    paymentMethod: 'telebirr',
    phoneNumber: '',
    description: '',
  });
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentStatus, setPaymentStatus] = useState<'pending' | 'processing' | 'success' | 'failed'>('pending');
  const [transactionId, setTransactionId] = useState<string>('');

  // Get payment details from location state
  const { orderId, landId, amount, description } = location.state || {};

  const paymentMethods: PaymentMethod[] = [
    {
      id: 'telebirr',
      name: 'Telebirr',
      icon: '📱',
      description: 'Pay using your Telebirr mobile wallet',
      fees: '0.5%',
      processingTime: 'Instant',
      isAvailable: true,
    },
    {
      id: 'mpesa',
      name: 'M-Pesa',
      icon: '💳',
      description: 'Pay using your M-Pesa mobile wallet',
      fees: '1%',
      processingTime: '1-2 minutes',
      isAvailable: true,
    },
    {
      id: 'cbe_birr',
      name: 'CBE Birr',
      icon: '🏦',
      description: 'Pay using your CBE Birr mobile wallet',
      fees: '0.3%',
      processingTime: 'Instant',
      isAvailable: true,
    },
    {
      id: 'bank_transfer',
      name: 'Bank Transfer',
      icon: '🏛️',
      description: 'Direct bank transfer',
      fees: 'ETB 25',
      processingTime: '1-3 business days',
      isAvailable: true,
    },
  ];

  useEffect(() => {
    if (amount) {
      setPaymentData(prev => ({
        ...prev,
        amount: amount,
        description: description || 'Payment for FMS transaction',
        orderId: orderId,
        landId: landId,
      }));
    }
  }, [amount, description, orderId, landId]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setPaymentData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handlePaymentMethodChange = (methodId: string) => {
    setPaymentData(prev => ({
      ...prev,
      paymentMethod: methodId as PaymentData['paymentMethod'],
    }));
  };

  const processPayment = async () => {
    if (!user) return;

    try {
      setIsProcessing(true);
      setPaymentStatus('processing');

      const paymentPayload = {
        ...paymentData,
        userId: user.id,
        timestamp: new Date().toISOString(),
      };

      const response = await apiService.post(API_ENDPOINTS.PAYMENTS.PROCESS, paymentPayload);
      
      if (response.success) {
        setTransactionId(response.data.transactionId);
        setPaymentStatus('success');
        
        // Redirect to success page after 3 seconds
        setTimeout(() => {
          navigate('/payments/success', { 
            state: { 
              transactionId: response.data.transactionId,
              amount: paymentData.amount,
              paymentMethod: paymentData.paymentMethod 
            } 
          });
        }, 3000);
      } else {
        setPaymentStatus('failed');
      }
    } catch (error) {
      console.error('Payment processing failed:', error);
      setPaymentStatus('failed');
    } finally {
      setIsProcessing(false);
    }
  };

  const formatAmount = (amount: number) => {
    return new Intl.NumberFormat('en-ET', {
      style: 'currency',
      currency: 'ETB',
    }).format(amount);
  };

  const getSelectedMethod = () => {
    return paymentMethods.find(method => method.id === paymentData.paymentMethod);
  };

  if (paymentStatus === 'success') {
    return (
      <div className="max-w-md mx-auto">
        <div className="bg-white dark:bg-gray-800 rounded-lg p-8 shadow-lg text-center">
          <div className="w-16 h-16 bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-green-600 dark:text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
            Payment Successful!
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            Your payment has been processed successfully.
          </p>
          <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4 mb-6">
            <div className="text-sm text-gray-600 dark:text-gray-400">Transaction ID</div>
            <div className="font-mono text-sm text-gray-900 dark:text-white">{transactionId}</div>
          </div>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Redirecting to success page...
          </p>
        </div>
      </div>
    );
  }

  if (paymentStatus === 'failed') {
    return (
      <div className="max-w-md mx-auto">
        <div className="bg-white dark:bg-gray-800 rounded-lg p-8 shadow-lg text-center">
          <div className="w-16 h-16 bg-red-100 dark:bg-red-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-red-600 dark:text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
            Payment Failed
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            There was an error processing your payment. Please try again.
          </p>
          <button
            onClick={() => setPaymentStatus('pending')}
            className="w-full bg-brand-500 text-white py-3 px-6 rounded-lg hover:bg-brand-600 transition-colors font-medium"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <>
      <PageMeta
        title="Payment | FMS Ethiopia"
        description="Secure payment processing for FMS transactions"
      />
      
      <div className="max-w-2xl mx-auto">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Payment
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Complete your payment securely
          </p>
        </div>

        <div className="space-y-6">
          {/* Payment Summary */}
          <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-lg">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Payment Summary
            </h2>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">Amount:</span>
                <span className="font-semibold text-gray-900 dark:text-white">
                  {formatAmount(paymentData.amount)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">Description:</span>
                <span className="text-gray-900 dark:text-white">{paymentData.description}</span>
              </div>
              {getSelectedMethod() && (
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Processing Fee:</span>
                  <span className="text-gray-900 dark:text-white">{getSelectedMethod()?.fees}</span>
                </div>
              )}
            </div>
          </div>

          {/* Payment Methods */}
          <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-lg">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Select Payment Method
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {paymentMethods.map((method) => (
                <div
                  key={method.id}
                  className={`p-4 border-2 rounded-lg cursor-pointer transition-colors ${
                    paymentData.paymentMethod === method.id
                      ? 'border-brand-500 bg-brand-50 dark:bg-brand-900/20'
                      : 'border-gray-200 dark:border-gray-600 hover:border-gray-300 dark:hover:border-gray-500'
                  } ${!method.isAvailable ? 'opacity-50 cursor-not-allowed' : ''}`}
                  onClick={() => method.isAvailable && handlePaymentMethodChange(method.id)}
                >
                  <div className="flex items-center space-x-3">
                    <span className="text-2xl">{method.icon}</span>
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900 dark:text-white">
                        {method.name}
                      </h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {method.description}
                      </p>
                      <div className="flex items-center space-x-4 mt-2 text-xs text-gray-500 dark:text-gray-400">
                        <span>Fee: {method.fees}</span>
                        <span>Time: {method.processingTime}</span>
                      </div>
                    </div>
                    {paymentData.paymentMethod === method.id && (
                      <div className="w-5 h-5 bg-brand-500 rounded-full flex items-center justify-center">
                        <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Payment Details */}
          <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-lg">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Payment Details
            </h2>
            
            <div className="space-y-4">
              {paymentData.paymentMethod === 'telebirr' && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Telebirr Phone Number *
                  </label>
                  <input
                    type="tel"
                    name="phoneNumber"
                    value={paymentData.phoneNumber}
                    onChange={handleInputChange}
                    required
                    placeholder="+251911234567"
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                  />
                </div>
              )}

              {paymentData.paymentMethod === 'mpesa' && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    M-Pesa Phone Number *
                  </label>
                  <input
                    type="tel"
                    name="phoneNumber"
                    value={paymentData.phoneNumber}
                    onChange={handleInputChange}
                    required
                    placeholder="+251911234567"
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                  />
                </div>
              )}

              {paymentData.paymentMethod === 'cbe_birr' && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    CBE Birr Phone Number *
                  </label>
                  <input
                    type="tel"
                    name="phoneNumber"
                    value={paymentData.phoneNumber}
                    onChange={handleInputChange}
                    required
                    placeholder="+251911234567"
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                  />
                </div>
              )}

              {paymentData.paymentMethod === 'bank_transfer' && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Bank Name *
                    </label>
                    <select
                      name="bankName"
                      value={paymentData.bankName}
                      onChange={handleInputChange}
                      required
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                    >
                      <option value="">Select Bank</option>
                      <option value="cbe">Commercial Bank of Ethiopia</option>
                      <option value="awash">Awash Bank</option>
                      <option value="dashen">Dashen Bank</option>
                      <option value="abyssinia">Abyssinia Bank</option>
                      <option value="nib">Nib International Bank</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Account Number *
                    </label>
                    <input
                      type="text"
                      name="accountNumber"
                      value={paymentData.accountNumber}
                      onChange={handleInputChange}
                      required
                      placeholder="Enter account number"
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                    />
                  </div>
                </div>
              )}

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Additional Notes (Optional)
                </label>
                <textarea
                  name="description"
                  value={paymentData.description}
                  onChange={handleInputChange}
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                  placeholder="Any additional information..."
                />
              </div>
            </div>
          </div>

          {/* Security Notice */}
          <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
            <div className="flex items-start space-x-3">
              <svg className="w-5 h-5 text-blue-600 dark:text-blue-400 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
              <div>
                <h4 className="text-sm font-semibold text-blue-800 dark:text-blue-200">
                  Secure Payment
                </h4>
                <p className="text-sm text-blue-700 dark:text-blue-300 mt-1">
                  Your payment information is encrypted and secure. We use industry-standard security measures to protect your data.
                </p>
              </div>
            </div>
          </div>

          {/* Payment Button */}
          <div className="flex space-x-4">
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="flex-1 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 py-3 px-6 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors font-medium"
            >
              Cancel
            </button>
            <button
              onClick={processPayment}
              disabled={isProcessing || !paymentData.phoneNumber || (paymentData.paymentMethod === 'bank_transfer' && (!paymentData.bankName || !paymentData.accountNumber))}
              className="flex-1 bg-brand-500 text-white py-3 px-6 rounded-lg hover:bg-brand-600 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isProcessing ? 'Processing...' : `Pay ${formatAmount(paymentData.amount)}`}
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default PaymentForm;
