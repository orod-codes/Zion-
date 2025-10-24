import React, { useState, useEffect } from 'react';
import { useI18n } from '../../i18n/I18nContext';
import { useAuth } from '../../context/AuthContext';
import { fmsApiService } from '../../services/fmsApiService';
import PageMeta from '../../components/common/PageMeta';
import MetricCard from '../../components/dashboard/MetricCard';
import ChartWidget from '../../components/dashboard/ChartWidget';
import ActivityFeed from '../../components/dashboard/ActivityFeed';
import SkeletonLoader from '../../components/ui/SkeletonLoader';

interface AnalyticsData {
  overview: {
    totalRevenue: number;
    totalOrders: number;
    totalCustomers: number;
    totalProducts: number;
    revenueGrowth: number;
    ordersGrowth: number;
    customersGrowth: number;
    productsGrowth: number;
  };
  salesData: {
    labels: string[];
    datasets: {
      label: string;
      data: number[];
      borderColor: string;
      backgroundColor: string;
    }[];
  };
  revenueData: {
    labels: string[];
    datasets: {
      label: string;
      data: number[];
      borderColor: string;
      backgroundColor: string;
    }[];
  };
  topProducts: {
    id: string;
    name: string;
    sales: number;
    revenue: number;
    growth: number;
  }[];
  topCustomers: {
    id: string;
    name: string;
    orders: number;
    totalSpent: number;
    lastOrder: string;
  }[];
  recentActivities: {
    id: string;
    type: 'order' | 'payment' | 'product' | 'user';
    description: string;
    timestamp: string;
    user: string;
  }[];
}

const AnalyticsDashboard: React.FC = () => {
  const { t } = useI18n();
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [analyticsData, setAnalyticsData] = useState<AnalyticsData | null>(null);
  const [timeRange, setTimeRange] = useState<'7d' | '30d' | '90d' | '1y'>('30d');

  useEffect(() => {
    fetchAnalyticsData();
  }, [timeRange]);

  const fetchAnalyticsData = async () => {
    try {
      setLoading(true);
      // In a real app, you would call the API here
      // const response = await fmsApiService.get(`/analytics/dashboard?range=${timeRange}`);
      // setAnalyticsData(response.data);
      
      // Mock data for demonstration
      const mockData: AnalyticsData = {
        overview: {
          totalRevenue: 2450000,
          totalOrders: 1247,
          totalCustomers: 892,
          totalProducts: 156,
          revenueGrowth: 12.5,
          ordersGrowth: 8.3,
          customersGrowth: 15.2,
          productsGrowth: 5.7,
        },
        salesData: {
          labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
          datasets: [
            {
              label: 'Sales',
              data: [120, 190, 300, 500, 200, 300],
              borderColor: 'rgb(34, 197, 94)',
              backgroundColor: 'rgba(34, 197, 94, 0.1)',
            },
          ],
        },
        revenueData: {
          labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
          datasets: [
            {
              label: 'Revenue (ETB)',
              data: [450000, 520000, 680000, 890000, 720000, 850000],
              borderColor: 'rgb(59, 130, 246)',
              backgroundColor: 'rgba(59, 130, 246, 0.1)',
            },
          ],
        },
        topProducts: [
          {
            id: '1',
            name: 'Fresh Organic Tomatoes',
            sales: 245,
            revenue: 61250,
            growth: 15.2,
          },
          {
            id: '2',
            name: 'Premium Coffee Beans',
            sales: 189,
            revenue: 34020,
            growth: 8.7,
          },
          {
            id: '3',
            name: 'Organic Honey',
            sales: 156,
            revenue: 18720,
            growth: 22.1,
          },
          {
            id: '4',
            name: 'Fresh Lettuce',
            sales: 134,
            revenue: 2010,
            growth: 5.3,
          },
        ],
        topCustomers: [
          {
            id: '1',
            name: 'Alemayehu Kebede',
            orders: 23,
            totalSpent: 45600,
            lastOrder: '2024-03-15',
          },
          {
            id: '2',
            name: 'Meron Tesfaye',
            orders: 18,
            totalSpent: 38900,
            lastOrder: '2024-03-14',
          },
          {
            id: '3',
            name: 'Tewodros Assefa',
            orders: 15,
            totalSpent: 32100,
            lastOrder: '2024-03-13',
          },
          {
            id: '4',
            name: 'Selamawit Gebre',
            orders: 12,
            totalSpent: 28900,
            lastOrder: '2024-03-12',
          },
        ],
        recentActivities: [
          {
            id: '1',
            type: 'order',
            description: 'New order #ORD-2024-001 from Alemayehu Kebede',
            timestamp: '2024-03-15T10:30:00Z',
            user: 'System',
          },
          {
            id: '2',
            type: 'payment',
            description: 'Payment completed for order #ORD-2024-002 via Telebirr',
            timestamp: '2024-03-15T09:15:00Z',
            user: 'Payment Gateway',
          },
          {
            id: '3',
            type: 'product',
            description: 'New product "Fresh Carrots" added by Selamawit Gebre',
            timestamp: '2024-03-15T08:45:00Z',
            user: 'Selamawit Gebre',
          },
          {
            id: '4',
            type: 'user',
            description: 'New customer registration: Tewodros Assefa',
            timestamp: '2024-03-15T07:20:00Z',
            user: 'System',
          },
          {
            id: '5',
            type: 'order',
            description: 'Order #ORD-2024-003 delivered successfully',
            timestamp: '2024-03-14T16:30:00Z',
            user: 'Delivery Team',
          },
        ],
      };
      
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      setAnalyticsData(mockData);
    } catch (err) {
      console.error('Failed to fetch analytics data:', err);
    } finally {
      setLoading(false);
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-ET', {
      style: 'currency',
      currency: 'ETB',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const formatGrowth = (growth: number) => {
    const isPositive = growth >= 0;
    return {
      value: `${isPositive ? '+' : ''}${growth.toFixed(1)}%`,
      color: isPositive ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400',
      icon: isPositive ? '↗' : '↘',
    };
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 dark:from-gray-900 dark:via-green-900 dark:to-emerald-900 p-6 space-y-8">
        {/* Animated Background Elements */}
        <div className="fixed inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-green-400/20 to-emerald-400/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-br from-teal-400/20 to-cyan-400/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-br from-emerald-400/10 to-green-400/10 rounded-full blur-3xl animate-pulse delay-500"></div>
        </div>

        <div className="relative z-10">
          <div className="mb-6">
            <SkeletonLoader variant="text" width="200px" height="2rem" />
            <SkeletonLoader variant="text" width="400px" height="1rem" className="mt-2" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {[...Array(4)].map((_, i) => (
              <SkeletonLoader key={i} variant="card" height="120px" />
            ))}
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {[...Array(4)].map((_, i) => (
              <SkeletonLoader key={i} variant="card" height="300px" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (!analyticsData) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 dark:from-gray-900 dark:via-green-900 dark:to-emerald-900 flex items-center justify-center">
        {/* Animated Background Elements */}
        <div className="fixed inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-green-400/20 to-emerald-400/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-br from-teal-400/20 to-cyan-400/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-br from-emerald-400/10 to-green-400/10 rounded-full blur-3xl animate-pulse delay-500"></div>
        </div>

        <div className="relative bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-3xl p-12 shadow-2xl border border-white/20 text-center relative z-10">
          <div className="absolute inset-0 bg-gradient-to-br from-green-500/5 to-emerald-500/5 rounded-3xl"></div>
          <div className="relative z-10">
            <div className="w-20 h-20 bg-gradient-to-br from-red-100 to-red-200 dark:from-red-900 dark:to-red-800 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <svg className="w-10 h-10 text-red-600 dark:text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
              </svg>
            </div>
            <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-4">
              No Analytics Data 📊
            </h2>
            <p className="text-gray-600 dark:text-gray-400 text-lg">
              Unable to load analytics data. Please try again later.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      <PageMeta
        title="Analytics Dashboard | FMS Ethiopia"
        description="Comprehensive analytics and insights for your farming business"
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
                Analytics Dashboard 📊
              </h1>
              <p className="text-gray-600 dark:text-gray-400 text-lg">
                Comprehensive insights into your farming business performance
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-3 fms-animate-slide-up">
            <select
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value as any)}
              className="px-4 py-2 bg-white/80 dark:bg-gray-700/80 border border-gray-200 dark:border-gray-600 rounded-xl text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-300 w-48"
            >
              <option value="7d">Last 7 days</option>
              <option value="30d">Last 30 days</option>
              <option value="90d">Last 90 days</option>
              <option value="1y">Last year</option>
            </select>
            
            <button
              onClick={() => console.log('Export analytics')}
              className="group relative px-6 py-3 bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/30 dark:to-blue-800/30 text-blue-700 dark:text-blue-300 font-semibold rounded-2xl hover:from-blue-100 hover:to-blue-200 dark:hover:from-blue-800/40 dark:hover:to-blue-700/40 transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 shadow-lg hover:shadow-xl"
            >
              <svg className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              Export
            </button>
          </div>
        </div>

        {/* Overview Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 fms-animate-slide-up relative z-10">
          <MetricCard
            title="Total Revenue"
            value={formatCurrency(analyticsData.overview.totalRevenue)}
            change={formatGrowth(analyticsData.overview.revenueGrowth)}
            icon="💰"
            color="green"
          />
          <MetricCard
            title="Total Orders"
            value={analyticsData.overview.totalOrders.toLocaleString()}
            change={formatGrowth(analyticsData.overview.ordersGrowth)}
            icon="📦"
            color="blue"
          />
          <MetricCard
            title="Total Customers"
            value={analyticsData.overview.totalCustomers.toLocaleString()}
            change={formatGrowth(analyticsData.overview.customersGrowth)}
            icon="👥"
            color="purple"
          />
          <MetricCard
            title="Total Products"
            value={analyticsData.overview.totalProducts.toLocaleString()}
            change={formatGrowth(analyticsData.overview.productsGrowth)}
            icon="🌾"
            color="orange"
          />
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 fms-animate-fade-in relative z-10">
          <div className="relative bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border border-white/20">
            <div className="absolute inset-0 bg-gradient-to-br from-green-500/5 to-emerald-500/5 rounded-3xl"></div>
            <div className="relative z-10">
              <ChartWidget
                title="Sales Trend"
                type="line"
                data={analyticsData.salesData}
                height={300}
              />
            </div>
          </div>
          <div className="relative bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border border-white/20">
            <div className="absolute inset-0 bg-gradient-to-br from-green-500/5 to-emerald-500/5 rounded-3xl"></div>
            <div className="relative z-10">
              <ChartWidget
                title="Revenue Trend"
                type="bar"
                data={analyticsData.revenueData}
                height={300}
              />
            </div>
          </div>
        </div>

        {/* Top Products and Customers */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 fms-animate-fade-in relative z-10">
          {/* Top Products */}
          <div className="relative bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border border-white/20">
            <div className="absolute inset-0 bg-gradient-to-br from-green-500/5 to-emerald-500/5 rounded-3xl"></div>
            <div className="relative z-10">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6">
                🏆 Top Selling Products
              </h3>
              <div className="space-y-4">
                {analyticsData.topProducts.map((product, index) => (
                  <div key={product.id} className="group flex items-center justify-between p-4 bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-700 dark:to-gray-800 rounded-2xl hover:from-green-50 hover:to-emerald-50 dark:hover:from-green-900/20 dark:hover:to-emerald-900/20 transition-all duration-300 transform hover:scale-105 hover:-translate-y-1">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-gradient-to-br from-green-100 to-emerald-100 dark:from-green-900 dark:to-emerald-900 rounded-xl flex items-center justify-center text-sm font-bold text-green-600 dark:text-green-400 group-hover:scale-110 transition-transform duration-300">
                        {index + 1}
                      </div>
                      <div>
                        <div className="font-semibold text-gray-900 dark:text-gray-100 group-hover:text-green-600 dark:group-hover:text-green-400 transition-colors duration-300">{product.name}</div>
                        <div className="text-sm text-gray-500 dark:text-gray-400">
                          {product.sales} sales • {formatCurrency(product.revenue)}
                        </div>
                      </div>
                    </div>
                    <div className={`text-sm font-bold px-3 py-1 rounded-full ${formatGrowth(product.growth).color} bg-white/80 dark:bg-gray-800/80`}>
                      {formatGrowth(product.growth).value}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Top Customers */}
          <div className="relative bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border border-white/20">
            <div className="absolute inset-0 bg-gradient-to-br from-green-500/5 to-emerald-500/5 rounded-3xl"></div>
            <div className="relative z-10">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6">
                👑 Top Customers
              </h3>
              <div className="space-y-4">
                {analyticsData.topCustomers.map((customer, index) => (
                  <div key={customer.id} className="group flex items-center justify-between p-4 bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-700 dark:to-gray-800 rounded-2xl hover:from-blue-50 hover:to-indigo-50 dark:hover:from-blue-900/20 dark:hover:to-indigo-900/20 transition-all duration-300 transform hover:scale-105 hover:-translate-y-1">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-gradient-to-br from-blue-100 to-indigo-100 dark:from-blue-900 dark:to-indigo-900 rounded-xl flex items-center justify-center text-sm font-bold text-blue-600 dark:text-blue-400 group-hover:scale-110 transition-transform duration-300">
                        {index + 1}
                      </div>
                      <div>
                        <div className="font-semibold text-gray-900 dark:text-gray-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-300">{customer.name}</div>
                        <div className="text-sm text-gray-500 dark:text-gray-400">
                          {customer.orders} orders • {formatCurrency(customer.totalSpent)}
                        </div>
                      </div>
                    </div>
                    <div className="text-sm text-gray-500 dark:text-gray-400 bg-white/80 dark:bg-gray-800/80 px-3 py-1 rounded-full">
                      {new Date(customer.lastOrder).toLocaleDateString()}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Recent Activities */}
        <div className="fms-animate-fade-in relative z-10">
          <ActivityFeed
            title="Recent Activities"
            activities={analyticsData.recentActivities.map(activity => ({
              id: activity.id,
              type: activity.type,
              title: activity.description,
              timestamp: activity.timestamp,
              user: activity.user,
            }))}
          />
        </div>
      </div>
    </>
  );
};

export default AnalyticsDashboard;