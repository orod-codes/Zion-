import React, { useEffect, useState } from 'react';
import { useLocation, Link } from 'react-router';
import { useAuth } from '../../context/AuthContext';
import { apiService, API_ENDPOINTS } from '../../services/apiService';
import PageMeta from '../../components/common/PageMeta';

interface PaymentSuccessData {
  transactionId: string;
  amount: number;
  paymentMethod: string;
  timestamp: string;
  status: string;
  orderId?: string;
  landId?: string;
}

const PaymentSuccess: React.FC = () => {
  const { user } = useAuth();
  const location = useLocation();
  const [paymentData, setPaymentData] = useState<PaymentSuccessData | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const { transactionId, amount, paymentMethod } = location.state || {};

  useEffect(() => {
    if (transactionId) {
      fetchPaymentDetails();
    } else {
      setIsLoading(false);
    }
  }, [transactionId]);

  const fetchPaymentDetails = async () => {
    try {
      setIsLoading(true);
      const response = await apiService.get(`${API_ENDPOINTS.PAYMENTS.GET(transactionId)}`);
      if (response.success) {
        setPaymentData(response.data);
      }
    } catch (error) {
      console.error('Failed to fetch payment details:', error);
      // Use data from location state as fallback
      setPaymentData({
        transactionId: transactionId,
        amount: amount,
        paymentMethod: paymentMethod,
        timestamp: new Date().toISOString(),
        status: 'completed',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const formatAmount = (amount: number) => {
    return new Intl.NumberFormat('en-ET', {
      style: 'currency',
      currency: 'ETB',
    }).format(amount);
  };

  const formatDate = (timestamp: string) => {
    return new Date(timestamp).toLocaleString('en-ET', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const getPaymentMethodName = (method: string) => {
    switch (method) {
      case 'telebirr':
        return 'Telebirr';
      case 'mpesa':
        return 'M-Pesa';
      case 'cbe_birr':
        return 'CBE Birr';
      case 'bank_transfer':
        return 'Bank Transfer';
      default:
        return method;
    }
  };

  const getPaymentMethodIcon = (method: string) => {
    switch (method) {
      case 'telebirr':
        return '📱';
      case 'mpesa':
        return '💳';
      case 'cbe_birr':
        return '🏦';
      case 'bank_transfer':
        return '🏛️';
      default:
        return '💳';
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-brand-500"></div>
      </div>
    );
  }

  if (!paymentData) {
    return (
      <div className="max-w-md mx-auto">
        <div className="bg-white dark:bg-gray-800 rounded-lg p-8 shadow-lg text-center">
          <div className="w-16 h-16 bg-red-100 dark:bg-red-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-red-600 dark:text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
            Payment Not Found
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            We couldn't find the payment details you're looking for.
          </p>
          <Link
            to="/"
            className="inline-block bg-brand-500 text-white px-6 py-3 rounded-lg hover:bg-brand-600 transition-colors font-medium"
          >
            Go to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <>
      <PageMeta
        title="Payment Successful | FMS Ethiopia"
        description="Your payment has been processed successfully"
      />
      
      <div className="max-w-2xl mx-auto">
        {/* Success Header */}
        <div className="bg-white dark:bg-gray-800 rounded-lg p-8 shadow-lg text-center mb-6">
          <div className="w-20 h-20 bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-10 h-10 text-green-600 dark:text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Payment Successful!
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Your payment has been processed successfully. You will receive a confirmation email shortly.
          </p>
          
          <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4 mb-6">
            <div className="text-2xl font-bold text-brand-500 mb-1">
              {formatAmount(paymentData.amount)}
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-400">
              Payment completed via {getPaymentMethodName(paymentData.paymentMethod)}
            </div>
          </div>
        </div>

        {/* Payment Details */}
        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-lg mb-6">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Payment Details
          </h2>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between py-3 border-b border-gray-200 dark:border-gray-700">
              <span className="text-gray-600 dark:text-gray-400">Transaction ID:</span>
              <span className="font-mono text-sm text-gray-900 dark:text-white">
                {paymentData.transactionId}
              </span>
            </div>
            
            <div className="flex items-center justify-between py-3 border-b border-gray-200 dark:border-gray-700">
              <span className="text-gray-600 dark:text-gray-400">Payment Method:</span>
              <div className="flex items-center space-x-2">
                <span className="text-lg">{getPaymentMethodIcon(paymentData.paymentMethod)}</span>
                <span className="text-gray-900 dark:text-white">
                  {getPaymentMethodName(paymentData.paymentMethod)}
                </span>
              </div>
            </div>
            
            <div className="flex items-center justify-between py-3 border-b border-gray-200 dark:border-gray-700">
              <span className="text-gray-600 dark:text-gray-400">Amount:</span>
              <span className="font-semibold text-gray-900 dark:text-white">
                {formatAmount(paymentData.amount)}
              </span>
            </div>
            
            <div className="flex items-center justify-between py-3 border-b border-gray-200 dark:border-gray-700">
              <span className="text-gray-600 dark:text-gray-400">Date & Time:</span>
              <span className="text-gray-900 dark:text-white">
                {formatDate(paymentData.timestamp)}
              </span>
            </div>
            
            <div className="flex items-center justify-between py-3">
              <span className="text-gray-600 dark:text-gray-400">Status:</span>
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400">
                <svg className="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                Completed
              </span>
            </div>
          </div>
        </div>

        {/* Next Steps */}
        <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-6 mb-6">
          <h3 className="text-lg font-semibold text-blue-900 dark:text-blue-200 mb-3">
            What's Next?
          </h3>
          <ul className="space-y-2 text-blue-800 dark:text-blue-300">
            <li className="flex items-start space-x-2">
              <svg className="w-4 h-4 mt-0.5 text-blue-600 dark:text-blue-400" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
              <span>You will receive a confirmation email with your receipt</span>
            </li>
            <li className="flex items-start space-x-2">
              <svg className="w-4 h-4 mt-0.5 text-blue-600 dark:text-blue-400" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
              <span>Your order will be processed within 24 hours</span>
            </li>
            <li className="flex items-start space-x-2">
              <svg className="w-4 h-4 mt-0.5 text-blue-600 dark:text-blue-400" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
              <span>You can track your order in your dashboard</span>
            </li>
          </ul>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4">
          <Link
            to="/orders"
            className="flex-1 bg-brand-500 text-white py-3 px-6 rounded-lg hover:bg-brand-600 transition-colors font-medium text-center"
          >
            View My Orders
          </Link>
          <Link
            to="/"
            className="flex-1 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 py-3 px-6 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors font-medium text-center"
          >
            Continue Shopping
          </Link>
        </div>

        {/* Download Receipt */}
        <div className="mt-6 text-center">
          <button className="inline-flex items-center text-brand-500 hover:text-brand-600 dark:text-brand-400 dark:hover:text-brand-300">
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            Download Receipt
          </button>
        </div>
      </div>
    </>
  );
};

export default PaymentSuccess;
