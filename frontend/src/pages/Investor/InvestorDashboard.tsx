import React, { useState, useEffect } from 'react';
import { Link } from 'react-router';
import MetricCard from '../../components/dashboard/MetricCard';
import ActivityFeed from '../../components/dashboard/ActivityFeed';
import ChartWidget from '../../components/dashboard/ChartWidget';
import { fmsApiService } from '../../services/fmsApiService';

const InvestorDashboard: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [dashboardData, setDashboardData] = useState({
    totalInvestments: 0,
    activeInvestments: 0,
    totalReturns: 0,
    portfolioValue: 0,
    investmentGrowth: 0,
    returnGrowth: 0,
    portfolioGrowth: 0,
    activeGrowth: 0,
    recentActivities: [],
    investmentDistribution: [],
    returnsByMonth: [],
    portfolioBreakdown: []
  });

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      // Mock data for investor dashboard
      const mockData = {
        totalInvestments: 8,
        activeInvestments: 6,
        totalReturns: 125000,
        portfolioValue: 450000,
        investmentGrowth: 25.5,
        returnGrowth: 18.7,
        portfolioGrowth: 22.3,
        activeGrowth: 15.2,
        recentActivities: [
          {
            id: 1,
            type: 'investment_made',
            message: 'Invested ETB 50,000 in Oromia wheat farm',
            timestamp: '2024-12-08T10:30:00Z',
            icon: '💰'
          },
          {
            id: 2,
            type: 'return_received',
            message: 'Received ETB 15,000 return from maize investment',
            timestamp: '2024-12-08T09:15:00Z',
            icon: '📈'
          },
          {
            id: 3,
            type: 'land_purchased',
            message: 'Purchased 2 hectares of farmland in Amhara region',
            timestamp: '2024-12-08T08:45:00Z',
            icon: '🏡'
          },
          {
            id: 4,
            type: 'portfolio_update',
            message: 'Portfolio value increased by 12% this month',
            timestamp: '2024-12-07T16:20:00Z',
            icon: '📊'
          }
        ],
        investmentDistribution: [
          { name: 'Crop Farming', value: 40, color: '#10B981' },
          { name: 'Livestock', value: 25, color: '#F59E0B' },
          { name: 'Land Purchase', value: 20, color: '#3B82F6' },
          { name: 'Agro-Processing', value: 15, color: '#8B5CF6' }
        ],
        returnsByMonth: [
          { name: 'Jan', value: 8500, color: '#10B981' },
          { name: 'Feb', value: 12000, color: '#10B981' },
          { name: 'Mar', value: 9800, color: '#10B981' },
          { name: 'Apr', value: 15000, color: '#10B981' },
          { name: 'May', value: 18000, color: '#10B981' },
          { name: 'Jun', value: 22000, color: '#10B981' }
        ],
        portfolioBreakdown: [
          { name: 'High Risk', value: 30, color: '#EF4444' },
          { name: 'Medium Risk', value: 45, color: '#F59E0B' },
          { name: 'Low Risk', value: 25, color: '#10B981' }
        ]
      };
      
      setDashboardData(mockData);
    } catch (error) {
      console.error('Error fetching investor dashboard data:', error);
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

  const formatPercentage = (value: number) => {
    return `${value}%`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-orange-50 to-red-50 dark:from-gray-900 dark:via-yellow-900 dark:to-orange-900 p-6 space-y-8">
      {/* Animated Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-yellow-200/20 rounded-full blur-3xl animate-float"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-orange-200/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-red-200/10 rounded-full blur-3xl animate-pulse"></div>
      </div>

      {/* Header */}
      <div className="relative bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border border-white/20 fms-animate-fade-in">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-yellow-600 to-orange-600 bg-clip-text text-transparent">
              💰 Investment Portfolio
            </h1>
            <p className="text-gray-600 dark:text-gray-300 mt-2">
              Track your agricultural investments, returns, and portfolio performance
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/investor/investments"
              className="px-6 py-3 bg-gradient-to-r from-yellow-500 to-orange-500 text-white rounded-xl font-semibold hover:from-yellow-600 hover:to-orange-600 transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 shadow-lg hover:shadow-xl"
            >
              View Investments
            </Link>
            <Link
              to="/investor/opportunities"
              className="px-6 py-3 bg-gradient-to-r from-red-500 to-pink-500 text-white rounded-xl font-semibold hover:from-red-600 hover:to-pink-600 transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 shadow-lg hover:shadow-xl"
            >
              New Opportunities
            </Link>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard
          title="Total Investments"
          value={dashboardData.totalInvestments}
          change={dashboardData.investmentGrowth}
          changeType="positive"
          icon="💼"
          loading={loading}
        />
        <MetricCard
          title="Active Investments"
          value={dashboardData.activeInvestments}
          change={dashboardData.activeGrowth}
          changeType="positive"
          icon="📈"
          loading={loading}
        />
        <MetricCard
          title="Total Returns"
          value={formatCurrency(dashboardData.totalReturns)}
          change={dashboardData.returnGrowth}
          changeType="positive"
          icon="💰"
          loading={loading}
        />
        <MetricCard
          title="Portfolio Value"
          value={formatCurrency(dashboardData.portfolioValue)}
          change={dashboardData.portfolioGrowth}
          changeType="positive"
          icon="📊"
          loading={loading}
        />
      </div>

      {/* Charts and Analytics */}
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Investment Distribution */}
        <div className="relative bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border border-white/20 hover:shadow-3xl transition-all duration-300">
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-3">
            <span className="text-3xl">🎯</span>
            Investment Distribution
          </h3>
          <ChartWidget
            type="doughnut"
            data={{
              labels: dashboardData.investmentDistribution.map(item => item.name),
              datasets: [{
                data: dashboardData.investmentDistribution.map(item => item.value),
                backgroundColor: dashboardData.investmentDistribution.map(item => item.color),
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

        {/* Monthly Returns */}
        <div className="relative bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border border-white/20 hover:shadow-3xl transition-all duration-300">
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-3">
            <span className="text-3xl">📈</span>
            Monthly Returns
          </h3>
          <ChartWidget
            type="line"
            data={{
              labels: dashboardData.returnsByMonth.map(item => item.name),
              datasets: [{
                label: 'Returns (ETB)',
                data: dashboardData.returnsByMonth.map(item => item.value),
                borderColor: '#F59E0B',
                backgroundColor: 'rgba(245, 158, 11, 0.1)',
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
        {/* Portfolio Risk Analysis */}
        <div className="lg:col-span-2 relative bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border border-white/20 hover:shadow-3xl transition-all duration-300">
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-3">
            <span className="text-3xl">⚖️</span>
            Portfolio Risk Analysis
          </h3>
          <div className="space-y-4">
            {dashboardData.portfolioBreakdown.map((item, index) => (
              <div key={index} className="p-4 bg-gradient-to-r from-yellow-50 to-orange-50 dark:from-gray-700 dark:to-gray-600 rounded-xl hover:shadow-lg transition-all duration-300 transform hover:scale-105">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className={`w-4 h-4 rounded-full`} style={{ backgroundColor: item.color }}></div>
                    <div>
                      <h4 className="font-semibold text-gray-900 dark:text-white">{item.name} Risk</h4>
                      <p className="text-sm text-gray-600 dark:text-gray-300">Portfolio allocation</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold" style={{ color: item.color }}>{formatPercentage(item.value)}</p>
                  </div>
                </div>
                <div className="mt-3 w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <div 
                    className="h-2 rounded-full transition-all duration-500" 
                    style={{ 
                      width: `${item.value}%`, 
                      backgroundColor: item.color 
                    }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activities */}
        <ActivityFeed
          title="Investment Activities"
          activities={dashboardData.recentActivities}
          loading={loading}
        />
      </div>

      {/* Quick Actions */}
      <div className="relative z-10 bg-gradient-to-r from-yellow-500/10 to-orange-500/10 backdrop-blur-sm rounded-3xl p-8 border border-yellow-200/50 dark:border-yellow-800/50">
        <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-3">
          <span className="text-3xl">⚡</span>
          Investment Quick Actions
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Link
            to="/investor/investments/new"
            className="p-4 bg-white/80 dark:bg-gray-800/80 rounded-xl hover:shadow-lg transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 text-center"
          >
            <div className="text-3xl mb-2">💼</div>
            <h4 className="font-semibold text-gray-900 dark:text-white">New Investment</h4>
          </Link>
          <Link
            to="/investor/lands"
            className="p-4 bg-white/80 dark:bg-gray-800/80 rounded-xl hover:shadow-lg transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 text-center"
          >
            <div className="text-3xl mb-2">🏡</div>
            <h4 className="font-semibold text-gray-900 dark:text-white">Browse Lands</h4>
          </Link>
          <Link
            to="/investor/portfolio"
            className="p-4 bg-white/80 dark:bg-gray-800/80 rounded-xl hover:shadow-lg transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 text-center"
          >
            <div className="text-3xl mb-2">📊</div>
            <h4 className="font-semibold text-gray-900 dark:text-white">Portfolio</h4>
          </Link>
          <Link
            to="/investor/analytics"
            className="p-4 bg-white/80 dark:bg-gray-800/80 rounded-xl hover:shadow-lg transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 text-center"
          >
            <div className="text-3xl mb-2">📈</div>
            <h4 className="font-semibold text-gray-900 dark:text-white">Analytics</h4>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default InvestorDashboard;
