import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { useI18n } from '../../i18n/I18nContext';
import { useAuth } from '../../context/AuthContext';
import { fmsApiService } from '../../services/fmsApiService';
import PageMeta from '../../components/common/PageMeta';
import DataTable, { Column } from '../../components/ui/DataTable';
import SkeletonLoader from '../../components/ui/SkeletonLoader';
import { useToastHelpers } from '../../components/ui/Toast';

interface Order {
  id: string;
  orderNumber: string;
  customer: {
    id: string;
    name: string;
    email: string;
    phone: string;
    type: 'buyer' | 'investor' | 'farmer';
  };
  items: {
    id: string;
    name: string;
    type: 'product' | 'land' | 'service';
    quantity: number;
    unit: string;
    price: number;
    total: number;
  }[];
  totalAmount: number;
  currency: string;
  status: 'pending' | 'confirmed' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  paymentStatus: 'pending' | 'paid' | 'failed' | 'refunded';
  paymentMethod: 'telebirr' | 'm-pesa' | 'cbe-birr' | 'bank-transfer' | 'cash';
  shippingAddress: {
    street: string;
    city: string;
    region: string;
    postalCode: string;
    country: string;
  };
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

const OrderList: React.FC = () => {
  const { t } = useI18n();
  const { user } = useAuth();
  const navigate = useNavigate();
  const { success, error } = useToastHelpers();
  
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedOrders, setSelectedOrders] = useState<Order[]>([]);
  const [filterStatus, setFilterStatus] = useState<string>('');
  const [filterPaymentStatus, setFilterPaymentStatus] = useState<string>('');

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      // Mock data for demonstration
      const mockOrders: Order[] = [
        {
          id: '1',
          orderNumber: 'ORD-2024-001',
          customer: {
            id: '1',
            name: 'Alemayehu Kebede',
            email: 'alemayehu@example.com',
            phone: '+251911234567',
            type: 'buyer',
          },
          items: [
            {
              id: '1',
              name: 'Fresh Organic Tomatoes',
              type: 'product',
              quantity: 10,
              unit: 'kg',
              price: 25,
              total: 250,
            },
          ],
          totalAmount: 250,
          currency: 'ETB',
          status: 'confirmed',
          paymentStatus: 'paid',
          paymentMethod: 'telebirr',
          shippingAddress: {
            street: 'Bole Road, House No. 123',
            city: 'Addis Ababa',
            region: 'Addis Ababa',
            postalCode: '1000',
            country: 'Ethiopia',
          },
          notes: 'Please deliver in the morning',
          createdAt: '2024-03-15T10:00:00Z',
          updatedAt: '2024-03-15T14:30:00Z',
        },
        {
          id: '2',
          orderNumber: 'ORD-2024-002',
          customer: {
            id: '2',
            name: 'Meron Tesfaye',
            email: 'meron@example.com',
            phone: '+251922345678',
            type: 'investor',
          },
          items: [
            {
              id: '2',
              name: 'Prime Agricultural Land - Oromia',
              type: 'land',
              quantity: 1,
              unit: 'hectare',
              price: 150000,
              total: 150000,
            },
          ],
          totalAmount: 150000,
          currency: 'ETB',
          status: 'processing',
          paymentStatus: 'pending',
          paymentMethod: 'bank-transfer',
          shippingAddress: {
            street: 'Kazanchis, Office Building',
            city: 'Addis Ababa',
            region: 'Addis Ababa',
            postalCode: '1000',
            country: 'Ethiopia',
          },
          createdAt: '2024-03-16T09:00:00Z',
          updatedAt: '2024-03-16T11:15:00Z',
        },
        {
          id: '3',
          orderNumber: 'ORD-2024-003',
          customer: {
            id: '3',
            name: 'Tewodros Assefa',
            email: 'tewodros@example.com',
            phone: '+251933456789',
            type: 'farmer',
          },
          items: [
            {
              id: '3',
              name: 'Premium Coffee Beans',
              type: 'product',
              quantity: 5,
              unit: 'kg',
              price: 180,
              total: 900,
            },
            {
              id: '4',
              name: 'Organic Honey',
              type: 'product',
              quantity: 2,
              unit: 'jar',
              price: 120,
              total: 240,
            },
          ],
          totalAmount: 1140,
          currency: 'ETB',
          status: 'delivered',
          paymentStatus: 'paid',
          paymentMethod: 'cbe-birr',
          shippingAddress: {
            street: 'Arat Kilo, House No. 456',
            city: 'Addis Ababa',
            region: 'Addis Ababa',
            postalCode: '1000',
            country: 'Ethiopia',
          },
          createdAt: '2024-03-17T08:00:00Z',
          updatedAt: '2024-03-18T16:45:00Z',
        },
      ];
      
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      setOrders(mockOrders);
    } catch (err) {
      error('Failed to load orders', 'Please try again later');
      console.error('Failed to fetch orders:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (orderId: string, newStatus: Order['status']) => {
    try {
      // In a real app, you would call the API here
      // await fmsApiService.put(`/orders/${orderId}`, { status: newStatus });
      
      setOrders(prev => prev.map(order => 
        order.id === orderId ? { ...order, status: newStatus } : order
      ));
      success(`Order status updated to ${newStatus}`);
    } catch (err) {
      error('Failed to update order status', 'Please try again');
      console.error('Failed to update order status:', err);
    }
  };

  const getStatusBadge = (status: Order['status']) => {
    const statusConfig = {
      pending: { color: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200', label: 'Pending' },
      confirmed: { color: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200', label: 'Confirmed' },
      processing: { color: 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200', label: 'Processing' },
      shipped: { color: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-200', label: 'Shipped' },
      delivered: { color: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200', label: 'Delivered' },
      cancelled: { color: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200', label: 'Cancelled' },
    };

    const config = statusConfig[status];
    return (
      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${config.color}`}>
        {config.label}
      </span>
    );
  };

  const getPaymentStatusBadge = (paymentStatus: Order['paymentStatus']) => {
    const statusConfig = {
      pending: { color: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200', label: 'Pending' },
      paid: { color: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200', label: 'Paid' },
      failed: { color: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200', label: 'Failed' },
      refunded: { color: 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200', label: 'Refunded' },
    };

    const config = statusConfig[paymentStatus];
    return (
      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${config.color}`}>
        {config.label}
      </span>
    );
  };

  const getPaymentMethodLabel = (method: Order['paymentMethod']) => {
    const methodLabels = {
      'telebirr': 'Telebirr',
      'm-pesa': 'M-Pesa',
      'cbe-birr': 'CBE Birr',
      'bank-transfer': 'Bank Transfer',
      'cash': 'Cash',
    };
    return methodLabels[method] || method;
  };

  const formatPrice = (amount: number, currency: string) => {
    return new Intl.NumberFormat('en-ET', {
      style: 'currency',
      currency: currency,
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const statusOptions = ['All', 'Pending', 'Confirmed', 'Processing', 'Shipped', 'Delivered', 'Cancelled'];
  const paymentStatusOptions = ['All', 'Pending', 'Paid', 'Failed', 'Refunded'];

  const columns: Column<Order>[] = [
    {
      key: 'orderNumber',
      title: 'Order #',
      render: (value, row) => (
        <div>
          <div className="font-medium text-gray-900 dark:text-gray-100">{value}</div>
          <div className="text-sm text-gray-500 dark:text-gray-400">
            {new Date(row.createdAt).toLocaleDateString()}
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
          <div className="text-sm text-gray-500 dark:text-gray-400 capitalize">{(value as any).type}</div>
        </div>
      ),
      sortable: true,
    },
    {
      key: 'items',
      title: 'Items',
      render: (value) => (
        <div>
          <div className="font-medium text-gray-900 dark:text-gray-100">
            {(value as any[]).length} item{(value as any[]).length !== 1 ? 's' : ''}
          </div>
          <div className="text-sm text-gray-500 dark:text-gray-400">
            {(value as any[]).map(item => item.name).join(', ')}
          </div>
        </div>
      ),
    },
    {
      key: 'totalAmount',
      title: 'Total',
      render: (value, row) => (
        <div>
          <div className="font-medium text-gray-900 dark:text-gray-100">
            {formatPrice(value as number, row.currency)}
          </div>
          <div className="text-sm text-gray-500 dark:text-gray-400">
            {getPaymentMethodLabel(row.paymentMethod)}
          </div>
        </div>
      ),
      sortable: true,
    },
    {
      key: 'status',
      title: 'Status',
      render: (value) => getStatusBadge(value as Order['status']),
      sortable: true,
    },
    {
      key: 'paymentStatus',
      title: 'Payment',
      render: (value) => getPaymentStatusBadge(value as Order['paymentStatus']),
      sortable: true,
    },
    {
      key: 'actions',
      title: t('common.actions'),
      render: (_, row) => (
        <div className="flex items-center gap-2">
          <button
            onClick={() => navigate(`/orders/${row.id}`)}
            className="text-brand-500 hover:text-brand-600 dark:text-brand-400 dark:hover:text-brand-300"
            title={t('common.view')}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            </svg>
          </button>
          {row.status === 'pending' && (
            <button
              onClick={() => handleStatusChange(row.id, 'confirmed')}
              className="text-green-500 hover:text-green-600 dark:text-green-400 dark:hover:text-green-300"
              title="Confirm Order"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </button>
          )}
          {row.status === 'confirmed' && (
            <button
              onClick={() => handleStatusChange(row.id, 'processing')}
              className="text-blue-500 hover:text-blue-600 dark:text-blue-400 dark:hover:text-blue-300"
              title="Start Processing"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
            </button>
          )}
        </div>
      ),
    },
  ];

  const filteredOrders = orders.filter(order => {
    const statusMatch = !filterStatus || filterStatus === 'All' || order.status === filterStatus.toLowerCase();
    const paymentStatusMatch = !filterPaymentStatus || filterPaymentStatus === 'All' || order.paymentStatus === filterPaymentStatus.toLowerCase();
    
    return statusMatch && paymentStatusMatch;
  });

  if (loading) {
    return (
      <div className="p-6">
        <div className="mb-6">
          <SkeletonLoader variant="text" width="200px" height="2rem" />
          <SkeletonLoader variant="text" width="400px" height="1rem" className="mt-2" />
        </div>
        <SkeletonLoader variant="table" rows={5} columns={7} />
      </div>
    );
  }

  return (
    <>
      <PageMeta
        title="Order Management | FMS Ethiopia"
        description="Manage orders, track shipments, and process payments"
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
                Order Management 📦
              </h1>
              <p className="text-gray-600 dark:text-gray-400 text-lg">
                Track and manage customer orders and payments
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-3 fms-animate-slide-up">
            <button
              onClick={() => console.log('Export orders')}
              className="group relative px-6 py-3 bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/30 dark:to-blue-800/30 text-blue-700 dark:text-blue-300 font-semibold rounded-2xl hover:from-blue-100 hover:to-blue-200 dark:hover:from-blue-800/40 dark:hover:to-blue-700/40 transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 shadow-lg hover:shadow-xl"
            >
              <svg className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              {t('common.export')}
            </button>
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
                  Order Status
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
                  Payment Status
                </label>
                <select
                  value={filterPaymentStatus}
                  onChange={(e) => setFilterPaymentStatus(e.target.value)}
                  className="px-4 py-2 bg-white/80 dark:bg-gray-700/80 border border-gray-200 dark:border-gray-600 rounded-xl text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-300 w-48"
                >
                  <option value="">All Payment Status</option>
                  {paymentStatusOptions.slice(1).map(status => (
                    <option key={status} value={status.toLowerCase()}>{status}</option>
                  ))}
                </select>
              </div>
              
              <div className="flex items-end">
                <button
                  onClick={() => {
                    setFilterStatus('');
                    setFilterPaymentStatus('');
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
              data={filteredOrders}
              columns={columns}
              loading={loading}
              emptyMessage="No orders found."
              searchable={true}
              sortable={true}
              filterable={true}
              pagination={true}
              pageSize={10}
              selectable={false}
              onRowClick={(order) => navigate(`/orders/${order.id}`)}
              className="fms-animate-fade-in"
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default OrderList;