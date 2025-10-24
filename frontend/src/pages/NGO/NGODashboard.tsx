import React, { useState, useEffect } from 'react';
import { Link } from 'react-router';
import MetricCard from '../../components/dashboard/MetricCard';
import ActivityFeed from '../../components/dashboard/ActivityFeed';
import ChartWidget from '../../components/dashboard/ChartWidget';
import { fmsApiService } from '../../services/fmsApiService';

const NGODashboard: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [dashboardData, setDashboardData] = useState({
    activePrograms: 0,
    beneficiaries: 0,
    fundingReceived: 0,
    volunteers: 0,
    programsGrowth: 0,
    beneficiariesGrowth: 0,
    fundingGrowth: 0,
    volunteersGrowth: 0,
    recentActivities: [],
    programImpact: [],
    fundingSources: [],
    upcomingEvents: []
  });

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      // Simulate API call - replace with actual API endpoint
      const response = await fmsApiService.get('/ngo/dashboard');
      
      if (response.success && response.data) {
        setDashboardData(response.data);
      } else {
        // Fallback to mock data
        setDashboardData({
          activePrograms: 8,
          beneficiaries: 15420,
          fundingReceived: 1200000,
          volunteers: 245,
          programsGrowth: 12.5,
          beneficiariesGrowth: 18.3,
          fundingGrowth: 25.1,
          volunteersGrowth: 8.7,
          recentActivities: [
            {
              id: 1,
              type: 'program',
              title: 'Sustainable farming workshop completed',
              timestamp: '2 hours ago',
              status: 'completed'
            },
            {
              id: 2,
              type: 'funding',
              title: 'New grant received from international donor',
              timestamp: '5 hours ago',
              status: 'completed'
            },
            {
              id: 3,
              type: 'volunteer',
              title: 'New volunteer training program launched',
              timestamp: '1 day ago',
              status: 'active'
            }
          ],
          programImpact: [
            { program: 'Education', beneficiaries: 5000, impact: 85 },
            { program: 'Healthcare', beneficiaries: 3200, impact: 92 },
            { program: 'Agriculture', beneficiaries: 4200, impact: 78 },
            { program: 'Environment', beneficiaries: 3020, impact: 88 }
          ],
          fundingSources: [
            { month: 'Jan', amount: 80000 },
            { month: 'Feb', amount: 95000 },
            { month: 'Mar', amount: 110000 },
            { month: 'Apr', amount: 125000 },
            { month: 'May', amount: 140000 },
            { month: 'Jun', amount: 160000 }
          ],
          upcomingEvents: [
            {
              id: 1,
              title: 'Community Health Outreach',
              date: '2024-01-20',
              location: 'Rural Village A',
              type: 'healthcare'
            },
            {
              id: 2,
              title: 'Agricultural Training Workshop',
              date: '2024-01-25',
              location: 'Community Center',
              type: 'education'
            },
            {
              id: 3,
              title: 'Environmental Conservation Drive',
              date: '2024-01-30',
              location: 'Forest Reserve',
              type: 'environment'
            }
          ]
        });
      }
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
      // Set fallback data on error
      setDashboardData({
        activePrograms: 8,
        beneficiaries: 15420,
        fundingReceived: 1200000,
        volunteers: 245,
        programsGrowth: 12.5,
        beneficiariesGrowth: 18.3,
        fundingGrowth: 25.1,
        volunteersGrowth: 8.7,
        recentActivities: [],
        programImpact: [],
        fundingSources: [],
        upcomingEvents: []
      });
    } finally {
      setLoading(false);
    }
  };

  const metrics = [
    {
      title: 'Active Programs',
      value: dashboardData.activePrograms.toString(),
      change: `+${dashboardData.programsGrowth}%`,
      changeType: 'positive' as const,
      icon: '🌱',
      description: 'Ongoing community programs'
    },
    {
      title: 'Beneficiaries',
      value: dashboardData.beneficiaries.toLocaleString(),
      change: `+${dashboardData.beneficiariesGrowth}%`,
      changeType: 'positive' as const,
      icon: '👥',
      description: 'People served this year'
    },
    {
      title: 'Funding Received',
      value: `$${(dashboardData.fundingReceived / 1000).toFixed(0)}K`,
      change: `+${dashboardData.fundingGrowth}%`,
      changeType: 'positive' as const,
      icon: '💵',
      description: 'Total funding this year'
    },
    {
      title: 'Volunteers',
      value: dashboardData.volunteers.toString(),
      change: `+${dashboardData.volunteersGrowth}%`,
      changeType: 'positive' as const,
      icon: '🤝',
      description: 'Active volunteers'
    }
  ];

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-100 p-4 md:p-6 lg:p-8">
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
            NGO Dashboard
          </h1>
          <p className="text-gray-600 text-lg">
            Track your programs, beneficiaries, and community impact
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
          {/* Program Impact Chart */}
          <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-white/20">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">Program Impact</h3>
            <ChartWidget
              type="bar"
              data={{
                labels: dashboardData.programImpact.map(program => program.program),
                datasets: [{
                  label: 'Impact Score (%)',
                  data: dashboardData.programImpact.map(program => program.impact),
                  backgroundColor: [
                    'rgba(34, 197, 94, 0.8)',
                    'rgba(16, 185, 129, 0.8)',
                    'rgba(6, 182, 212, 0.8)',
                    'rgba(8, 145, 178, 0.8)'
                  ],
                  borderColor: [
                    'rgba(34, 197, 94, 1)',
                    'rgba(16, 185, 129, 1)',
                    'rgba(6, 182, 212, 1)',
                    'rgba(8, 145, 178, 1)'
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

          {/* Funding Sources Trend */}
          <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-white/20">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">Funding Trends</h3>
            <ChartWidget
              type="line"
              data={{
                labels: dashboardData.fundingSources.map(item => item.month),
                datasets: [{
                  label: 'Funding ($)',
                  data: dashboardData.fundingSources.map(item => item.amount / 1000),
                  borderColor: 'rgba(34, 197, 94, 1)',
                  backgroundColor: 'rgba(34, 197, 94, 0.1)',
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
                        return '$' + value + 'K';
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

          {/* Upcoming Events */}
          <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-white/20">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">Upcoming Events</h3>
            <div className="space-y-4">
              {dashboardData.upcomingEvents.map((event) => (
                <div
                  key={event.id}
                  className="flex items-center justify-between p-4 bg-white/50 rounded-xl border border-white/30"
                >
                  <div>
                    <h4 className="font-medium text-gray-800">{event.title}</h4>
                    <p className="text-sm text-gray-600">{event.date} • {event.location}</p>
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${
                      event.type === 'healthcare'
                        ? 'bg-red-100 text-red-800'
                        : event.type === 'education'
                        ? 'bg-blue-100 text-blue-800'
                        : 'bg-green-100 text-green-800'
                    }`}
                  >
                    {event.type}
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
              to="/ngo/programs"
              className="flex items-center justify-center p-4 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-xl hover:from-green-600 hover:to-emerald-600 transition-all duration-200 transform hover:scale-105"
            >
              <span className="mr-2">🌱</span>
              New Program
            </Link>
            <Link
              to="/ngo/beneficiaries"
              className="flex items-center justify-center p-4 bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-xl hover:from-emerald-600 hover:to-teal-600 transition-all duration-200 transform hover:scale-105"
            >
              <span className="mr-2">👥</span>
              Add Beneficiary
            </Link>
            <Link
              to="/ngo/volunteers"
              className="flex items-center justify-center p-4 bg-gradient-to-r from-teal-500 to-cyan-500 text-white rounded-xl hover:from-teal-600 hover:to-cyan-600 transition-all duration-200 transform hover:scale-105"
            >
              <span className="mr-2">🤝</span>
              Manage Volunteers
            </Link>
            <Link
              to="/ngo/reports"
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

export default NGODashboard;