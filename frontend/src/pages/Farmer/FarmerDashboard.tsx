import React, { useState, useEffect } from 'react';
import { Link } from 'react-router';
import MetricCard from '../../components/dashboard/MetricCard';
import ActivityFeed from '../../components/dashboard/ActivityFeed';
import ChartWidget from '../../components/dashboard/ChartWidget';
import { fmsApiService } from '../../services/fmsApiService';

const FarmerDashboard: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [dashboardData, setDashboardData] = useState({
    totalCrops: 0,
    totalLivestock: 0,
    monthlyRevenue: 0,
    pendingTasks: 0,
    cropGrowth: 0,
    livestockGrowth: 0,
    revenueGrowth: 0,
    taskGrowth: 0,
    recentActivities: [],
    cropDistribution: [],
    revenueByMonth: [],
    upcomingTasks: []
  });

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      // Mock data for farmer dashboard
      const mockData = {
        totalCrops: 12,
        totalLivestock: 8,
        monthlyRevenue: 45000,
        pendingTasks: 5,
        cropGrowth: 8.5,
        livestockGrowth: 12.3,
        revenueGrowth: 15.7,
        taskGrowth: -20.0,
        recentActivities: [
          {
            id: 1,
            type: 'crop_planted',
            message: 'Maize planted in Field A - 2 hectares',
            timestamp: '2024-12-08T10:30:00Z',
            icon: '🌽'
          },
          {
            id: 2,
            type: 'harvest_completed',
            message: 'Wheat harvest completed - 1.5 tons collected',
            timestamp: '2024-12-08T09:15:00Z',
            icon: '🌾'
          },
          {
            id: 3,
            type: 'livestock_health',
            message: 'Cattle vaccination completed for 5 animals',
            timestamp: '2024-12-08T08:45:00Z',
            icon: '🐄'
          },
          {
            id: 4,
            type: 'sale_completed',
            message: 'Sold 200kg of tomatoes for ETB 8,000',
            timestamp: '2024-12-07T16:20:00Z',
            icon: '💰'
          }
        ],
        cropDistribution: [
          { name: 'Cereals', value: 40, color: '#10B981' },
          { name: 'Vegetables', value: 30, color: '#F59E0B' },
          { name: 'Fruits', value: 20, color: '#3B82F6' },
          { name: 'Legumes', value: 10, color: '#8B5CF6' }
        ],
        revenueByMonth: [
          { name: 'Jan', value: 35000, color: '#10B981' },
          { name: 'Feb', value: 42000, color: '#10B981' },
          { name: 'Mar', value: 38000, color: '#10B981' },
          { name: 'Apr', value: 45000, color: '#10B981' },
          { name: 'May', value: 52000, color: '#10B981' },
          { name: 'Jun', value: 48000, color: '#10B981' }
        ],
        upcomingTasks: [
          { name: 'Irrigate Field B', dueDate: '2024-12-09', priority: 'high', type: 'irrigation' },
          { name: 'Plant new tomato seedlings', dueDate: '2024-12-10', priority: 'medium', type: 'planting' },
          { name: 'Check livestock feed', dueDate: '2024-12-11', priority: 'low', type: 'livestock' },
          { name: 'Prepare soil for next season', dueDate: '2024-12-15', priority: 'medium', type: 'preparation' }
        ]
      };
      
      setDashboardData(mockData);
    } catch (error) {
      console.error('Error fetching farmer dashboard data:', error);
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
      case 'irrigation': return '💧';
      case 'planting': return '🌱';
      case 'livestock': return '🐄';
      case 'preparation': return '🚜';
      default: return '📋';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 dark:from-gray-900 dark:via-green-900 dark:to-emerald-900 p-6 space-y-8">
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
            <h1 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
              🌾 My Farm Dashboard
            </h1>
            <p className="text-gray-600 dark:text-gray-300 mt-2">
              Manage your crops, livestock, and track your farming activities
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/farmer/crops"
              className="px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-xl font-semibold hover:from-green-600 hover:to-emerald-600 transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 shadow-lg hover:shadow-xl"
            >
              Manage Crops
            </Link>
            <Link
              to="/farmer/livestock"
              className="px-6 py-3 bg-gradient-to-r from-yellow-500 to-orange-500 text-white rounded-xl font-semibold hover:from-yellow-600 hover:to-orange-600 transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 shadow-lg hover:shadow-xl"
            >
              Manage Livestock
            </Link>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard
          title="Active Crops"
          value={dashboardData.totalCrops}
          change={dashboardData.cropGrowth}
          changeType="positive"
          icon="🌱"
          loading={loading}
        />
        <MetricCard
          title="Total Livestock"
          value={dashboardData.totalLivestock}
          change={dashboardData.livestockGrowth}
          changeType="positive"
          icon="🐄"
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
        <MetricCard
          title="Pending Tasks"
          value={dashboardData.pendingTasks}
          change={dashboardData.taskGrowth}
          changeType="negative"
          icon="📋"
          loading={loading}
        />
      </div>

      {/* Charts and Analytics */}
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Crop Distribution */}
        <div className="relative bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border border-white/20 hover:shadow-3xl transition-all duration-300">
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-3">
            <span className="text-3xl">🌾</span>
            Crop Distribution
          </h3>
          <ChartWidget
            type="doughnut"
            data={{
              labels: dashboardData.cropDistribution.map(item => item.name),
              datasets: [{
                data: dashboardData.cropDistribution.map(item => item.value),
                backgroundColor: dashboardData.cropDistribution.map(item => item.color),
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

        {/* Revenue by Month */}
        <div className="relative bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border border-white/20 hover:shadow-3xl transition-all duration-300">
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-3">
            <span className="text-3xl">📈</span>
            Monthly Revenue
          </h3>
          <ChartWidget
            type="line"
            data={{
              labels: dashboardData.revenueByMonth.map(item => item.name),
              datasets: [{
                label: 'Revenue (ETB)',
                data: dashboardData.revenueByMonth.map(item => item.value),
                borderColor: '#10B981',
                backgroundColor: 'rgba(16, 185, 129, 0.1)',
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
        {/* Upcoming Tasks */}
        <div className="lg:col-span-2 relative bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border border-white/20 hover:shadow-3xl transition-all duration-300">
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-3">
            <span className="text-3xl">📅</span>
            Upcoming Tasks
          </h3>
          <div className="space-y-4">
            {dashboardData.upcomingTasks.map((task, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-gradient-to-r from-green-50 to-emerald-50 dark:from-gray-700 dark:to-gray-600 rounded-xl hover:shadow-lg transition-all duration-300 transform hover:scale-105">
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
      <div className="relative z-10 bg-gradient-to-r from-green-500/10 to-emerald-500/10 backdrop-blur-sm rounded-3xl p-8 border border-green-200/50 dark:border-green-800/50">
        <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-3">
          <span className="text-3xl">⚡</span>
          Quick Actions
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Link
            to="/farmer/crops/add"
            className="p-4 bg-white/80 dark:bg-gray-800/80 rounded-xl hover:shadow-lg transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 text-center"
          >
            <div className="text-3xl mb-2">🌱</div>
            <h4 className="font-semibold text-gray-900 dark:text-white">Add Crop</h4>
          </Link>
          <Link
            to="/farmer/livestock/add"
            className="p-4 bg-white/80 dark:bg-gray-800/80 rounded-xl hover:shadow-lg transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 text-center"
          >
            <div className="text-3xl mb-2">🐄</div>
            <h4 className="font-semibold text-gray-900 dark:text-white">Add Livestock</h4>
          </Link>
          <Link
            to="/farmer/tasks"
            className="p-4 bg-white/80 dark:bg-gray-800/80 rounded-xl hover:shadow-lg transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 text-center"
          >
            <div className="text-3xl mb-2">📋</div>
            <h4 className="font-semibold text-gray-900 dark:text-white">View Tasks</h4>
          </Link>
          <Link
            to="/farmer/analytics"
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

export default FarmerDashboard;
