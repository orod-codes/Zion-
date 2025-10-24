import React, { useState, useEffect } from 'react';
import { Link } from 'react-router';
import MetricCard from '../../components/dashboard/MetricCard';
import ActivityFeed from '../../components/dashboard/ActivityFeed';
import ChartWidget from '../../components/dashboard/ChartWidget';
import { fmsApiService } from '../../services/fmsApiService';

const BuyerDashboard: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [dashboardData, setDashboardData] = useState({
    totalOrders: 0,
    totalSpent: 0,
    pendingOrders: 0,
    favoriteProducts: 0,
    orderGrowth: 0,
    spendingGrowth: 0,
    pendingGrowth: 0,
    favoritesGrowth: 0,
    recentActivities: [],
    spendingByCategory: [],
    orderTrends: [],
    recommendedProducts: []
  });

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      // Mock data for buyer dashboard
      const mockData = {
        totalOrders: 24,
        totalSpent: 87500,
        pendingOrders: 3,
        favoriteProducts: 8,
        orderGrowth: 18.5,
        spendingGrowth: 25.3,
        pendingGrowth: -40.0,
        favoritesGrowth: 12.7,
        recentActivities: [
          {
            id: 1,
            type: 'order_placed',
            message: 'Order placed for 50kg of fresh tomatoes',
            timestamp: '2024-12-08T10:30:00Z',
            icon: '🛒'
          },
          {
            id: 2,
            type: 'order_delivered',
            message: 'Order #1234 delivered successfully',
            timestamp: '2024-12-08T09:15:00Z',
            icon: '✅'
          },
          {
            id: 3,
            type: 'payment_completed',
            message: 'Payment of ETB 2,500 completed via Telebirr',
            timestamp: '2024-12-08T08:45:00Z',
            icon: '💳'
          },
          {
            id: 4,
            type: 'product_reviewed',
            message: 'Reviewed organic wheat flour - 5 stars',
            timestamp: '2024-12-07T16:20:00Z',
            icon: '⭐'
          }
        ],
        spendingByCategory: [
          { name: 'Vegetables', value: 35, color: '#10B981' },
          { name: 'Grains', value: 25, color: '#F59E0B' },
          { name: 'Fruits', value: 20, color: '#3B82F6' },
          { name: 'Dairy', value: 20, color: '#8B5CF6' }
        ],
        orderTrends: [
          { name: 'Jan', value: 15, color: '#10B981' },
          { name: 'Feb', value: 18, color: '#10B981' },
          { name: 'Mar', value: 22, color: '#10B981' },
          { name: 'Apr', value: 19, color: '#10B981' },
          { name: 'May', value: 25, color: '#10B981' },
          { name: 'Jun', value: 24, color: '#10B981' }
        ],
        recommendedProducts: [
          { name: 'Organic Tomatoes', price: 45, rating: 4.8, image: '🍅', category: 'Vegetables' },
          { name: 'Fresh Carrots', price: 35, rating: 4.6, image: '🥕', category: 'Vegetables' },
          { name: 'Premium Wheat', price: 120, rating: 4.9, image: '🌾', category: 'Grains' },
          { name: 'Fresh Milk', price: 25, rating: 4.7, image: '🥛', category: 'Dairy' }
        ]
      };
      
      setDashboardData(mockData);
    } catch (error) {
      console.error('Error fetching buyer dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-ET', {
      style: 'currency',
      currency: 'ETB',
      minimumFractionDigits: 0
    }).format(amount);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-red-50 to-pink-50 dark:from-gray-900 dark:via-orange-900 dark:to-red-900 p-6 space-y-8">
      {/* Animated Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-orange-200/20 rounded-full blur-3xl animate-float"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-red-200/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-pink-200/10 rounded-full blur-3xl animate-pulse"></div>
      </div>

      {/* Header */}
      <div className="relative bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border border-white/20 fms-animate-fade-in">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
              🛍️ Buyer Dashboard
            </h1>
            <p className="text-gray-600 dark:text-gray-300 mt-2">
              Browse products, manage orders, and track your purchases
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/buyer/products"
              className="px-6 py-3 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-xl font-semibold hover:from-orange-600 hover:to-red-600 transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 shadow-lg hover:shadow-xl"
            >
              Browse Products
            </Link>
            <Link
              to="/buyer/orders"
              className="px-6 py-3 bg-gradient-to-r from-pink-500 to-purple-500 text-white rounded-xl font-semibold hover:from-pink-600 hover:to-purple-600 transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 shadow-lg hover:shadow-xl"
            >
              My Orders
            </Link>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard
          title="Total Orders"
          value={dashboardData.totalOrders}
          change={dashboardData.orderGrowth}
          changeType="positive"
          icon="🛒"
          loading={loading}
        />
        <MetricCard
          title="Total Spent"
          value={formatCurrency(dashboardData.totalSpent)}
          change={dashboardData.spendingGrowth}
          changeType="positive"
          icon="💰"
          loading={loading}
        />
        <MetricCard
          title="Pending Orders"
          value={dashboardData.pendingOrders}
          change={dashboardData.pendingGrowth}
          changeType="negative"
          icon="⏳"
          loading={loading}
        />
        <MetricCard
          title="Favorite Products"
          value={dashboardData.favoriteProducts}
          change={dashboardData.favoritesGrowth}
          changeType="positive"
          icon="❤️"
          loading={loading}
        />
      </div>

      {/* Charts and Analytics */}
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Spending by Category */}
        <div className="relative bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border border-white/20 hover:shadow-3xl transition-all duration-300">
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-3">
            <span className="text-3xl">📊</span>
            Spending by Category
          </h3>
          <ChartWidget
            type="doughnut"
            data={{
              labels: dashboardData.spendingByCategory.map(item => item.name),
              datasets: [{
                data: dashboardData.spendingByCategory.map(item => item.value),
                backgroundColor: dashboardData.spendingByCategory.map(item => item.color),
                borderWidth: 0
              }]
            }}
            options={{
              responsive: true,
              maintainAspectRatio: false,
              plugins: {
                legend: {
                  position: 'bottom',
                  labels: {
                    padding: 20,
                    usePointStyle: true
                  }
                }
              }
            }}
            height={300}
          />
        </div>

        {/* Order Trends */}
        <div className="relative bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border border-white/20 hover:shadow-3xl transition-all duration-300">
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-3">
            <span className="text-3xl">📈</span>
            Order Trends
          </h3>
          <ChartWidget
            type="line"
            data={{
              labels: dashboardData.orderTrends.map(item => item.name),
              datasets: [{
                label: 'Orders',
                data: dashboardData.orderTrends.map(item => item.value),
                borderColor: '#F97316',
                backgroundColor: 'rgba(249, 115, 22, 0.1)',
                tension: 0.4,
                fill: true
              }]
            }}
            options={{
              responsive: true,
              maintainAspectRatio: false,
              plugins: {
                legend: {
                  display: false
                }
              },
              scales: {
                y: {
                  beginAtZero: true
                }
              }
            }}
            height={300}
          />
        </div>
      </div>

      {/* Bottom Section */}
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recommended Products */}
        <div className="lg:col-span-2 relative bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border border-white/20 hover:shadow-3xl transition-all duration-300">
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-3">
            <span className="text-3xl">⭐</span>
            Recommended Products
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {dashboardData.recommendedProducts.map((product, index) => (
              <div key={index} className="p-4 bg-gradient-to-r from-orange-50 to-red-50 dark:from-gray-700 dark:to-gray-600 rounded-xl hover:shadow-lg transition-all duration-300 transform hover:scale-105">
                <div className="flex items-center gap-4">
                  <div className="text-3xl">{product.image}</div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-900 dark:text-white">{product.name}</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-300">{product.category}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-yellow-500">⭐</span>
                      <span className="text-sm font-medium">{product.rating}</span>
                      <span className="text-sm font-bold text-orange-600 dark:text-orange-400">
                        {formatCurrency(product.price)}/kg
                      </span>
                    </div>
                  </div>
                  <button className="px-4 py-2 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-lg hover:from-orange-600 hover:to-red-600 transition-all duration-300">
                    Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activities */}
        <ActivityFeed
          title="Recent Activities"
          activities={dashboardData.recentActivities}
          loading={loading}
        />
      </div>

      {/* Quick Actions */}
      <div className="relative z-10 bg-gradient-to-r from-orange-500/10 to-red-500/10 backdrop-blur-sm rounded-3xl p-8 border border-orange-200/50 dark:border-orange-800/50">
        <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-3">
          <span className="text-3xl">⚡</span>
          Quick Actions
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Link
            to="/buyer/products"
            className="p-4 bg-white/80 dark:bg-gray-800/80 rounded-xl hover:shadow-lg transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 text-center"
          >
            <div className="text-3xl mb-2">🛒</div>
            <h4 className="font-semibold text-gray-900 dark:text-white">Browse Products</h4>
          </Link>
          <Link
            to="/buyer/orders"
            className="p-4 bg-white/80 dark:bg-gray-800/80 rounded-xl hover:shadow-lg transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 text-center"
          >
            <div className="text-3xl mb-2">📦</div>
            <h4 className="font-semibold text-gray-900 dark:text-white">My Orders</h4>
          </Link>
          <Link
            to="/buyer/wishlist"
            className="p-4 bg-white/80 dark:bg-gray-800/80 rounded-xl hover:shadow-lg transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 text-center"
          >
            <div className="text-3xl mb-2">❤️</div>
            <h4 className="font-semibold text-gray-900 dark:text-white">Wishlist</h4>
          </Link>
          <Link
            to="/buyer/payments"
            className="p-4 bg-white/80 dark:bg-gray-800/80 rounded-xl hover:shadow-lg transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 text-center"
          >
            <div className="text-3xl mb-2">💳</div>
            <h4 className="font-semibold text-gray-900 dark:text-white">Payments</h4>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default BuyerDashboard;
