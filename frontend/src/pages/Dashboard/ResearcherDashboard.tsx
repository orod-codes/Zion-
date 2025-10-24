import React, { useState, useEffect } from 'react';
import { Link } from 'react-router';
import MetricCard from '../../components/dashboard/MetricCard';
import ActivityFeed from '../../components/dashboard/ActivityFeed';
import ChartWidget from '../../components/dashboard/ChartWidget';
import { fmsApiService } from '../../services/fmsApiService';

const ResearcherDashboard: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [dashboardData, setDashboardData] = useState({
    totalStudies: 0,
    totalDataPoints: 0,
    totalPublications: 0,
    activeResearch: 0,
    studyGrowth: 0,
    dataGrowth: 0,
    publicationGrowth: 0,
    researchGrowth: 0,
    recentActivities: [],
    researchByField: [],
    dataBySource: [],
    topStudies: []
  });

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      // Mock data for now - replace with actual API calls
      const mockData = {
        totalStudies: 18,
        totalDataPoints: 125000,
        totalPublications: 12,
        activeResearch: 6,
        studyGrowth: 25.0,
        dataGrowth: 35.7,
        publicationGrowth: 18.2,
        researchGrowth: 15.8,
        recentActivities: [
          {
            id: 1,
            type: 'study_published',
            message: 'New study on climate adaptation published in Agricultural Journal',
            timestamp: '2024-12-08T10:30:00Z',
            icon: '📚'
          },
          {
            id: 2,
            type: 'data_collected',
            message: 'Field data collection completed for soil analysis study',
            timestamp: '2024-12-08T09:15:00Z',
            icon: '📊'
          },
          {
            id: 3,
            type: 'collaboration',
            message: 'New research collaboration established with international university',
            timestamp: '2024-12-08T08:45:00Z',
            icon: '🤝'
          },
          {
            id: 4,
            type: 'conference',
            message: 'Research findings presented at Agricultural Innovation Conference',
            timestamp: '2024-12-07T16:20:00Z',
            icon: '🎤'
          }
        ],
        researchByField: [
          { name: 'Climate Adaptation', value: 30, color: '#10B981' },
          { name: 'Soil Science', value: 25, color: '#F59E0B' },
          { name: 'Crop Genetics', value: 20, color: '#3B82F6' },
          { name: 'Water Management', value: 15, color: '#06B6D4' },
          { name: 'Sustainable Agriculture', value: 10, color: '#8B5CF6' }
        ],
        dataBySource: [
          { name: 'Field Surveys', value: 45000, color: '#10B981' },
          { name: 'Satellite Data', value: 35000, color: '#3B82F6' },
          { name: 'Weather Stations', value: 25000, color: '#06B6D4' },
          { name: 'Laboratory Tests', value: 20000, color: '#F59E0B' }
        ],
        topStudies: [
          { name: 'Climate Smart Agriculture in Ethiopia', dataPoints: 15000, publications: 3, status: 'Ongoing' },
          { name: 'Soil Health Assessment Study', dataPoints: 12000, publications: 2, status: 'Completed' },
          { name: 'Water Conservation Techniques', dataPoints: 10000, publications: 2, status: 'Ongoing' }
        ]
      };
      
      setDashboardData(mockData);
    } catch (error) {
      console.error('Error fetching researcher dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatNumber = (num: number) => {
    return new Intl.NumberFormat('en-ET').format(num);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-blue-50 to-cyan-50 dark:from-gray-900 dark:via-indigo-900 dark:to-blue-900 p-6 space-y-8">
      {/* Animated Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-indigo-200/20 rounded-full blur-3xl animate-float"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-200/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-cyan-200/10 rounded-full blur-3xl animate-pulse"></div>
      </div>

      {/* Header */}
      <div className="relative bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border border-white/20 fms-animate-fade-in">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-indigo-600 to-blue-600 bg-clip-text text-transparent">
              🔬 Researcher Dashboard
            </h1>
            <p className="text-gray-600 dark:text-gray-300 mt-2">
              Access agricultural data, manage research studies, and track scientific publications
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/researcher/studies"
              className="px-6 py-3 bg-gradient-to-r from-indigo-500 to-blue-500 text-white rounded-xl font-semibold hover:from-indigo-600 hover:to-blue-600 transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 shadow-lg hover:shadow-xl"
            >
              Manage Studies
            </Link>
            <Link
              to="/researcher/data"
              className="px-6 py-3 bg-gradient-to-r from-cyan-500 to-teal-500 text-white rounded-xl font-semibold hover:from-cyan-600 hover:to-teal-600 transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 shadow-lg hover:shadow-xl"
            >
              Access Data
            </Link>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard
          title="Total Studies"
          value={dashboardData.totalStudies}
          change={dashboardData.studyGrowth}
          changeType="positive"
          icon="📚"
          loading={loading}
        />
        <MetricCard
          title="Data Points"
          value={formatNumber(dashboardData.totalDataPoints)}
          change={dashboardData.dataGrowth}
          changeType="positive"
          icon="📊"
          loading={loading}
        />
        <MetricCard
          title="Publications"
          value={dashboardData.totalPublications}
          change={dashboardData.publicationGrowth}
          changeType="positive"
          icon="📄"
          loading={loading}
        />
        <MetricCard
          title="Active Research"
          value={dashboardData.activeResearch}
          change={dashboardData.researchGrowth}
          changeType="positive"
          icon="🔬"
          loading={loading}
        />
      </div>

      {/* Charts and Analytics */}
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Research by Field */}
        <div className="relative bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border border-white/20 hover:shadow-3xl transition-all duration-300">
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-3">
            <span className="text-3xl">📊</span>
            Research by Field
          </h3>
          <ChartWidget
            type="doughnut"
            data={{
              labels: dashboardData.researchByField.map(item => item.name),
              datasets: [{
                data: dashboardData.researchByField.map(item => item.value),
                backgroundColor: dashboardData.researchByField.map(item => item.color),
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

        {/* Data by Source */}
        <div className="relative bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border border-white/20 hover:shadow-3xl transition-all duration-300">
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-3">
            <span className="text-3xl">💹</span>
            Data by Source
          </h3>
          <ChartWidget
            type="bar"
            data={{
              labels: dashboardData.dataBySource.map(item => item.name),
              datasets: [{
                label: 'Data Points',
                data: dashboardData.dataBySource.map(item => item.value),
                backgroundColor: dashboardData.dataBySource.map(item => item.color),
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
                      return formatNumber(value as number);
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
        {/* Top Studies */}
        <div className="lg:col-span-2 relative bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border border-white/20 hover:shadow-3xl transition-all duration-300">
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-3">
            <span className="text-3xl">🏆</span>
            Top Research Studies
          </h3>
          <div className="space-y-4">
            {dashboardData.topStudies.map((study, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-gradient-to-r from-indigo-50 to-blue-50 dark:from-gray-700 dark:to-gray-600 rounded-xl hover:shadow-lg transition-all duration-300 transform hover:scale-105">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-gradient-to-r from-indigo-500 to-blue-500 rounded-full flex items-center justify-center text-white font-bold">
                    {index + 1}
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white">{study.name}</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-300">{formatNumber(study.dataPoints)} data points</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-indigo-600 dark:text-indigo-400">{study.publications} publications</p>
                  <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                    study.status === 'Ongoing' 
                      ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                      : 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
                  }`}>
                    {study.status}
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
      <div className="relative z-10 bg-gradient-to-r from-indigo-500/10 to-blue-500/10 backdrop-blur-sm rounded-3xl p-8 border border-indigo-200/50 dark:border-indigo-800/50">
        <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-3">
          <span className="text-3xl">⚡</span>
          Quick Actions
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Link
            to="/researcher/studies/create"
            className="p-4 bg-white/80 dark:bg-gray-800/80 rounded-xl hover:shadow-lg transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 text-center"
          >
            <div className="text-3xl mb-2">📚</div>
            <h4 className="font-semibold text-gray-900 dark:text-white">New Study</h4>
          </Link>
          <Link
            to="/researcher/data/export"
            className="p-4 bg-white/80 dark:bg-gray-800/80 rounded-xl hover:shadow-lg transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 text-center"
          >
            <div className="text-3xl mb-2">📊</div>
            <h4 className="font-semibold text-gray-900 dark:text-white">Export Data</h4>
          </Link>
          <Link
            to="/researcher/analytics"
            className="p-4 bg-white/80 dark:bg-gray-800/80 rounded-xl hover:shadow-lg transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 text-center"
          >
            <div className="text-3xl mb-2">📈</div>
            <h4 className="font-semibold text-gray-900 dark:text-white">Data Analytics</h4>
          </Link>
          <Link
            to="/researcher/collaborations"
            className="p-4 bg-white/80 dark:bg-gray-800/80 rounded-xl hover:shadow-lg transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 text-center"
          >
            <div className="text-3xl mb-2">🤝</div>
            <h4 className="font-semibold text-gray-900 dark:text-white">Collaborations</h4>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ResearcherDashboard;
