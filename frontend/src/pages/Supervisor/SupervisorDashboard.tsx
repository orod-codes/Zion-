import React, { useState, useEffect } from 'react';
import { Link } from 'react-router';
import MetricCard from '../../components/dashboard/MetricCard';
import ActivityFeed from '../../components/dashboard/ActivityFeed';
import ChartWidget from '../../components/dashboard/ChartWidget';
import { fmsApiService } from '../../services/fmsApiService';

const SupervisorDashboard: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [dashboardData, setDashboardData] = useState({
    totalFarmers: 0,
    totalFarms: 0,
    pendingApprovals: 0,
    monthlyRevenue: 0,
    farmerGrowth: 0,
    farmGrowth: 0,
    approvalGrowth: 0,
    revenueGrowth: 0,
    recentActivities: [],
    farmerDistribution: [],
    revenueByRegion: [],
    pendingTasks: []
  });

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      // Mock data for supervisor dashboard
      const mockData = {
        totalFarmers: 45,
        totalFarms: 67,
        pendingApprovals: 8,
        monthlyRevenue: 125000,
        farmerGrowth: 15.2,
        farmGrowth: 8.7,
        approvalGrowth: -25.0,
        revenueGrowth: 22.3,
        recentActivities: [
          {
            id: 1,
            type: 'farmer_registered',
            message: 'New farmer Alemayehu Kebede registered in Oromia region',
            timestamp: '2024-12-08T10:30:00Z',
            icon: '👤'
          },
          {
            id: 2,
            type: 'product_approved',
            message: 'Tomato harvest approved for farmer Getachew',
            timestamp: '2024-12-08T09:15:00Z',
            icon: '✅'
          },
          {
            id: 3,
            type: 'farm_verified',
            message: 'Farm verification completed for 3 farms',
            timestamp: '2024-12-08T08:45:00Z',
            icon: '🏡'
          },
          {
            id: 4,
            type: 'training_completed',
            message: 'Training session completed for 12 farmers',
            timestamp: '2024-12-07T16:20:00Z',
            icon: '📚'
          }
        ],
        farmerDistribution: [
          { name: 'Oromia', value: 35, color: '#10B981' },
          { name: 'Amhara', value: 25, color: '#F59E0B' },
          { name: 'SNNP', value: 20, color: '#3B82F6' },
          { name: 'Tigray', value: 20, color: '#8B5CF6' }
        ],
        revenueByRegion: [
          { name: 'Oromia', value: 45000, color: '#10B981' },
          { name: 'Amhara', value: 35000, color: '#F59E0B' },
          { name: 'SNNP', value: 25000, color: '#3B82F6' },
          { name: 'Tigray', value: 20000, color: '#8B5CF6' }
        ],
        pendingTasks: [
          { name: 'Review farmer application - Kebede', dueDate: '2024-12-09', priority: 'high', type: 'review' },
          { name: 'Verify farm documents - 5 farms', dueDate: '2024-12-10', priority: 'medium', type: 'verification' },
          { name: 'Conduct field visit - Oromia region', dueDate: '2024-12-11', priority: 'medium', type: 'visit' },
          { name: 'Update farmer training materials', dueDate: '2024-12-15', priority: 'low', type: 'training' }
        ]
      };
      
      setDashboardData(mockData);
    } catch (error) {
      console.error('Error fetching supervisor dashboard data:', error);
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

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'text-red-600 bg-red-100 dark:bg-red-900/20 dark:text-red-400';
      case 'medium': return 'text-yellow-600 bg-yellow-100 dark:bg-yellow-900/20 dark:text-yellow-400';
      case 'low': return 'text-green-600 bg-green-100 dark:bg-green-900/20 dark:text-green-400';
      default: return 'text-gray-600 bg-gray-100 dark:bg-gray-900/20 dark:text-gray-400';
    }
  };

  const getTaskIcon = (type: string) => {
    switch (type) {
      case 'review': return '📋';
      case 'verification': return '✅';
      case 'visit': return '🚗';
      case 'training': return '📚';
      default: return '📋';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-gray-900 dark:via-blue-900 dark:to-indigo-900 p-6 space-y-8">
      {/* Animated Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-200/20 rounded-full blur-3xl animate-float"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-indigo-200/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-purple-200/10 rounded-full blur-3xl animate-pulse"></div>
      </div>

      {/* Header */}
      <div className="relative bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border border-white/20 fms-animate-fade-in">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              👨‍💼 Supervisor Dashboard
            </h1>
            <p className="text-gray-600 dark:text-gray-300 mt-2">
              Manage farmers, oversee farm operations, and ensure quality standards
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/supervisor/farmers"
              className="px-6 py-3 bg-gradient-to-r from-blue-500 to-indigo-500 text-white rounded-xl font-semibold hover:from-blue-600 hover:to-indigo-600 transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 shadow-lg hover:shadow-xl"
            >
              Manage Farmers
            </Link>
            <Link
              to="/supervisor/approvals"
              className="px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl font-semibold hover:from-purple-600 hover:to-pink-600 transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 shadow-lg hover:shadow-xl"
            >
              Pending Approvals
            </Link>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard
          title="Total Farmers"
          value={dashboardData.totalFarmers}
          change={dashboardData.farmerGrowth}
          changeType="positive"
          icon="👥"
          loading={loading}
        />
        <MetricCard
          title="Total Farms"
          value={dashboardData.totalFarms}
          change={dashboardData.farmGrowth}
          changeType="positive"
          icon="🏡"
          loading={loading}
        />
        <MetricCard
          title="Pending Approvals"
          value={dashboardData.pendingApprovals}
          change={dashboardData.approvalGrowth}
          changeType="negative"
          icon="⏳"
          loading={loading}
        />
        <MetricCard
          title="Monthly Revenue"
          value={formatCurrency(dashboardData.monthlyRevenue)}
          change={dashboardData.revenueGrowth}
          changeType="positive"
          icon="💰"
          loading={loading}
        />
      </div>

      {/* Charts and Analytics */}
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Farmer Distribution */}
        <div className="relative bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border border-white/20 hover:shadow-3xl transition-all duration-300">
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-3">
            <span className="text-3xl">🗺️</span>
            Farmer Distribution by Region
          </h3>
          <ChartWidget
            type="doughnut"
            data={{
              labels: dashboardData.farmerDistribution.map(item => item.name),
              datasets: [{
                data: dashboardData.farmerDistribution.map(item => item.value),
                backgroundColor: dashboardData.farmerDistribution.map(item => item.color),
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

        {/* Revenue by Region */}
        <div className="relative bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border border-white/20 hover:shadow-3xl transition-all duration-300">
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-3">
            <span className="text-3xl">💹</span>
            Revenue by Region
          </h3>
          <ChartWidget
            type="bar"
            data={{
              labels: dashboardData.revenueByRegion.map(item => item.name),
              datasets: [{
                label: 'Revenue (ETB)',
                data: dashboardData.revenueByRegion.map(item => item.value),
                backgroundColor: dashboardData.revenueByRegion.map(item => item.color),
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
        {/* Pending Tasks */}
        <div className="lg:col-span-2 relative bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border border-white/20 hover:shadow-3xl transition-all duration-300">
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-3">
            <span className="text-3xl">📋</span>
            Pending Tasks
          </h3>
          <div className="space-y-4">
            {dashboardData.pendingTasks.map((task, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-gray-700 dark:to-gray-600 rounded-xl hover:shadow-lg transition-all duration-300 transform hover:scale-105">
                <div className="flex items-center gap-4">
                  <div className="text-2xl">{getTaskIcon(task.type)}</div>
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white">{task.name}</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-300">Due: {new Date(task.dueDate).toLocaleDateString()}</p>
                  </div>
                </div>
                <div className="text-right">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getPriorityColor(task.priority)}`}>
                    {task.priority}
                  </span>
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
      <div className="relative z-10 bg-gradient-to-r from-blue-500/10 to-indigo-500/10 backdrop-blur-sm rounded-3xl p-8 border border-blue-200/50 dark:border-blue-800/50">
        <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-3">
          <span className="text-3xl">⚡</span>
          Supervisor Quick Actions
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Link
            to="/supervisor/farmers/add"
            className="p-4 bg-white/80 dark:bg-gray-800/80 rounded-xl hover:shadow-lg transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 text-center"
          >
            <div className="text-3xl mb-2">👤</div>
            <h4 className="font-semibold text-gray-900 dark:text-white">Add Farmer</h4>
          </Link>
          <Link
            to="/supervisor/verification"
            className="p-4 bg-white/80 dark:bg-gray-800/80 rounded-xl hover:shadow-lg transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 text-center"
          >
            <div className="text-3xl mb-2">✅</div>
            <h4 className="font-semibold text-gray-900 dark:text-white">Verify Farm</h4>
          </Link>
          <Link
            to="/supervisor/training"
            className="p-4 bg-white/80 dark:bg-gray-800/80 rounded-xl hover:shadow-lg transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 text-center"
          >
            <div className="text-3xl mb-2">📚</div>
            <h4 className="font-semibold text-gray-900 dark:text-white">Training</h4>
          </Link>
          <Link
            to="/supervisor/analytics"
            className="p-4 bg-white/80 dark:bg-gray-800/80 rounded-xl hover:shadow-lg transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 text-center"
          >
            <div className="text-3xl mb-2">📊</div>
            <h4 className="font-semibold text-gray-900 dark:text-white">Analytics</h4>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default SupervisorDashboard;
