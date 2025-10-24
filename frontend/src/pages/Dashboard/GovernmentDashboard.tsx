import React, { useState, useEffect } from 'react';
import { Link } from 'react-router';
import MetricCard from '../../components/dashboard/MetricCard';
import ActivityFeed from '../../components/dashboard/ActivityFeed';
import ChartWidget from '../../components/dashboard/ChartWidget';
import { fmsApiService } from '../../services/fmsApiService';

const GovernmentDashboard: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [dashboardData, setDashboardData] = useState({
    totalFarms: 0,
    totalFarmers: 0,
    totalSubsidies: 0,
    pendingApprovals: 0,
    farmGrowth: 0,
    farmerGrowth: 0,
    subsidyGrowth: 0,
    approvalGrowth: 0,
    recentActivities: [],
    regionalDistribution: [],
    subsidyByType: [],
    topRegions: []
  });

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      // Mock data for now - replace with actual API calls
      const mockData = {
        totalFarms: 2847,
        totalFarmers: 15623,
        totalSubsidies: 89,
        pendingApprovals: 23,
        farmGrowth: 12.5,
        farmerGrowth: 8.3,
        subsidyGrowth: 15.7,
        approvalGrowth: -5.2,
        recentActivities: [
          {
            id: 1,
            type: 'subsidy_approved',
            message: 'Irrigation subsidy approved for 15 farmers in Oromia',
            timestamp: '2024-12-08T10:30:00Z',
            icon: '✅'
          },
          {
            id: 2,
            type: 'policy_update',
            message: 'New agricultural policy guidelines published',
            timestamp: '2024-12-08T09:15:00Z',
            icon: '📋'
          },
          {
            id: 3,
            type: 'inspection_completed',
            message: 'Farm inspection completed in Amhara region',
            timestamp: '2024-12-08T08:45:00Z',
            icon: '🔍'
          },
          {
            id: 4,
            type: 'training_conducted',
            message: 'Government training program completed for 200 farmers',
            timestamp: '2024-12-07T16:20:00Z',
            icon: '🎓'
          }
        ],
        regionalDistribution: [
          { name: 'Oromia', value: 35, color: '#10B981' },
          { name: 'Amhara', value: 28, color: '#F59E0B' },
          { name: 'SNNPR', value: 20, color: '#3B82F6' },
          { name: 'Tigray', value: 17, color: '#8B5CF6' }
        ],
        subsidyByType: [
          { name: 'Irrigation', value: 45, color: '#10B981' },
          { name: 'Seeds', value: 25, color: '#F59E0B' },
          { name: 'Fertilizers', value: 20, color: '#3B82F6' },
          { name: 'Equipment', value: 10, color: '#8B5CF6' }
        ],
        topRegions: [
          { name: 'Oromia', farms: 1200, farmers: 6500, subsidies: 35 },
          { name: 'Amhara', farms: 950, farmers: 5200, subsidies: 28 },
          { name: 'SNNPR', farms: 450, farmers: 2800, subsidies: 15 }
        ]
      };
      
      setDashboardData(mockData);
    } catch (error) {
      console.error('Error fetching government dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatNumber = (num: number) => {
    return new Intl.NumberFormat('en-ET').format(num);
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
              🏛️ Government Dashboard
            </h1>
            <p className="text-gray-600 dark:text-gray-300 mt-2">
              Monitor regional agricultural development, manage subsidies, and oversee policy implementation
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/government/subsidies"
              className="px-6 py-3 bg-gradient-to-r from-blue-500 to-indigo-500 text-white rounded-xl font-semibold hover:from-blue-600 hover:to-indigo-600 transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 shadow-lg hover:shadow-xl"
            >
              Manage Subsidies
            </Link>
            <Link
              to="/government/regions"
              className="px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl font-semibold hover:from-purple-600 hover:to-pink-600 transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 shadow-lg hover:shadow-xl"
            >
              Regional Data
            </Link>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard
          title="Total Farms"
          value={formatNumber(dashboardData.totalFarms)}
          change={dashboardData.farmGrowth}
          changeType="positive"
          icon="🚜"
          loading={loading}
        />
        <MetricCard
          title="Total Farmers"
          value={formatNumber(dashboardData.totalFarmers)}
          change={dashboardData.farmerGrowth}
          changeType="positive"
          icon="👨‍🌾"
          loading={loading}
        />
        <MetricCard
          title="Active Subsidies"
          value={dashboardData.totalSubsidies}
          change={dashboardData.subsidyGrowth}
          changeType="positive"
          icon="💰"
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
      </div>

      {/* Charts and Analytics */}
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Regional Distribution */}
        <div className="relative bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border border-white/20 hover:shadow-3xl transition-all duration-300">
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-3">
            <span className="text-3xl">🗺️</span>
            Regional Distribution
          </h3>
          <ChartWidget
            type="doughnut"
            data={{
              labels: dashboardData.regionalDistribution.map(item => item.name),
              datasets: [{
                data: dashboardData.regionalDistribution.map(item => item.value),
                backgroundColor: dashboardData.regionalDistribution.map(item => item.color),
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

        {/* Subsidy by Type */}
        <div className="relative bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border border-white/20 hover:shadow-3xl transition-all duration-300">
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-3">
            <span className="text-3xl">📊</span>
            Subsidies by Type
          </h3>
          <ChartWidget
            type="bar"
            data={{
              labels: dashboardData.subsidyByType.map(item => item.name),
              datasets: [{
                label: 'Number of Subsidies',
                data: dashboardData.subsidyByType.map(item => item.value),
                backgroundColor: dashboardData.subsidyByType.map(item => item.color),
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
        {/* Top Regions */}
        <div className="lg:col-span-2 relative bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border border-white/20 hover:shadow-3xl transition-all duration-300">
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-3">
            <span className="text-3xl">🏆</span>
            Top Performing Regions
          </h3>
          <div className="space-y-4">
            {dashboardData.topRegions.map((region, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-gray-700 dark:to-gray-600 rounded-xl hover:shadow-lg transition-all duration-300 transform hover:scale-105">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full flex items-center justify-center text-white font-bold">
                    {index + 1}
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white">{region.name}</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-300">{formatNumber(region.farms)} farms</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-blue-600 dark:text-blue-400">{formatNumber(region.farmers)} farmers</p>
                  <p className="text-sm text-gray-600 dark:text-gray-300">{region.subsidies} subsidies</p>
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
          Quick Actions
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Link
            to="/government/subsidies/approve"
            className="p-4 bg-white/80 dark:bg-gray-800/80 rounded-xl hover:shadow-lg transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 text-center"
          >
            <div className="text-3xl mb-2">✅</div>
            <h4 className="font-semibold text-gray-900 dark:text-white">Approve Subsidies</h4>
          </Link>
          <Link
            to="/government/policies"
            className="p-4 bg-white/80 dark:bg-gray-800/80 rounded-xl hover:shadow-lg transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 text-center"
          >
            <div className="text-3xl mb-2">📋</div>
            <h4 className="font-semibold text-gray-900 dark:text-white">Manage Policies</h4>
          </Link>
          <Link
            to="/government/inspections"
            className="p-4 bg-white/80 dark:bg-gray-800/80 rounded-xl hover:shadow-lg transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 text-center"
          >
            <div className="text-3xl mb-2">🔍</div>
            <h4 className="font-semibold text-gray-900 dark:text-white">Schedule Inspections</h4>
          </Link>
          <Link
            to="/government/reports"
            className="p-4 bg-white/80 dark:bg-gray-800/80 rounded-xl hover:shadow-lg transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 text-center"
          >
            <div className="text-3xl mb-2">📄</div>
            <h4 className="font-semibold text-gray-900 dark:text-white">Generate Reports</h4>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default GovernmentDashboard;
