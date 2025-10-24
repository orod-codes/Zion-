import React, { useState, useEffect } from 'react';
import { Link } from 'react-router';
import MetricCard from '../../components/dashboard/MetricCard';
import ActivityFeed from '../../components/dashboard/ActivityFeed';
import ChartWidget from '../../components/dashboard/ChartWidget';
import { fmsApiService } from '../../services/fmsApiService';

const NGODashboard: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [dashboardData, setDashboardData] = useState({
    totalProjects: 0,
    totalBeneficiaries: 0,
    totalFunding: 0,
    activePrograms: 0,
    projectGrowth: 0,
    beneficiaryGrowth: 0,
    fundingGrowth: 0,
    programGrowth: 0,
    recentActivities: [],
    projectBySector: [],
    fundingBySource: [],
    topProjects: []
  });

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      // Mock data for now - replace with actual API calls
      const mockData = {
        totalProjects: 24,
        totalBeneficiaries: 1250,
        totalFunding: 8500000,
        activePrograms: 8,
        projectGrowth: 15.3,
        beneficiaryGrowth: 22.7,
        fundingGrowth: 18.9,
        programGrowth: 12.5,
        recentActivities: [
          {
            id: 1,
            type: 'project_launched',
            message: 'Sustainable farming project launched in Oromia region',
            timestamp: '2024-12-08T10:30:00Z',
            icon: '🚀'
          },
          {
            id: 2,
            type: 'training_completed',
            message: 'Climate adaptation training completed for 50 farmers',
            timestamp: '2024-12-08T09:15:00Z',
            icon: '🎓'
          },
          {
            id: 3,
            type: 'funding_received',
            message: 'New funding received from international donor',
            timestamp: '2024-12-08T08:45:00Z',
            icon: '💰'
          },
          {
            id: 4,
            type: 'impact_assessment',
            message: 'Quarterly impact assessment completed',
            timestamp: '2024-12-07T16:20:00Z',
            icon: '📊'
          }
        ],
        projectBySector: [
          { name: 'Climate Adaptation', value: 35, color: '#10B981' },
          { name: 'Water Management', value: 25, color: '#06B6D4' },
          { name: 'Sustainable Agriculture', value: 20, color: '#F59E0B' },
          { name: 'Capacity Building', value: 20, color: '#8B5CF6' }
        ],
        fundingBySource: [
          { name: 'International Donors', value: 4500000, color: '#10B981' },
          { name: 'Government Grants', value: 2500000, color: '#3B82F6' },
          { name: 'Private Foundations', value: 1000000, color: '#F59E0B' },
          { name: 'Corporate CSR', value: 500000, color: '#8B5CF6' }
        ],
        topProjects: [
          { name: 'Climate Smart Agriculture', beneficiaries: 300, funding: 2000000, status: 'Active' },
          { name: 'Water Conservation Initiative', beneficiaries: 250, funding: 1500000, status: 'Active' },
          { name: 'Women Empowerment Program', beneficiaries: 200, funding: 1200000, status: 'Completed' }
        ]
      };
      
      setDashboardData(mockData);
    } catch (error) {
      console.error('Error fetching NGO dashboard data:', error);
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
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-rose-50 dark:from-gray-900 dark:via-purple-900 dark:to-pink-900 p-6 space-y-8">
      {/* Animated Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-200/20 rounded-full blur-3xl animate-float"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-pink-200/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-rose-200/10 rounded-full blur-3xl animate-pulse"></div>
      </div>

      {/* Header */}
      <div className="relative bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border border-white/20 fms-animate-fade-in">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              🌍 NGO Dashboard
            </h1>
            <p className="text-gray-600 dark:text-gray-300 mt-2">
              Track project impact, manage beneficiaries, and monitor development programs
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/ngo/projects"
              className="px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl font-semibold hover:from-purple-600 hover:to-pink-600 transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 shadow-lg hover:shadow-xl"
            >
              Manage Projects
            </Link>
            <Link
              to="/ngo/beneficiaries"
              className="px-6 py-3 bg-gradient-to-r from-rose-500 to-orange-500 text-white rounded-xl font-semibold hover:from-rose-600 hover:to-orange-600 transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 shadow-lg hover:shadow-xl"
            >
              View Beneficiaries
            </Link>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard
          title="Total Projects"
          value={dashboardData.totalProjects}
          change={dashboardData.projectGrowth}
          changeType="positive"
          icon="📋"
          loading={loading}
        />
        <MetricCard
          title="Total Beneficiaries"
          value={formatNumber(dashboardData.totalBeneficiaries)}
          change={dashboardData.beneficiaryGrowth}
          changeType="positive"
          icon="👥"
          loading={loading}
        />
        <MetricCard
          title="Total Funding"
          value={formatCurrency(dashboardData.totalFunding)}
          change={dashboardData.fundingGrowth}
          changeType="positive"
          icon="💰"
          loading={loading}
        />
        <MetricCard
          title="Active Programs"
          value={dashboardData.activePrograms}
          change={dashboardData.programGrowth}
          changeType="positive"
          icon="🎯"
          loading={loading}
        />
      </div>

      {/* Charts and Analytics */}
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Projects by Sector */}
        <div className="relative bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border border-white/20 hover:shadow-3xl transition-all duration-300">
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-3">
            <span className="text-3xl">📊</span>
            Projects by Sector
          </h3>
          <ChartWidget
            type="doughnut"
            data={{
              labels: dashboardData.projectBySector.map(item => item.name),
              datasets: [{
                data: dashboardData.projectBySector.map(item => item.value),
                backgroundColor: dashboardData.projectBySector.map(item => item.color),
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

        {/* Funding by Source */}
        <div className="relative bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border border-white/20 hover:shadow-3xl transition-all duration-300">
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-3">
            <span className="text-3xl">💹</span>
            Funding by Source
          </h3>
          <ChartWidget
            type="bar"
            data={{
              labels: dashboardData.fundingBySource.map(item => item.name),
              datasets: [{
                label: 'Funding (ETB)',
                data: dashboardData.fundingBySource.map(item => item.value),
                backgroundColor: dashboardData.fundingBySource.map(item => item.color),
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
        {/* Top Projects */}
        <div className="lg:col-span-2 relative bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border border-white/20 hover:shadow-3xl transition-all duration-300">
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-3">
            <span className="text-3xl">🏆</span>
            Top Performing Projects
          </h3>
          <div className="space-y-4">
            {dashboardData.topProjects.map((project, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-gray-700 dark:to-gray-600 rounded-xl hover:shadow-lg transition-all duration-300 transform hover:scale-105">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white font-bold">
                    {index + 1}
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white">{project.name}</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-300">{formatNumber(project.beneficiaries)} beneficiaries</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-purple-600 dark:text-purple-400">{formatCurrency(project.funding)}</p>
                  <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                    project.status === 'Active' 
                      ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                      : 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
                  }`}>
                    {project.status}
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
      <div className="relative z-10 bg-gradient-to-r from-purple-500/10 to-pink-500/10 backdrop-blur-sm rounded-3xl p-8 border border-purple-200/50 dark:border-purple-800/50">
        <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-3">
          <span className="text-3xl">⚡</span>
          Quick Actions
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Link
            to="/ngo/projects/create"
            className="p-4 bg-white/80 dark:bg-gray-800/80 rounded-xl hover:shadow-lg transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 text-center"
          >
            <div className="text-3xl mb-2">📋</div>
            <h4 className="font-semibold text-gray-900 dark:text-white">New Project</h4>
          </Link>
          <Link
            to="/ngo/beneficiaries/add"
            className="p-4 bg-white/80 dark:bg-gray-800/80 rounded-xl hover:shadow-lg transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 text-center"
          >
            <div className="text-3xl mb-2">👥</div>
            <h4 className="font-semibold text-gray-900 dark:text-white">Add Beneficiary</h4>
          </Link>
          <Link
            to="/ngo/impact"
            className="p-4 bg-white/80 dark:bg-gray-800/80 rounded-xl hover:shadow-lg transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 text-center"
          >
            <div className="text-3xl mb-2">📊</div>
            <h4 className="font-semibold text-gray-900 dark:text-white">Impact Assessment</h4>
          </Link>
          <Link
            to="/ngo/reports"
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

export default NGODashboard;
