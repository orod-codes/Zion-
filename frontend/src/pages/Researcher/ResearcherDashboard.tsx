import React, { useState, useEffect } from 'react';
import { Link } from 'react-router';
import MetricCard from '../../components/dashboard/MetricCard';
import ActivityFeed from '../../components/dashboard/ActivityFeed';
import ChartWidget from '../../components/dashboard/ChartWidget';
import { fmsApiService } from '../../services/fmsApiService';

const ResearcherDashboard: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [dashboardData, setDashboardData] = useState({
    activeStudies: 0,
    dataPoints: 0,
    publications: 0,
    collaborations: 0,
    studiesGrowth: 0,
    dataGrowth: 0,
    publicationsGrowth: 0,
    collaborationsGrowth: 0,
    recentActivities: [],
    studyProgress: [],
    dataCollection: [],
    upcomingDeadlines: []
  });

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      // Simulate API call - replace with actual API endpoint
      const response = await fmsApiService.get('/researcher/dashboard');
      
      if (response.success && response.data) {
        setDashboardData(response.data);
      } else {
        // Fallback to mock data
        setDashboardData({
          activeStudies: 12,
          dataPoints: 45678,
          publications: 8,
          collaborations: 15,
          studiesGrowth: 15.2,
          dataGrowth: 22.1,
          publicationsGrowth: 8.5,
          collaborationsGrowth: 12.3,
          recentActivities: [
            {
              id: 1,
              type: 'study',
              title: 'New crop yield study published',
              timestamp: '2 hours ago',
              status: 'completed'
            },
            {
              id: 2,
              type: 'data',
              title: 'Weather data collection completed',
              timestamp: '4 hours ago',
              status: 'completed'
            },
            {
              id: 3,
              type: 'collaboration',
              title: 'New research partnership established',
              timestamp: '1 day ago',
              status: 'pending'
            }
          ],
          studyProgress: [
            { name: 'Crop Genetics', progress: 75, status: 'active' },
            { name: 'Soil Analysis', progress: 60, status: 'active' },
            { name: 'Climate Impact', progress: 90, status: 'completed' },
            { name: 'Yield Optimization', progress: 45, status: 'active' }
          ],
          dataCollection: [
            { month: 'Jan', dataPoints: 1200 },
            { month: 'Feb', dataPoints: 1500 },
            { month: 'Mar', dataPoints: 1800 },
            { month: 'Apr', dataPoints: 2100 },
            { month: 'May', dataPoints: 2400 },
            { month: 'Jun', dataPoints: 2800 }
          ],
          upcomingDeadlines: [
            {
              id: 1,
              title: 'Research Proposal Submission',
              deadline: '2024-01-15',
              priority: 'high'
            },
            {
              id: 2,
              title: 'Data Analysis Report',
              deadline: '2024-01-20',
              priority: 'medium'
            },
            {
              id: 3,
              title: 'Conference Presentation',
              deadline: '2024-01-25',
              priority: 'high'
            }
          ]
        });
      }
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
      // Set fallback data on error
      setDashboardData({
        activeStudies: 12,
        dataPoints: 45678,
        publications: 8,
        collaborations: 15,
        studiesGrowth: 15.2,
        dataGrowth: 22.1,
        publicationsGrowth: 8.5,
        collaborationsGrowth: 12.3,
        recentActivities: [],
        studyProgress: [],
        dataCollection: [],
        upcomingDeadlines: []
      });
    } finally {
      setLoading(false);
    }
  };

  const metrics = [
    {
      title: 'Active Studies',
      value: dashboardData.activeStudies.toString(),
      change: `+${dashboardData.studiesGrowth}%`,
      changeType: 'positive' as const,
      icon: '🔬',
      description: 'Research studies in progress'
    },
    {
      title: 'Data Points',
      value: dashboardData.dataPoints.toLocaleString(),
      change: `+${dashboardData.dataGrowth}%`,
      changeType: 'positive' as const,
      icon: '📊',
      description: 'Data collected this year'
    },
    {
      title: 'Publications',
      value: dashboardData.publications.toString(),
      change: `+${dashboardData.publicationsGrowth}%`,
      changeType: 'positive' as const,
      icon: '📚',
      description: 'Published research papers'
    },
    {
      title: 'Collaborations',
      value: dashboardData.collaborations.toString(),
      change: `+${dashboardData.collaborationsGrowth}%`,
      changeType: 'positive' as const,
      icon: '🤝',
      description: 'Active partnerships'
    }
  ];

  if (loading) {
    return (
      <div className="bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-100">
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
            Research Dashboard
          </h1>
          <p className="text-gray-600 text-lg">
            Monitor your research activities, data collection, and publications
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
          {/* Study Progress Chart */}
          <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-white/20">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">Study Progress</h3>
            <ChartWidget
              type="bar"
              data={{
                labels: dashboardData.studyProgress.map(study => study.name),
                datasets: [{
                  label: 'Progress (%)',
                  data: dashboardData.studyProgress.map(study => study.progress),
                  backgroundColor: [
                    'rgba(147, 51, 234, 0.8)',
                    'rgba(59, 130, 246, 0.8)',
                    'rgba(16, 185, 129, 0.8)',
                    'rgba(245, 158, 11, 0.8)'
                  ],
                  borderColor: [
                    'rgba(147, 51, 234, 1)',
                    'rgba(59, 130, 246, 1)',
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
                    display: false
                  }
                },
                scales: {
                  y: {
                    beginAtZero: true,
                    max: 100,
                    ticks: {
                      callback: function(value) {
                        return value + '%';
                      }
                    }
                  }
                }
              }}
            />
          </div>

          {/* Data Collection Trend */}
          <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-white/20">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">Data Collection Trend</h3>
            <ChartWidget
              type="line"
              data={{
                labels: dashboardData.dataCollection.map(item => item.month),
                datasets: [{
                  label: 'Data Points',
                  data: dashboardData.dataCollection.map(item => item.dataPoints),
                  borderColor: 'rgba(147, 51, 234, 1)',
                  backgroundColor: 'rgba(147, 51, 234, 0.1)',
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

          {/* Upcoming Deadlines */}
          <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-white/20">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">Upcoming Deadlines</h3>
            <div className="space-y-4">
              {dashboardData.upcomingDeadlines.map((deadline) => (
                <div
                  key={deadline.id}
                  className="flex items-center justify-between p-4 bg-white/50 rounded-xl border border-white/30"
                >
                  <div>
                    <h4 className="font-medium text-gray-800">{deadline.title}</h4>
                    <p className="text-sm text-gray-600">{deadline.deadline}</p>
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${
                      deadline.priority === 'high'
                        ? 'bg-red-100 text-red-800'
                        : 'bg-yellow-100 text-yellow-800'
                    }`}
                  >
                    {deadline.priority}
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
              to="/researcher/studies"
              className="flex items-center justify-center p-4 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-xl hover:from-green-600 hover:to-emerald-600 transition-all duration-200 transform hover:scale-105"
            >
              <span className="mr-2">🔬</span>
              New Study
            </Link>
            <Link
              to="/researcher/data"
              className="flex items-center justify-center p-4 bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-xl hover:from-emerald-600 hover:to-teal-600 transition-all duration-200 transform hover:scale-105"
            >
              <span className="mr-2">📊</span>
              Collect Data
            </Link>
            <Link
              to="/researcher/publications"
              className="flex items-center justify-center p-4 bg-gradient-to-r from-teal-500 to-cyan-500 text-white rounded-xl hover:from-teal-600 hover:to-cyan-600 transition-all duration-200 transform hover:scale-105"
            >
              <span className="mr-2">📚</span>
              Publish Paper
            </Link>
            <Link
              to="/researcher/collaborations"
              className="flex items-center justify-center p-4 bg-gradient-to-r from-cyan-500 to-blue-500 text-white rounded-xl hover:from-cyan-600 hover:to-blue-600 transition-all duration-200 transform hover:scale-105"
            >
              <span className="mr-2">🤝</span>
              Collaborate
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResearcherDashboard;