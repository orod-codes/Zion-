import React from 'react';
import { useI18n } from '../../i18n/I18nContext';
import { CropManagement, WeatherWidget, MarketPrices, FarmActivities } from '../../components/role-specific/FarmerComponents';
import { MetricWidget, ProgressWidget, QuickActionsWidget, ActivityFeedWidget } from '../../components/widgets/WidgetLibrary';

const EnhancedFarmerDashboard: React.FC = () => {
  const { t } = useI18n();

  // Mock data for farmer metrics
  const metrics = [
    {
      title: t('dashboard.totalCrops'),
      value: '12',
      change: '+8%',
      changeType: 'positive' as const,
      icon: '🌾',
      description: t('dashboard.cropsThisSeason')
    },
    {
      title: t('dashboard.totalLivestock'),
      value: '8',
      change: '+12%',
      changeType: 'positive' as const,
      icon: '🐄',
      description: t('dashboard.livestockThisYear')
    },
    {
      title: t('dashboard.monthlyRevenue'),
      value: '₦45,000',
      change: '+15%',
      changeType: 'positive' as const,
      icon: '💰',
      description: t('dashboard.revenueThisMonth')
    },
    {
      title: t('dashboard.pendingTasks'),
      value: '5',
      change: '-20%',
      changeType: 'positive' as const,
      icon: '📋',
      description: t('dashboard.tasksRemaining')
    }
  ];

  // Mock activities data
  const activities = [
    {
      id: '1',
      title: 'Maize Planted',
      description: 'Planted 2 hectares of maize in Field A',
      timestamp: '2 hours ago',
      icon: '🌽',
      type: 'success' as const
    },
    {
      id: '2',
      title: 'Irrigation Completed',
      description: 'Completed irrigation for Field B',
      timestamp: '4 hours ago',
      icon: '💧',
      type: 'info' as const
    },
    {
      id: '3',
      title: 'Harvest Scheduled',
      description: 'Wheat harvest scheduled for tomorrow',
      timestamp: '1 day ago',
      icon: '🌾',
      type: 'warning' as const
    },
    {
      id: '4',
      title: 'Equipment Maintenance',
      description: 'Tractor maintenance completed',
      timestamp: '2 days ago',
      icon: '🚜',
      type: 'success' as const
    }
  ];

  // Quick actions for farmers
  const quickActions = [
    {
      id: '1',
      title: 'Plant Crop',
      description: 'Add new crop',
      icon: '🌱',
      color: 'green' as const,
      onClick: () => console.log('Plant crop clicked')
    },
    {
      id: '2',
      title: 'Record Harvest',
      description: 'Log harvest data',
      icon: '🌾',
      color: 'yellow' as const,
      onClick: () => console.log('Record harvest clicked')
    },
    {
      id: '3',
      title: 'Check Weather',
      description: 'View forecast',
      icon: '🌤️',
      color: 'blue' as const,
      onClick: () => console.log('Check weather clicked')
    },
    {
      id: '4',
      title: 'Market Prices',
      description: 'View prices',
      icon: '💰',
      color: 'purple' as const,
      onClick: () => console.log('Market prices clicked')
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-blue-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2 animate-fade-in">
            {t('dashboard.farmerDashboard')}
          </h1>
          <p className="text-lg text-gray-600 animate-fade-in-delay">
            {t('dashboard.farmerSubtitle')}
          </p>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {metrics.map((metric, index) => (
            <div
              key={metric.title}
              className="animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <MetricWidget {...metric} />
            </div>
          ))}
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          {/* Left Column - Role-specific Components */}
          <div className="lg:col-span-2 space-y-8">
            {/* Crop Management */}
            <div className="animate-slide-up-delay">
              <CropManagement />
            </div>

            {/* Weather and Market Prices */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-slide-up-delay-2">
              <WeatherWidget />
              <MarketPrices />
            </div>

            {/* Farm Activities */}
            <div className="animate-slide-up-delay-3">
              <FarmActivities />
            </div>
          </div>

          {/* Right Column - Widgets and Activities */}
          <div className="space-y-8">
            {/* Quick Actions */}
            <div className="animate-slide-up-delay">
              <QuickActionsWidget
                title={t('dashboard.quickActions')}
                actions={quickActions}
                columns={2}
              />
            </div>

            {/* Progress Widgets */}
            <div className="space-y-6 animate-slide-up-delay-2">
              <ProgressWidget
                title="Crop Growth Progress"
                value={75}
                color="green"
                description="Maize field growth progress"
              />
              <ProgressWidget
                title="Season Completion"
                value={60}
                color="blue"
                description="Current season progress"
              />
            </div>

            {/* Activity Feed */}
            <div className="animate-slide-up-delay-3">
              <ActivityFeedWidget
                title={t('dashboard.recentActivities')}
                activities={activities}
                maxItems={4}
              />
            </div>
          </div>
        </div>

        {/* Additional Information Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-slide-up-delay-4">
          <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/20">
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
              <span className="text-2xl mr-3">📊</span>
              Farm Statistics
            </h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Total Land Area</span>
                <span className="text-sm font-medium">15 hectares</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Active Fields</span>
                <span className="text-sm font-medium">8 fields</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Equipment</span>
                <span className="text-sm font-medium">3 tractors</span>
              </div>
            </div>
          </div>

          <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/20">
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
              <span className="text-2xl mr-3">🎯</span>
              This Month Goals
            </h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Planting Target</span>
                <span className="text-sm font-medium text-green-600">✓ Completed</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Harvest Target</span>
                <span className="text-sm font-medium text-yellow-600">In Progress</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Revenue Target</span>
                <span className="text-sm font-medium text-blue-600">₦40,000/₦50,000</span>
              </div>
            </div>
          </div>

          <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/20">
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
              <span className="text-2xl mr-3">🔔</span>
              Notifications
            </h3>
            <div className="space-y-3">
              <div className="p-2 bg-blue-50 rounded-lg">
                <p className="text-xs text-blue-800">Weather alert: Rain expected tomorrow</p>
              </div>
              <div className="p-2 bg-green-50 rounded-lg">
                <p className="text-xs text-green-800">Market price increased for maize</p>
              </div>
              <div className="p-2 bg-yellow-50 rounded-lg">
                <p className="text-xs text-yellow-800">Equipment maintenance due</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EnhancedFarmerDashboard;
