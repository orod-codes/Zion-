import React, { useState, useEffect } from 'react';
import { Link } from 'react-router';
import MetricCard from '../../components/dashboard/MetricCard';
import ActivityFeed from '../../components/dashboard/ActivityFeed';
import ChartWidget from '../../components/dashboard/ChartWidget';
import { fmsApiService } from '../../services/fmsApiService';

const GovernmentDashboard: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [dashboardData, setDashboardData] = useState({
    registeredFarmers: 0,
    supportedProjects: 0,
    subsidyDistributed: 0,
    policyUpdates: 0,
    farmersGrowth: 0,
    projectsGrowth: 0,
    subsidyGrowth: 0,
    policyGrowth: 0,
    recentActivities: [],
    regionalDistribution: [],
    subsidyTrends: [],
    upcomingPolicies: []
  });

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      // Simulate API call - replace with actual API endpoint
      const response = await fmsApiService.get('/government/dashboard');
      
      if (response.success && response.data) {
        setDashboardData(response.data);
      } else {
        // Fallback to mock data
        setDashboardData({
          registeredFarmers: 45678,
          supportedProjects: 1234,
          subsidyDistributed: 2800000000,
          policyUpdates: 15,
          farmersGrowth: 8.2,
          projectsGrowth: 15.1,
          subsidyGrowth: 12.5,
          policyGrowth: 5.3,
          recentActivities: [
            {
              id: 1,
              type: 'policy',
              title: 'New agricultural policy approved',
              timestamp: '1 hour ago',
              status: 'completed'
            },
            {
              id: 2,
              type: 'subsidy',
              title: 'Subsidy distribution completed for Q4',
              timestamp: '3 hours ago',
              status: 'completed'
            },
            {
              id: 3,
              type: 'project',
              title: 'New irrigation project launched',
              timestamp: '1 day ago',
              status: 'active'
            }
          ],
          regionalDistribution: [
            { region: 'North', farmers: 12000, projects: 300 },
            { region: 'South', farmers: 15000, projects: 400 },
            { region: 'East', farmers: 10000, projects: 250 },
            { region: 'West', farmers: 8678, projects: 284 }
          ],
          subsidyTrends: [
            { month: 'Jan', amount: 200000000 },
            { month: 'Feb', amount: 220000000 },
            { month: 'Mar', amount: 250000000 },
            { month: 'Apr', amount: 280000000 },
            { month: 'May', amount: 300000000 },
            { month: 'Jun', amount: 320000000 }
          ],
          upcomingPolicies: [
            {
              id: 1,
              title: 'Climate Change Adaptation Policy',
              deadline: '2024-02-15',
              priority: 'high'
            },
            {
              id: 2,
              title: 'Digital Agriculture Initiative',
              deadline: '2024-02-20',
              priority: 'medium'
            },
            {
              id: 3,
              title: 'Rural Development Program',
              deadline: '2024-02-25',
              priority: 'high'
            }
          ]
        });
      }
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
      // Set fallback data on error
      setDashboardData({
        registeredFarmers: 45678,
        supportedProjects: 1234,
        subsidyDistributed: 2800000000,
        policyUpdates: 15,
        farmersGrowth: 8.2,
        projectsGrowth: 15.1,
        subsidyGrowth: 12.5,
        policyGrowth: 5.3,
        recentActivities: [],
        regionalDistribution: [],
        subsidyTrends: [],
        upcomingPolicies: []
      });
    } finally {
      setLoading(false);
    }
  };

  const metrics = [
    {
      title: 'Registered Farmers',
      value: dashboardData.registeredFarmers.toLocaleString(),
      change: `+${dashboardData.farmersGrowth}%`,
      changeType: 'positive' as const,
      icon: '👨‍🌾',
      description: 'Total registered farmers'
    },
    {
      title: 'Supported Projects',
      value: dashboardData.supportedProjects.toLocaleString(),
      change: `+${dashboardData.projectsGrowth}%`,
      changeType: 'positive' as const,
      icon: '🏗️',
      description: 'Active government projects'
    },
    {
      title: 'Subsidy Distributed',
      value: `₦${(dashboardData.subsidyDistributed / 1000000000).toFixed(1)}B`,
      change: `+${dashboardData.subsidyGrowth}%`,
      changeType: 'positive' as const,
      icon: '💰',
      description: 'Total subsidy amount'
    },
    {
      title: 'Policy Updates',
      value: dashboardData.policyUpdates.toString(),
      change: `+${dashboardData.policyGrowth}%`,
      changeType: 'positive' as const,
      icon: '📋',
      description: 'New policies this year'
    }
  ];

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-100 p-4 md:p-6 lg:p-8">
        <div className="max-w-7xl mx-auto">
          <div className="animate-pulse">
            <div className="h-8 bg-white/20 rounded-lg w-64 mb-8"></div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="h-32 bg-white/20 rounded-xl"></div>
              ))}
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="h-96 bg-white/20 rounded-xl"></div>
              <div className="h-96 bg-white/20 rounded-xl"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-100 p-4 md:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">
            Government Dashboard
          </h1>
          <p className="text-gray-600 text-lg">
            Monitor agricultural policies, subsidies, and regional development
          </p>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {metrics.map((metric, index) => (
            <MetricCard
              key={index}
              title={metric.title}
              value={metric.value}
              change={metric.change}
              changeType={metric.changeType}
              icon={metric.icon}
              description={metric.description}
            />
          ))}
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Regional Distribution Chart */}
          <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-white/20">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">Regional Distribution</h3>
            <ChartWidget
              type="doughnut"
              data={{
                labels: dashboardData.regionalDistribution.map(region => region.region),
                datasets: [{
                  data: dashboardData.regionalDistribution.map(region => region.farmers),
                  backgroundColor: [
                    'rgba(59, 130, 246, 0.8)',
                    'rgba(147, 51, 234, 0.8)',
                    'rgba(16, 185, 129, 0.8)',
                    'rgba(245, 158, 11, 0.8)'
                  ],
                  borderColor: [
                    'rgba(59, 130, 246, 1)',
                    'rgba(147, 51, 234, 1)',
                    'rgba(16, 185, 129, 1)',
                    'rgba(245, 158, 11, 1)'
                  ],
                  borderWidth: 2
                }]
              }}
              options={{
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                  legend: {
                    position: 'bottom'
                  }
                }
              }}
            />
          </div>

          {/* Subsidy Trends Chart */}
          <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-white/20">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">Subsidy Distribution Trends</h3>
            <ChartWidget
              type="line"
              data={{
                labels: dashboardData.subsidyTrends.map(item => item.month),
                datasets: [{
                  label: 'Subsidy Amount (₦)',
                  data: dashboardData.subsidyTrends.map(item => item.amount / 1000000),
                  borderColor: 'rgba(59, 130, 246, 1)',
                  backgroundColor: 'rgba(59, 130, 246, 0.1)',
                  borderWidth: 3,
                  fill: true,
                  tension: 0.4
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
                        return '₦' + value + 'M';
                      }
                    },
                    grid: {
                      color: 'rgba(0, 0, 0, 0.1)'
                    }
                  },
                  x: {
                    grid: {
                      color: 'rgba(0, 0, 0, 0.1)'
                    }
                  }
                }
              }}
            />
          </div>
        </div>

        {/* Bottom Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Activities */}
          <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-white/20">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">Recent Activities</h3>
            <ActivityFeed activities={dashboardData.recentActivities} />
          </div>

          {/* Upcoming Policies */}
          <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-white/20">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">Upcoming Policies</h3>
            <div className="space-y-4">
              {dashboardData.upcomingPolicies.map((policy) => (
                <div
                  key={policy.id}
                  className="flex items-center justify-between p-4 bg-white/50 rounded-xl border border-white/30"
                >
                  <div>
                    <h4 className="font-medium text-gray-800">{policy.title}</h4>
                    <p className="text-sm text-gray-600">{policy.deadline}</p>
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${
                      policy.priority === 'high'
                        ? 'bg-red-100 text-red-800'
                        : 'bg-yellow-100 text-yellow-800'
                    }`}
                  >
                    {policy.priority}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mt-8 bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-white/20">
          <h3 className="text-xl font-semibold text-gray-800 mb-4">Quick Actions</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Link
              to="/government/policies"
              className="flex items-center justify-center p-4 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-xl hover:from-green-600 hover:to-emerald-600 transition-all duration-200 transform hover:scale-105"
            >
              <span className="mr-2">📋</span>
              New Policy
            </Link>
            <Link
              to="/government/subsidies"
              className="flex items-center justify-center p-4 bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-xl hover:from-emerald-600 hover:to-teal-600 transition-all duration-200 transform hover:scale-105"
            >
              <span className="mr-2">💰</span>
              Manage Subsidies
            </Link>
            <Link
              to="/government/projects"
              className="flex items-center justify-center p-4 bg-gradient-to-r from-teal-500 to-cyan-500 text-white rounded-xl hover:from-teal-600 hover:to-cyan-600 transition-all duration-200 transform hover:scale-105"
            >
              <span className="mr-2">🏗️</span>
              Launch Project
            </Link>
            <Link
              to="/government/reports"
              className="flex items-center justify-center p-4 bg-gradient-to-r from-cyan-500 to-blue-500 text-white rounded-xl hover:from-cyan-600 hover:to-blue-600 transition-all duration-200 transform hover:scale-105"
            >
              <span className="mr-2">📊</span>
              Generate Report
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GovernmentDashboard;