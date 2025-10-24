import React, { useState, useEffect } from 'react';
import { Link } from 'react-router';
import MetricCard from '../../components/dashboard/MetricCard';
import ActivityFeed from '../../components/dashboard/ActivityFeed';
import ChartWidget from '../../components/dashboard/ChartWidget';
import { fmsApiService } from '../../services/fmsApiService';

const CooperativeDashboard: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [dashboardData, setDashboardData] = useState({
    totalMembers: 0,
    totalFarms: 0,
    totalRevenue: 0,
    activeProjects: 0,
    memberGrowth: 0,
    revenueGrowth: 0,
    farmGrowth: 0,
    projectGrowth: 0,
    recentActivities: [],
    memberDistribution: [],
    revenueBySector: [],
    topPerformingMembers: []
  });

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      // Mock data for now - replace with actual API calls
      const mockData = {
        totalMembers: 156,
        totalFarms: 89,
        totalRevenue: 2450000,
        activeProjects: 12,
        memberGrowth: 8.5,
        revenueGrowth: 15.2,
        farmGrowth: 12.3,
        projectGrowth: 5.7,
        recentActivities: [
          {
            id: 1,
            type: 'member_joined',
            message: 'New member Alemayehu Kebede joined the cooperative',
            timestamp: '2024-12-08T10:30:00Z',
            icon: '👥'
          },
          {
            id: 2,
            type: 'project_completed',
            message: 'Irrigation project completed in Zone A',
            timestamp: '2024-12-08T09:15:00Z',
            icon: '🚿'
          },
          {
            id: 3,
            type: 'revenue_milestone',
            message: 'Monthly revenue target achieved',
            timestamp: '2024-12-08T08:45:00Z',
            icon: '💰'
          },
          {
            id: 4,
            type: 'training_completed',
            message: 'Sustainable farming training completed for 25 members',
            timestamp: '2024-12-07T16:20:00Z',
            icon: '🎓'
          }
        ],
        memberDistribution: [
          { name: 'Crop Farmers', value: 45, color: '#10B981' },
          { name: 'Livestock Farmers', value: 32, color: '#F59E0B' },
          { name: 'Mixed Farming', value: 23, color: '#3B82F6' }
        ],
        revenueBySector: [
          { name: 'Crops', value: 1200000, color: '#10B981' },
          { name: 'Livestock', value: 800000, color: '#F59E0B' },
          { name: 'Fisheries', value: 300000, color: '#06B6D4' },
          { name: 'Forestry', value: 150000, color: '#8B5CF6' }
        ],
        topPerformingMembers: [
          { name: 'Alemayehu Kebede', revenue: 45000, farms: 3 },
          { name: 'Tigist Mengistu', revenue: 38000, farms: 2 },
          { name: 'Hirut Tesfaye', revenue: 32000, farms: 2 }
        ]
      };
      
      setDashboardData(mockData);
    } catch (error) {
      console.error('Error fetching cooperative dashboard data:', error);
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
              🤝 Cooperative Dashboard
            </h1>
            <p className="text-gray-600 dark:text-gray-300 mt-2">
              Manage your cooperative members, projects, and collective farming operations
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/cooperative/members"
              className="px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-xl font-semibold hover:from-green-600 hover:to-emerald-600 transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 shadow-lg hover:shadow-xl"
            >
              Manage Members
            </Link>
            <Link
              to="/cooperative/projects"
              className="px-6 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-xl font-semibold hover:from-blue-600 hover:to-cyan-600 transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 shadow-lg hover:shadow-xl"
            >
              View Projects
            </Link>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard
          title="Total Members"
          value={dashboardData.totalMembers}
          change={dashboardData.memberGrowth}
          changeType="positive"
          icon="👥"
          loading={loading}
        />
        <MetricCard
          title="Total Farms"
          value={dashboardData.totalFarms}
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
          title="Active Projects"
          value={dashboardData.activeProjects}
          change={dashboardData.projectGrowth}
          changeType="positive"
          icon="📋"
          loading={loading}
        />
      </div>

      {/* Charts and Analytics */}
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Member Distribution */}
        <div className="relative bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border border-white/20 hover:shadow-3xl transition-all duration-300">
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-3">
            <span className="text-3xl">📊</span>
            Member Distribution
          </h3>
          <ChartWidget
            type="doughnut"
            data={{
              labels: dashboardData.memberDistribution.map(item => item.name),
              datasets: [{
                data: dashboardData.memberDistribution.map(item => item.value),
                backgroundColor: dashboardData.memberDistribution.map(item => item.color),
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
        {/* Top Performing Members */}
        <div className="lg:col-span-2 relative bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border border-white/20 hover:shadow-3xl transition-all duration-300">
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-3">
            <span className="text-3xl">🏆</span>
            Top Performing Members
          </h3>
          <div className="space-y-4">
            {dashboardData.topPerformingMembers.map((member, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-gradient-to-r from-green-50 to-emerald-50 dark:from-gray-700 dark:to-gray-600 rounded-xl hover:shadow-lg transition-all duration-300 transform hover:scale-105">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center text-white font-bold">
                    {index + 1}
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white">{member.name}</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-300">{member.farms} farms</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-green-600 dark:text-green-400">{formatCurrency(member.revenue)}</p>
                  <p className="text-sm text-gray-600 dark:text-gray-300">Revenue</p>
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
            to="/cooperative/members/add"
            className="p-4 bg-white/80 dark:bg-gray-800/80 rounded-xl hover:shadow-lg transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 text-center"
          >
            <div className="text-3xl mb-2">👥</div>
            <h4 className="font-semibold text-gray-900 dark:text-white">Add Member</h4>
          </Link>
          <Link
            to="/cooperative/projects/create"
            className="p-4 bg-white/80 dark:bg-gray-800/80 rounded-xl hover:shadow-lg transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 text-center"
          >
            <div className="text-3xl mb-2">📋</div>
            <h4 className="font-semibold text-gray-900 dark:text-white">New Project</h4>
          </Link>
          <Link
            to="/cooperative/analytics"
            className="p-4 bg-white/80 dark:bg-gray-800/80 rounded-xl hover:shadow-lg transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 text-center"
          >
            <div className="text-3xl mb-2">📊</div>
            <h4 className="font-semibold text-gray-900 dark:text-white">Analytics</h4>
          </Link>
          <Link
            to="/cooperative/reports"
            className="p-4 bg-white/80 dark:bg-gray-800/80 rounded-xl hover:shadow-lg transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 text-center"
          >
            <div className="text-3xl mb-2">📄</div>
            <h4 className="font-semibold text-gray-900 dark:text-white">Reports</h4>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default CooperativeDashboard;
