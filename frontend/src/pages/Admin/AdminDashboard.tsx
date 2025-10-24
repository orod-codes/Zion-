import React, { useState, useEffect } from 'react';
import { Link } from 'react-router';
import MetricCard from '../../components/dashboard/MetricCard';
import ActivityFeed from '../../components/dashboard/ActivityFeed';
import ChartWidget from '../../components/dashboard/ChartWidget';
import { fmsApiService } from '../../services/fmsApiService';

const AdminDashboard: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [dashboardData, setDashboardData] = useState({
    totalUsers: 0,
    totalFarms: 0,
    totalRevenue: 0,
    systemHealth: 0,
    userGrowth: 0,
    farmGrowth: 0,
    revenueGrowth: 0,
    healthGrowth: 0,
    recentActivities: [],
    userDistribution: [],
    revenueBySector: [],
    systemMetrics: []
  });

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      // Mock data for admin dashboard
      const mockData = {
        totalUsers: 2847,
        totalFarms: 1256,
        totalRevenue: 12500000,
        systemHealth: 98.5,
        userGrowth: 12.5,
        farmGrowth: 8.3,
        revenueGrowth: 15.7,
        healthGrowth: 2.1,
        recentActivities: [
          {
            id: 1,
            type: 'user_registered',
            message: 'New farmer Alemayehu Kebede registered in Oromia region',
            timestamp: '2024-12-08T10:30:00Z',
            icon: '👤'
          },
          {
            id: 2,
            type: 'system_alert',
            message: 'High server load detected - scaling resources',
            timestamp: '2024-12-08T09:15:00Z',
            icon: '⚠️'
          },
          {
            id: 3,
            type: 'revenue_milestone',
            message: 'Monthly revenue target exceeded by 15%',
            timestamp: '2024-12-08T08:45:00Z',
            icon: '💰'
          },
          {
            id: 4,
            type: 'security_audit',
            message: 'Security audit completed - no issues found',
            timestamp: '2024-12-07T16:20:00Z',
            icon: '🔒'
          }
        ],
        userDistribution: [
          { name: 'Farmers', value: 45, color: '#10B981' },
          { name: 'Supervisors', value: 15, color: '#F59E0B' },
          { name: 'Investors', value: 20, color: '#3B82F6' },
          { name: 'Buyers', value: 20, color: '#8B5CF6' }
        ],
        revenueBySector: [
          { name: 'Crop Sales', value: 5000000, color: '#10B981' },
          { name: 'Livestock', value: 3500000, color: '#F59E0B' },
          { name: 'Land Rentals', value: 2500000, color: '#3B82F6' },
          { name: 'Processing', value: 1500000, color: '#8B5CF6' }
        ],
        systemMetrics: [
          { name: 'API Response Time', value: '120ms', status: 'good' },
          { name: 'Database Performance', value: '98.5%', status: 'excellent' },
          { name: 'Server Uptime', value: '99.9%', status: 'excellent' },
          { name: 'Active Sessions', value: '1,247', status: 'normal' }
        ]
      };
      
      setDashboardData(mockData);
    } catch (error) {
      console.error('Error fetching admin dashboard data:', error);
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

  const formatNumber = (num: number) => {
    return new Intl.NumberFormat('en-ET').format(num);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-100 p-6 space-y-8">
      {/* Animated Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-green-200/20 rounded-full blur-3xl animate-float"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-emerald-200/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-teal-200/10 rounded-full blur-3xl animate-pulse"></div>
      </div>

      {/* Header */}
      <div className="relative bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border border-white/20 fms-animate-fade-in">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">
              👑 Admin Control Center
            </h1>
            <p className="text-gray-600 dark:text-gray-300 mt-2">
              Complete system oversight, user management, and platform analytics
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/admin/users"
              className="px-6 py-3 bg-gradient-to-r from-purple-500 to-indigo-500 text-white rounded-xl font-semibold hover:from-purple-600 hover:to-indigo-600 transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 shadow-lg hover:shadow-xl"
            >
              Manage Users
            </Link>
            <Link
              to="/admin/system"
              className="px-6 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-xl font-semibold hover:from-blue-600 hover:to-cyan-600 transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 shadow-lg hover:shadow-xl"
            >
              System Settings
            </Link>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard
          title="Total Users"
          value={formatNumber(dashboardData.totalUsers)}
          change={dashboardData.userGrowth}
          changeType="positive"
          icon="👥"
          loading={loading}
        />
        <MetricCard
          title="Total Farms"
          value={formatNumber(dashboardData.totalFarms)}
          change={dashboardData.farmGrowth}
          changeType="positive"
          icon="🚜"
          loading={loading}
        />
        <MetricCard
          title="Total Revenue"
          value={formatCurrency(dashboardData.totalRevenue)}
          change={dashboardData.revenueGrowth}
          changeType="positive"
          icon="💰"
          loading={loading}
        />
        <MetricCard
          title="System Health"
          value={`${dashboardData.systemHealth}%`}
          change={dashboardData.healthGrowth}
          changeType="positive"
          icon="💚"
          loading={loading}
        />
      </div>

      {/* Charts and Analytics */}
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* User Distribution */}
        <div className="relative bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border border-white/20 hover:shadow-3xl transition-all duration-300">
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-3">
            <span className="text-3xl">📊</span>
            User Distribution
          </h3>
          <ChartWidget
            type="doughnut"
            data={{
              labels: dashboardData.userDistribution.map(item => item.name),
              datasets: [{
                data: dashboardData.userDistribution.map(item => item.value),
                backgroundColor: dashboardData.userDistribution.map(item => item.color),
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

        {/* Revenue by Sector */}
        <div className="relative bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border border-white/20 hover:shadow-3xl transition-all duration-300">
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-3">
            <span className="text-3xl">💹</span>
            Revenue by Sector
          </h3>
          <ChartWidget
            type="bar"
            data={{
              labels: dashboardData.revenueBySector.map(item => item.name),
              datasets: [{
                label: 'Revenue (ETB)',
                data: dashboardData.revenueBySector.map(item => item.value),
                backgroundColor: dashboardData.revenueBySector.map(item => item.color),
                borderRadius: 8,
                borderSkipped: false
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
                  beginAtZero: true,
                  ticks: {
                    callback: function(value) {
                      return formatCurrency(value as number);
                    }
                  }
                }
              }
            }}
            height={300}
          />
        </div>
      </div>

      {/* Bottom Section */}
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* System Metrics */}
        <div className="lg:col-span-2 relative bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border border-white/20 hover:shadow-3xl transition-all duration-300">
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-3">
            <span className="text-3xl">⚙️</span>
            System Metrics
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {dashboardData.systemMetrics.map((metric, index) => (
              <div key={index} className="p-4 bg-gradient-to-r from-purple-50 to-indigo-50 dark:from-gray-700 dark:to-gray-600 rounded-xl hover:shadow-lg transition-all duration-300 transform hover:scale-105">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white">{metric.name}</h4>
                    <p className="text-2xl font-bold text-purple-600 dark:text-purple-400">{metric.value}</p>
                  </div>
                  <div className={`w-3 h-3 rounded-full ${
                    metric.status === 'excellent' ? 'bg-green-500' :
                    metric.status === 'good' ? 'bg-yellow-500' :
                    metric.status === 'normal' ? 'bg-blue-500' : 'bg-red-500'
                  }`}></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activities */}
        <ActivityFeed
          title="System Activities"
          activities={dashboardData.recentActivities}
          loading={loading}
        />
      </div>

      {/* Quick Actions */}
      <div className="relative z-10 bg-gradient-to-r from-purple-500/10 to-indigo-500/10 backdrop-blur-sm rounded-3xl p-8 border border-purple-200/50 dark:border-purple-800/50">
        <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-3">
          <span className="text-3xl">⚡</span>
          Admin Quick Actions
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Link
            to="/admin/users/create"
            className="p-4 bg-white/80 dark:bg-gray-800/80 rounded-xl hover:shadow-lg transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 text-center"
          >
            <div className="text-3xl mb-2">👤</div>
            <h4 className="font-semibold text-gray-900 dark:text-white">Create User</h4>
          </Link>
          <Link
            to="/admin/system/settings"
            className="p-4 bg-white/80 dark:bg-gray-800/80 rounded-xl hover:shadow-lg transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 text-center"
          >
            <div className="text-3xl mb-2">⚙️</div>
            <h4 className="font-semibold text-gray-900 dark:text-white">System Settings</h4>
          </Link>
          <Link
            to="/admin/analytics"
            className="p-4 bg-white/80 dark:bg-gray-800/80 rounded-xl hover:shadow-lg transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 text-center"
          >
            <div className="text-3xl mb-2">📊</div>
            <h4 className="font-semibold text-gray-900 dark:text-white">Analytics</h4>
          </Link>
          <Link
            to="/admin/security"
            className="p-4 bg-white/80 dark:bg-gray-800/80 rounded-xl hover:shadow-lg transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 text-center"
          >
            <div className="text-3xl mb-2">🔒</div>
            <h4 className="font-semibold text-gray-900 dark:text-white">Security</h4>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
