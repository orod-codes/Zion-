import React, { useState } from 'react';
import { useI18n } from '../../i18n/I18nContext';
import { 
  PieChartIcon as ChartBarIcon, 
  BoxIcon as TreeIcon, 
  AlertIcon as FireIcon, 
  CalenderIcon as CalendarIcon,
  BoxCubeIcon as MapIcon,
  BoltIcon as BeakerIcon,
  DollarLineIcon as CurrencyDollarIcon,
  GroupIcon as UsersIcon,
  ArrowRightIcon as TruckIcon,
  DocsIcon as DocumentTextIcon,
  CheckCircleIcon as ShieldCheckIcon,
  BoxIcon as GlobeAltIcon
} from '../../icons';

const ForestryPage: React.FC = () => {
  const { t } = useI18n();
  const [activeTab, setActiveTab] = useState('overview');

  const tabs = [
    { id: 'overview', label: t('forestry.overview'), icon: ChartBarIcon },
    { id: 'forest-inventory', label: t('forestry.forestInventory'), icon: TreeIcon },
    { id: 'fire-monitoring', label: t('forestry.fireMonitoring'), icon: FireIcon },
    { id: 'conservation', label: t('forestry.conservation'), icon: ShieldCheckIcon },
    { id: 'locations', label: t('forestry.locations'), icon: MapIcon },
    { id: 'research', label: t('forestry.research'), icon: BeakerIcon },
    { id: 'economics', label: t('forestry.economics'), icon: CurrencyDollarIcon },
    { id: 'forest-workers', label: t('forestry.forestWorkers'), icon: UsersIcon },
    { id: 'distribution', label: t('forestry.distribution'), icon: TruckIcon },
    { id: 'climate', label: t('forestry.climate'), icon: GlobeAltIcon },
    { id: 'reports', label: t('forestry.reports'), icon: DocumentTextIcon }
  ];

  const renderOverview = () => (
    <div className="space-y-6">
      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-white/70">{t('forestry.totalForestArea')}</p>
              <p className="text-2xl font-bold text-white">15,247 ha</p>
              <p className="text-xs text-green-400">+2.3% growth</p>
            </div>
            <TreeIcon className="h-8 w-8 text-green-400" />
          </div>
        </div>
        
        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-white/70">{t('forestry.activeWorkers')}</p>
              <p className="text-2xl font-bold text-white">89</p>
              <p className="text-xs text-green-400">+5 new this month</p>
            </div>
            <UsersIcon className="h-8 w-8 text-blue-400" />
          </div>
        </div>
        
        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-white/70">{t('forestry.fireAlerts')}</p>
              <p className="text-2xl font-bold text-white">3</p>
              <p className="text-xs text-red-400">Active monitoring</p>
            </div>
            <FireIcon className="h-8 w-8 text-red-400" />
          </div>
        </div>
        
        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-white/70">{t('forestry.monthlyRevenue')}</p>
              <p className="text-2xl font-bold text-white">$8,920</p>
              <p className="text-xs text-green-400">+8.7% growth</p>
            </div>
            <CurrencyDollarIcon className="h-8 w-8 text-yellow-400" />
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
          <h3 className="text-lg font-semibold text-white mb-4">{t('forestry.forestGrowth')}</h3>
          <div className="h-64 flex items-center justify-center">
            <div className="text-center">
              <TreeIcon className="h-16 w-16 text-green-400 mx-auto mb-4" />
              <p className="text-white/70">{t('forestry.chartPlaceholder')}</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
          <h3 className="text-lg font-semibold text-white mb-4">{t('forestry.speciesDistribution')}</h3>
          <div className="h-64 flex items-center justify-center">
            <div className="text-center">
              <ChartBarIcon className="h-16 w-16 text-blue-400 mx-auto mb-4" />
              <p className="text-white/70">{t('forestry.chartPlaceholder')}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
        <h3 className="text-lg font-semibold text-white mb-4">{t('forestry.recentActivity')}</h3>
        <div className="space-y-4">
          {[
            { action: t('forestry.newTreePlanting'), location: 'Bale Mountains', time: '1 hour ago', type: 'planting' },
            { action: t('forestry.fireAlert'), location: 'Simien Mountains', time: '3 hours ago', type: 'fire' },
            { action: t('forestry.conservationWork'), location: 'Awash National Park', time: '5 hours ago', type: 'conservation' },
            { action: t('forestry.harvestCompleted'), location: 'Wondo Genet', time: '1 day ago', type: 'harvest' }
          ].map((activity, index) => (
            <div key={index} className="flex items-center space-x-4 p-3 bg-white/5 rounded-lg">
              <div className={`w-2 h-2 rounded-full ${
                activity.type === 'planting' ? 'bg-green-400' :
                activity.type === 'fire' ? 'bg-red-400' :
                activity.type === 'conservation' ? 'bg-blue-400' : 'bg-yellow-400'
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
      case 'forest-inventory':
        return (
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
            <h3 className="text-lg font-semibold text-white mb-4">{t('forestry.forestInventory')}</h3>
            <p className="text-white/70">{t('forestry.forestInventoryContent')}</p>
          </div>
        );
      case 'fire-monitoring':
        return (
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
            <h3 className="text-lg font-semibold text-white mb-4">{t('forestry.fireMonitoring')}</h3>
            <p className="text-white/70">{t('forestry.fireMonitoringContent')}</p>
          </div>
        );
      case 'conservation':
        return (
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
            <h3 className="text-lg font-semibold text-white mb-4">{t('forestry.conservation')}</h3>
            <p className="text-white/70">{t('forestry.conservationContent')}</p>
          </div>
        );
      case 'locations':
        return (
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
            <h3 className="text-lg font-semibold text-white mb-4">{t('forestry.locations')}</h3>
            <p className="text-white/70">{t('forestry.locationsContent')}</p>
          </div>
        );
      case 'research':
        return (
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
            <h3 className="text-lg font-semibold text-white mb-4">{t('forestry.research')}</h3>
            <p className="text-white/70">{t('forestry.researchContent')}</p>
          </div>
        );
      case 'economics':
        return (
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
            <h3 className="text-lg font-semibold text-white mb-4">{t('forestry.economics')}</h3>
            <p className="text-white/70">{t('forestry.economicsContent')}</p>
          </div>
        );
      case 'forest-workers':
        return (
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
            <h3 className="text-lg font-semibold text-white mb-4">{t('forestry.forestWorkers')}</h3>
            <p className="text-white/70">{t('forestry.forestWorkersContent')}</p>
          </div>
        );
      case 'distribution':
        return (
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
            <h3 className="text-lg font-semibold text-white mb-4">{t('forestry.distribution')}</h3>
            <p className="text-white/70">{t('forestry.distributionContent')}</p>
          </div>
        );
      case 'climate':
        return (
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
            <h3 className="text-lg font-semibold text-white mb-4">{t('forestry.climate')}</h3>
            <p className="text-white/70">{t('forestry.climateContent')}</p>
          </div>
        );
      case 'reports':
        return (
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
            <h3 className="text-lg font-semibold text-white mb-4">{t('forestry.reports')}</h3>
            <p className="text-white/70">{t('forestry.reportsContent')}</p>
          </div>
        );
      default:
        return renderOverview();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-900 via-emerald-800 to-teal-900">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center space-x-4 mb-4">
            <div className="p-3 bg-green-500/20 rounded-xl">
              <TreeIcon className="h-8 w-8 text-green-400" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-white">{t('forestry.title')}</h1>
              <p className="text-white/70">{t('forestry.subtitle')}</p>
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
                      ? 'bg-green-500 text-white shadow-lg'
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

export default ForestryPage;
