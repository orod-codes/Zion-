import React, { useState } from 'react';
import { useI18n } from '../../i18n/I18nContext';
import { 
  PieChartIcon as ChartBarIcon, 
  BoxIcon as FishIcon, 
  BoxIcon as WaterIcon, 
  CalenderIcon as CalendarIcon,
  BoxCubeIcon as MapIcon,
  BoltIcon as BeakerIcon,
  DollarLineIcon as CurrencyDollarIcon,
  GroupIcon as UsersIcon,
  ArrowRightIcon as TruckIcon,
  DocsIcon as DocumentTextIcon
} from '../../icons';

const FisheriesPage: React.FC = () => {
  const { t } = useI18n();
  const [activeTab, setActiveTab] = useState('overview');

  const tabs = [
    { id: 'overview', label: t('fisheries.overview'), icon: ChartBarIcon },
    { id: 'fish-stocks', label: t('fisheries.fishStocks'), icon: FishIcon },
    { id: 'water-quality', label: t('fisheries.waterQuality'), icon: WaterIcon },
    { id: 'harvesting', label: t('fisheries.harvesting'), icon: CalendarIcon },
    { id: 'locations', label: t('fisheries.locations'), icon: MapIcon },
    { id: 'research', label: t('fisheries.research'), icon: BeakerIcon },
    { id: 'economics', label: t('fisheries.economics'), icon: CurrencyDollarIcon },
    { id: 'fishermen', label: t('fisheries.fishermen'), icon: UsersIcon },
    { id: 'distribution', label: t('fisheries.distribution'), icon: TruckIcon },
    { id: 'reports', label: t('fisheries.reports'), icon: DocumentTextIcon }
  ];

  const renderOverview = () => (
    <div className="space-y-6">
      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-white/70">{t('fisheries.totalCatch')}</p>
              <p className="text-2xl font-bold text-white">2,847 kg</p>
              <p className="text-xs text-green-400">+12.5% from last month</p>
            </div>
            <FishIcon className="h-8 w-8 text-blue-400" />
          </div>
        </div>
        
        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-white/70">{t('fisheries.activeFishermen')}</p>
              <p className="text-2xl font-bold text-white">156</p>
              <p className="text-xs text-green-400">+8 new this month</p>
            </div>
            <UsersIcon className="h-8 w-8 text-green-400" />
          </div>
        </div>
        
        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-white/70">{t('fisheries.waterBodies')}</p>
              <p className="text-2xl font-bold text-white">23</p>
              <p className="text-xs text-blue-400">Active monitoring</p>
            </div>
            <WaterIcon className="h-8 w-8 text-cyan-400" />
          </div>
        </div>
        
        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-white/70">{t('fisheries.monthlyRevenue')}</p>
              <p className="text-2xl font-bold text-white">$12,450</p>
              <p className="text-xs text-green-400">+15.2% growth</p>
            </div>
            <CurrencyDollarIcon className="h-8 w-8 text-yellow-400" />
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
          <h3 className="text-lg font-semibold text-white mb-4">{t('fisheries.catchTrends')}</h3>
          <div className="h-64 flex items-center justify-center">
            <div className="text-center">
              <ChartBarIcon className="h-16 w-16 text-blue-400 mx-auto mb-4" />
              <p className="text-white/70">{t('fisheries.chartPlaceholder')}</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
          <h3 className="text-lg font-semibold text-white mb-4">{t('fisheries.speciesDistribution')}</h3>
          <div className="h-64 flex items-center justify-center">
            <div className="text-center">
              <FishIcon className="h-16 w-16 text-green-400 mx-auto mb-4" />
              <p className="text-white/70">{t('fisheries.chartPlaceholder')}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
        <h3 className="text-lg font-semibold text-white mb-4">{t('fisheries.recentActivity')}</h3>
        <div className="space-y-4">
          {[
            { action: t('fisheries.newCatchRecorded'), location: 'Lake Tana', time: '2 hours ago', type: 'catch' },
            { action: t('fisheries.waterQualityTest'), location: 'Blue Nile', time: '4 hours ago', type: 'quality' },
            { action: t('fisheries.newFishermanRegistered'), location: 'Bahir Dar', time: '6 hours ago', type: 'registration' },
            { action: t('fisheries.harvestCompleted'), location: 'Lake Ziway', time: '1 day ago', type: 'harvest' }
          ].map((activity, index) => (
            <div key={index} className="flex items-center space-x-4 p-3 bg-white/5 rounded-lg">
              <div className={`w-2 h-2 rounded-full ${
                activity.type === 'catch' ? 'bg-blue-400' :
                activity.type === 'quality' ? 'bg-cyan-400' :
                activity.type === 'registration' ? 'bg-green-400' : 'bg-yellow-400'
              }`} />
              <div className="flex-1">
                <p className="text-white font-medium">{activity.action}</p>
                <p className="text-white/60 text-sm">{activity.location} • {activity.time}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderTabContent = () => {
    switch (activeTab) {
      case 'overview':
        return renderOverview();
      case 'fish-stocks':
        return (
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
            <h3 className="text-lg font-semibold text-white mb-4">{t('fisheries.fishStocks')}</h3>
            <p className="text-white/70">{t('fisheries.fishStocksContent')}</p>
          </div>
        );
      case 'water-quality':
        return (
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
            <h3 className="text-lg font-semibold text-white mb-4">{t('fisheries.waterQuality')}</h3>
            <p className="text-white/70">{t('fisheries.waterQualityContent')}</p>
          </div>
        );
      case 'harvesting':
        return (
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
            <h3 className="text-lg font-semibold text-white mb-4">{t('fisheries.harvesting')}</h3>
            <p className="text-white/70">{t('fisheries.harvestingContent')}</p>
          </div>
        );
      case 'locations':
        return (
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
            <h3 className="text-lg font-semibold text-white mb-4">{t('fisheries.locations')}</h3>
            <p className="text-white/70">{t('fisheries.locationsContent')}</p>
          </div>
        );
      case 'research':
        return (
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
            <h3 className="text-lg font-semibold text-white mb-4">{t('fisheries.research')}</h3>
            <p className="text-white/70">{t('fisheries.researchContent')}</p>
          </div>
        );
      case 'economics':
        return (
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
            <h3 className="text-lg font-semibold text-white mb-4">{t('fisheries.economics')}</h3>
            <p className="text-white/70">{t('fisheries.economicsContent')}</p>
          </div>
        );
      case 'fishermen':
        return (
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
            <h3 className="text-lg font-semibold text-white mb-4">{t('fisheries.fishermen')}</h3>
            <p className="text-white/70">{t('fisheries.fishermenContent')}</p>
          </div>
        );
      case 'distribution':
        return (
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
            <h3 className="text-lg font-semibold text-white mb-4">{t('fisheries.distribution')}</h3>
            <p className="text-white/70">{t('fisheries.distributionContent')}</p>
          </div>
        );
      case 'reports':
        return (
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
            <h3 className="text-lg font-semibold text-white mb-4">{t('fisheries.reports')}</h3>
            <p className="text-white/70">{t('fisheries.reportsContent')}</p>
          </div>
        );
      default:
        return renderOverview();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-cyan-800 to-teal-900">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center space-x-4 mb-4">
            <div className="p-3 bg-blue-500/20 rounded-xl">
              <FishIcon className="h-8 w-8 text-blue-400" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-white">{t('fisheries.title')}</h1>
              <p className="text-white/70">{t('fisheries.subtitle')}</p>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="mb-8">
          <div className="flex flex-wrap gap-2">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all duration-200 ${
                    activeTab === tab.id
                      ? 'bg-blue-500 text-white shadow-lg'
                      : 'bg-white/10 text-white/70 hover:bg-white/20 hover:text-white'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Content */}
        {renderTabContent()}
      </div>
    </div>
  );
};

export default FisheriesPage;
