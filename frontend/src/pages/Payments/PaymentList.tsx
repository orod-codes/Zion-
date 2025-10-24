import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { useI18n } from '../../i18n/I18nContext';
import { useAuth } from '../../context/AuthContext';
import { fmsApiService } from '../../services/fmsApiService';
import PageMeta from '../../components/common/PageMeta';
import DataTable, { Column } from '../../components/ui/DataTable';
import SkeletonLoader from '../../components/ui/SkeletonLoader';
import { useToastHelpers } from '../../components/ui/Toast';

interface Payment {
  id: string;
  paymentId: string;
  orderId: string;
  orderNumber: string;
  customer: {
    id: string;
    name: string;
    email: string;
    phone: string;
  };
  amount: number;
  currency: string;
  method: 'telebirr' | 'm-pesa' | 'cbe-birr' | 'bank-transfer' | 'cash';
  status: 'pending' | 'processing' | 'completed' | 'failed' | 'cancelled' | 'refunded';
  transactionId?: string;
  reference?: string;
  description: string;
  metadata?: {
    phoneNumber?: string;
    accountNumber?: string;
    bankName?: string;
  };
  processedAt?: string;
  createdAt: string;
  updatedAt: string;
}

const PaymentList: React.FC = () => {
  const { t } = useI18n();
  const { user } = useAuth();
  const navigate = useNavigate();
  const { success, error } = useToastHelpers();
  
  const [payments, setPayments] = useState<Payment[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedPayments, setSelectedPayments] = useState<Payment[]>([]);
  const [filterStatus, setFilterStatus] = useState<string>('');
  const [filterMethod, setFilterMethod] = useState<string>('');

  useEffect(() => {
    fetchPayments();
  }, []);

  const fetchPayments = async () => {
    try {
      setLoading(true);
      // Mock data for demonstration
      const mockPayments: Payment[] = [
        {
          id: '1',
          paymentId: 'PAY-2024-001',
          orderId: '1',
          orderNumber: 'ORD-2024-001',
          customer: {
            id: '1',
            name: 'Alemayehu Kebede',
            email: 'alemayehu@example.com',
            phone: '+251911234567',
          },
          amount: 250,
          currency: 'ETB',
          method: 'telebirr',
          status: 'completed',
          transactionId: 'TXN-001-2024',
          reference: 'REF-001-2024',
          description: 'Payment for Fresh Organic Tomatoes',
          metadata: {
            phoneNumber: '+251911234567',
          },
          processedAt: '2024-03-15T10:30:00Z',
          createdAt: '2024-03-15T10:00:00Z',
          updatedAt: '2024-03-15T10:30:00Z',
        },
        {
          id: '2',
          paymentId: 'PAY-2024-002',
          orderId: '2',
          orderNumber: 'ORD-2024-002',
          customer: {
            id: '2',
            name: 'Meron Tesfaye',
            email: 'meron@example.com',
            phone: '+251922345678',
          },
          amount: 150000,
          currency: 'ETB',
          method: 'bank-transfer',
          status: 'processing',
          reference: 'REF-002-2024',
          description: 'Payment for Prime Agricultural Land',
          metadata: {
            accountNumber: '1000123456789',
            bankName: 'Commercial Bank of Ethiopia',
          },
          createdAt: '2024-03-16T09:00:00Z',
          updatedAt: '2024-03-16T11:15:00Z',
        },
        {
          id: '3',
          paymentId: 'PAY-2024-003',
          orderId: '3',
          orderNumber: 'ORD-2024-003',
          customer: {
            id: '3',
            name: 'Tewodros Assefa',
            email: 'tewodros@example.com',
            phone: '+251933456789',
          },
          amount: 1140,
          currency: 'ETB',
          method: 'cbe-birr',
          status: 'completed',
          transactionId: 'TXN-003-2024',
          reference: 'REF-003-2024',
          description: 'Payment for Coffee Beans and Honey',
          metadata: {
            phoneNumber: '+251933456789',
          },
          processedAt: '2024-03-17T08:15:00Z',
          createdAt: '2024-03-17T08:00:00Z',
          updatedAt: '2024-03-17T08:15:00Z',
        },
        {
          id: '4',
          paymentId: 'PAY-2024-004',
          orderId: '4',
          orderNumber: 'ORD-2024-004',
          customer: {
            id: '4',
            name: 'Selamawit Gebre',
            email: 'selamawit@example.com',
            phone: '+251944567890',
          },
          amount: 500,
          currency: 'ETB',
          method: 'm-pesa',
          status: 'failed',
          reference: 'REF-004-2024',
          description: 'Payment for Fresh Vegetables',
          metadata: {
            phoneNumber: '+251944567890',
          },
          createdAt: '2024-03-18T14:00:00Z',
          updatedAt: '2024-03-18T14:05:00Z',
        },
        {
          id: '5',
          paymentId: 'PAY-2024-005',
          orderId: '5',
          orderNumber: 'ORD-2024-005',
          customer: {
            id: '5',
            name: 'Kebede Hailu',
            email: 'kebede@example.com',
            phone: '+251955678901',
          },
          amount: 2000,
          currency: 'ETB',
          method: 'cash',
          status: 'completed',
          reference: 'REF-005-2024',
          description: 'Cash payment for Farm Equipment',
          processedAt: '2024-03-19T16:00:00Z',
          createdAt: '2024-03-19T15:45:00Z',
          updatedAt: '2024-03-19T16:00:00Z',
        },
      ];
      
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      setPayments(mockPayments);
    } catch (err) {
      error('Failed to load payments', 'Please try again later');
      console.error('Failed to fetch payments:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleRetryPayment = async (paymentId: string) => {
    try {
      // In a real app, you would call the API here
      // await fmsApiService.post(`/payments/${paymentId}/retry`);
      
      setPayments(prev => prev.map(payment => 
        payment.id === paymentId ? { ...payment, status: 'processing' } : payment
      ));
      success('Payment retry initiated');
    } catch (err) {
      error('Failed to retry payment', 'Please try again');
      console.error('Failed to retry payment:', err);
    }
  };

  const handleRefundPayment = async (paymentId: string) => {
    try {
      // In a real app, you would call the API here
      // await fmsApiService.post(`/payments/${paymentId}/refund`);
      
      setPayments(prev => prev.map(payment => 
        payment.id === paymentId ? { ...payment, status: 'refunded' } : payment
      ));
      success('Payment refunded successfully');
    } catch (err) {
      error('Failed to refund payment', 'Please try again');
      console.error('Failed to refund payment:', err);
    }
  };

  const getStatusBadge = (status: Payment['status']) => {
    const statusConfig = {
      pending: { color: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200', label: 'Pending' },
      processing: { color: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200', label: 'Processing' },
      completed: { color: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200', label: 'Completed' },
      failed: { color: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200', label: 'Failed' },
      cancelled: { color: 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200', label: 'Cancelled' },
      refunded: { color: 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200', label: 'Refunded' },
    };

    const config = statusConfig[status];
    return (
      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${config.color}`}>
        {config.label}
      </span>
    );
  };

  const getMethodBadge = (method: Payment['method']) => {
    const methodConfig = {
      'telebirr': { color: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200', label: 'Telebirr' },
      'm-pesa': { color: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200', label: 'M-Pesa' },
      'cbe-birr': { color: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200', label: 'CBE Birr' },
      'bank-transfer': { color: 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200', label: 'Bank Transfer' },
      'cash': { color: 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200', label: 'Cash' },
    };

    const config = methodConfig[method];
    return (
      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${config.color}`}>
        {config.label}
      </span>
    );
  };

  const formatPrice = (amount: number, currency: string) => {
    return new Intl.NumberFormat('en-ET', {
      style: 'currency',
      currency: currency,
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const statusOptions = ['All', 'Pending', 'Processing', 'Completed', 'Failed', 'Cancelled', 'Refunded'];
  const methodOptions = ['All', 'Telebirr', 'M-Pesa', 'CBE Birr', 'Bank Transfer', 'Cash'];

  const columns: Column<Payment>[] = [
    {
      key: 'paymentId',
      title: 'Payment ID',
      render: (value, row) => (
        <div>
          <div className="font-medium text-gray-900 dark:text-gray-100">{value}</div>
          <div className="text-sm text-gray-500 dark:text-gray-400">
            Order: {row.orderNumber}
          </div>
        </div>
      ),
      sortable: true,
    },
    {
      key: 'customer',
      title: 'Customer',
      render: (value) => (
        <div>
          <div className="font-medium text-gray-900 dark:text-gray-100">{(value as any).name}</div>
          <div className="text-sm text-gray-500 dark:text-gray-400">{(value as any).email}</div>
        </div>
      ),
      sortable: true,
    },
    {
      key: 'amount',
      title: 'Amount',
      render: (value, row) => (
        <div>
          <div className="font-medium text-gray-900 dark:text-gray-100">
            {formatPrice(value as number, row.currency)}
          </div>
          <div className="text-sm text-gray-500 dark:text-gray-400">
            {getMethodBadge(row.method)}
          </div>
        </div>
      ),
      sortable: true,
    },
    {
      key: 'status',
      title: 'Status',
      render: (value) => getStatusBadge(value as Payment['status']),
      sortable: true,
    },
    {
      key: 'transactionId',
      title: 'Transaction',
      render: (value, row) => (
        <div>
          {value ? (
            <div className="font-medium text-gray-900 dark:text-gray-100">{value}</div>
          ) : (
            <div className="text-sm text-gray-500 dark:text-gray-400">No transaction ID</div>
          )}
          {row.processedAt && (
            <div className="text-sm text-gray-500 dark:text-gray-400">
              {new Date(row.processedAt).toLocaleDateString()}
            </div>
          )}
        </div>
      ),
    },
    {
      key: 'actions',
      title: t('common.actions'),
      render: (_, row) => (
        <div className="flex items-center gap-2">
          <button
            onClick={() => navigate(`/payments/${row.id}`)}
            className="text-brand-500 hover:text-brand-600 dark:text-brand-400 dark:hover:text-brand-300"
            title={t('common.view')}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            </svg>
          </button>
          {row.status === 'failed' && (
            <button
              onClick={() => handleRetryPayment(row.id)}
              className="text-blue-500 hover:text-blue-600 dark:text-blue-400 dark:hover:text-blue-300"
              title="Retry Payment"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
            </button>
          )}
          {row.status === 'completed' && (
            <button
              onClick={() => handleRefundPayment(row.id)}
              className="text-purple-500 hover:text-purple-600 dark:text-purple-400 dark:hover:text-purple-300"
              title="Refund Payment"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6" />
              </svg>
            </button>
          )}
        </div>
      ),
    },
  ];

  const filteredPayments = payments.filter(payment => {
    const statusMatch = !filterStatus || filterStatus === 'All' || payment.status === filterStatus.toLowerCase();
    const methodMatch = !filterMethod || filterMethod === 'All' || payment.method === filterMethod.toLowerCase().replace(' ', '-');
    
    return statusMatch && methodMatch;
  });

  if (loading) {
    return (
      <div className="p-6">
        <div className="mb-6">
          <SkeletonLoader variant="text" width="200px" height="2rem" />
          <SkeletonLoader variant="text" width="400px" height="1rem" className="mt-2" />
        </div>
        <SkeletonLoader variant="table" rows={5} columns={6} />
      </div>
    );
  }

  return (
    <>
      <PageMeta
        title="Payment Management | FMS Ethiopia"
        description="Track and manage payment transactions and processing"
      />
      
      <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 dark:from-gray-900 dark:via-green-900 dark:to-emerald-900 p-6 space-y-8">
        {/* Animated Background Elements */}
        <div className="fixed inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-green-400/20 to-emerald-400/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-br from-teal-400/20 to-cyan-400/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-br from-emerald-400/10 to-green-400/10 rounded-full blur-3xl animate-pulse delay-500"></div>
        </div>

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 relative z-10">
          <div className="relative bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border border-white/20 fms-animate-fade-in">
            <div className="absolute inset-0 bg-gradient-to-br from-green-500/5 to-emerald-500/5 rounded-3xl"></div>
            <div className="relative z-10">
              <h1 className="text-4xl font-bold bg-gradient-to-r from-green-600 via-emerald-600 to-teal-600 bg-clip-text text-transparent mb-2">
                Payment Management 💳
              </h1>
              <p className="text-gray-600 dark:text-gray-400 text-lg">
                Track and manage payment transactions across all channels
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-3 fms-animate-slide-up">
            <button
              onClick={() => console.log('Export payments')}
              className="group relative px-6 py-3 bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/30 dark:to-blue-800/30 text-blue-700 dark:text-blue-300 font-semibold rounded-2xl hover:from-blue-100 hover:to-blue-200 dark:hover:from-blue-800/40 dark:hover:to-blue-700/40 transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 shadow-lg hover:shadow-xl"
            >
              <svg className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              {t('common.export')}
            </button>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 fms-animate-slide-up relative z-10">
          <div className="group relative bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border border-white/20 transition-all duration-300 transform hover:scale-105 hover:-translate-y-2 hover:shadow-3xl">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-blue-500/5 rounded-3xl opacity-0 group-hover:opacity-100"></div>
            <div className="relative z-10">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Payments</p>
                  <p className="text-3xl font-bold group-hover:text-blue-600 dark:group-hover:text-blue-400">{payments.length}</p>
                </div>
                <div className="p-3 rounded-2xl bg-gradient-to-br from-blue-100 to-blue-200 dark:from-blue-900 dark:to-blue-800 group-hover:scale-110 transition-transform duration-300">
                  <svg className="w-6 h-6 text-blue-600 dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
          
          <div className="group relative bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border border-white/20 transition-all duration-300 transform hover:scale-105 hover:-translate-y-2 hover:shadow-3xl">
            <div className="absolute inset-0 bg-gradient-to-br from-green-500/5 to-green-500/5 rounded-3xl opacity-0 group-hover:opacity-100"></div>
            <div className="relative z-10">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Completed</p>
                  <p className="text-3xl font-bold group-hover:text-green-600 dark:group-hover:text-green-400">
                    {payments.filter(p => p.status === 'completed').length}
                  </p>
                </div>
                <div className="p-3 rounded-2xl bg-gradient-to-br from-green-100 to-green-200 dark:from-green-900 dark:to-green-800 group-hover:scale-110 transition-transform duration-300">
                  <svg className="w-6 h-6 text-green-600 dark:text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
          
          <div className="group relative bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border border-white/20 transition-all duration-300 transform hover:scale-105 hover:-translate-y-2 hover:shadow-3xl">
            <div className="absolute inset-0 bg-gradient-to-br from-yellow-500/5 to-yellow-500/5 rounded-3xl opacity-0 group-hover:opacity-100"></div>
            <div className="relative z-10">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Pending</p>
                  <p className="text-3xl font-bold group-hover:text-yellow-600 dark:group-hover:text-yellow-400">
                    {payments.filter(p => p.status === 'pending' || p.status === 'processing').length}
                  </p>
                </div>
                <div className="p-3 rounded-2xl bg-gradient-to-br from-yellow-100 to-yellow-200 dark:from-yellow-900 dark:to-yellow-800 group-hover:scale-110 transition-transform duration-300">
                  <svg className="w-6 h-6 text-yellow-600 dark:text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
          
          <div className="group relative bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border border-white/20 transition-all duration-300 transform hover:scale-105 hover:-translate-y-2 hover:shadow-3xl">
            <div className="absolute inset-0 bg-gradient-to-br from-red-500/5 to-red-500/5 rounded-3xl opacity-0 group-hover:opacity-100"></div>
            <div className="relative z-10">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Failed</p>
                  <p className="text-3xl font-bold group-hover:text-red-600 dark:group-hover:text-red-400">
                    {payments.filter(p => p.status === 'failed').length}
                  </p>
                </div>
                <div className="p-3 rounded-2xl bg-gradient-to-br from-red-100 to-red-200 dark:from-red-900 dark:to-red-800 group-hover:scale-110 transition-transform duration-300">
                  <svg className="w-6 h-6 text-red-600 dark:text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="relative bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border border-white/20 fms-animate-slide-up relative z-10">
          <div className="absolute inset-0 bg-gradient-to-br from-green-500/5 to-emerald-500/5 rounded-3xl"></div>
          <div className="relative z-10">
            <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-6">🔍 Filters</h3>
            <div className="flex flex-wrap items-center gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Payment Status
                </label>
                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                  className="px-4 py-2 bg-white/80 dark:bg-gray-700/80 border border-gray-200 dark:border-gray-600 rounded-xl text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-300 w-48"
                >
                  <option value="">All Status</option>
                  {statusOptions.slice(1).map(status => (
                    <option key={status} value={status.toLowerCase()}>{status}</option>
                  ))}
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Payment Method
                </label>
                <select
                  value={filterMethod}
                  onChange={(e) => setFilterMethod(e.target.value)}
                  className="px-4 py-2 bg-white/80 dark:bg-gray-700/80 border border-gray-200 dark:border-gray-600 rounded-xl text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-300 w-48"
                >
                  <option value="">All Methods</option>
                  {methodOptions.slice(1).map(method => (
                    <option key={method} value={method.toLowerCase().replace(' ', '-')}>{method}</option>
                  ))}
                </select>
              </div>
              
              <div className="flex items-end">
                <button
                  onClick={() => {
                    setFilterStatus('');
                    setFilterMethod('');
                  }}
                  className="px-6 py-2 bg-gradient-to-r from-gray-500 to-gray-600 text-white font-semibold rounded-xl hover:from-gray-600 hover:to-gray-700 transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 shadow-lg hover:shadow-xl"
                >
                  Clear Filters
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Data Table */}
        <div className="relative bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border border-white/20 fms-animate-fade-in relative z-10">
          <div className="absolute inset-0 bg-gradient-to-br from-green-500/5 to-emerald-500/5 rounded-3xl"></div>
          <div className="relative z-10">
            <DataTable
              data={filteredPayments}
              columns={columns}
              loading={loading}
              emptyMessage="No payments found."
              searchable={true}
              sortable={true}
              filterable={true}
              pagination={true}
              pageSize={10}
              selectable={false}
              onRowClick={(payment) => navigate(`/payments/${payment.id}`)}
              className="fms-animate-fade-in"
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default PaymentList;
