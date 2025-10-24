import React, { useState } from 'react';
import { useI18n } from '../../i18n/I18nContext';
import { 
  PieChartIcon as ChartBarIcon, 
  BoltIcon as CogIcon, 
  BoltIcon as BeakerIcon, 
  BoxCubeIcon as MapIcon,
  DollarLineIcon as CurrencyDollarIcon,
  GroupIcon as UsersIcon,
  ArrowRightIcon as TruckIcon,
  DocsIcon as DocumentTextIcon,
  CheckCircleIcon as ShieldCheckIcon,
  BoxIcon as CubeIcon,
  TimeIcon as ClockIcon
} from '../../icons';

const AgroProcessingPage: React.FC = () => {
  const { t } = useI18n();
  const [activeTab, setActiveTab] = useState('overview');

  const tabs = [
    { id: 'overview', label: t('agroProcessing.overview'), icon: ChartBarIcon },
    { id: 'processing-units', label: t('agroProcessing.processingUnits'), icon: CogIcon },
    { id: 'quality-control', label: t('agroProcessing.qualityControl'), icon: ShieldCheckIcon },
    { id: 'production', label: t('agroProcessing.production'), icon: CubeIcon },
    { id: 'locations', label: t('agroProcessing.locations'), icon: MapIcon },
    { id: 'research', label: t('agroProcessing.research'), icon: BeakerIcon },
    { id: 'economics', label: t('agroProcessing.economics'), icon: CurrencyDollarIcon },
    { id: 'workers', label: t('agroProcessing.workers'), icon: UsersIcon },
    { id: 'distribution', label: t('agroProcessing.distribution'), icon: TruckIcon },
    { id: 'scheduling', label: t('agroProcessing.scheduling'), icon: ClockIcon },
    { id: 'reports', label: t('agroProcessing.reports'), icon: DocumentTextIcon }
  ];

  const renderOverview = () => (
    <div className="space-y-6">
      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-white/70">{t('agroProcessing.totalProduction')}</p>
              <p className="text-2xl font-bold text-white">3,247 kg</p>
              <p className="text-xs text-green-400">+18.2% from last month</p>
            </div>
            <CubeIcon className="h-8 w-8 text-orange-400" />
          </div>
        </div>
        
        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-white/70">{t('agroProcessing.activeWorkers')}</p>
              <p className="text-2xl font-bold text-white">124</p>
              <p className="text-xs text-green-400">+12 new this month</p>
            </div>
            <UsersIcon className="h-8 w-8 text-blue-400" />
          </div>
        </div>
        
        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-white/70">{t('agroProcessing.processingUnits')}</p>
              <p className="text-2xl font-bold text-white">18</p>
              <p className="text-xs text-blue-400">Active operations</p>
            </div>
            <CogIcon className="h-8 w-8 text-purple-400" />
          </div>
        </div>
        
        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-white/70">{t('agroProcessing.monthlyRevenue')}</p>
              <p className="text-2xl font-bold text-white">$24,680</p>
              <p className="text-xs text-green-400">+22.1% growth</p>
            </div>
            <CurrencyDollarIcon className="h-8 w-8 text-yellow-400" />
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
          <h3 className="text-lg font-semibold text-white mb-4">{t('agroProcessing.productionTrends')}</h3>
          <div className="h-64 flex items-center justify-center">
            <div className="text-center">
              <ChartBarIcon className="h-16 w-16 text-orange-400 mx-auto mb-4" />
              <p className="text-white/70">{t('agroProcessing.chartPlaceholder')}</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
          <h3 className="text-lg font-semibold text-white mb-4">{t('agroProcessing.productTypes')}</h3>
          <div className="h-64 flex items-center justify-center">
            <div className="text-center">
              <CubeIcon className="h-16 w-16 text-purple-400 mx-auto mb-4" />
              <p className="text-white/70">{t('agroProcessing.chartPlaceholder')}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
        <h3 className="text-lg font-semibold text-white mb-4">{t('agroProcessing.recentActivity')}</h3>
        <div className="space-y-4">
          {[
            { action: t('agroProcessing.newBatchProcessed'), location: 'Addis Ababa Plant', time: '30 minutes ago', type: 'processing' },
            { action: t('agroProcessing.qualityTestPassed'), location: 'Dire Dawa Facility', time: '2 hours ago', type: 'quality' },
            { action: t('agroProcessing.newWorkerTrained'), location: 'Bahir Dar Plant', time: '4 hours ago', type: 'training' },
            { action: t('agroProcessing.shipmentCompleted'), location: 'Hawassa Facility', time: '6 hours ago', type: 'shipment' }
          ].map((activity, index) => (
            <div key={index} className="flex items-center space-x-4 p-3 bg-white/5 rounded-lg">
              <div className={`w-2 h-2 rounded-full ${
                activity.type === 'processing' ? 'bg-orange-400' :
                activity.type === 'quality' ? 'bg-green-400' :
                activity.type === 'training' ? 'bg-blue-400' : 'bg-purple-400'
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
      case 'processing-units':
        return (
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
            <h3 className="text-lg font-semibold text-white mb-4">{t('agroProcessing.processingUnits')}</h3>
            <p className="text-white/70">{t('agroProcessing.processingUnitsContent')}</p>
          </div>
        );
      case 'quality-control':
        return (
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
            <h3 className="text-lg font-semibold text-white mb-4">{t('agroProcessing.qualityControl')}</h3>
            <p className="text-white/70">{t('agroProcessing.qualityControlContent')}</p>
          </div>
        );
      case 'production':
        return (
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
            <h3 className="text-lg font-semibold text-white mb-4">{t('agroProcessing.production')}</h3>
            <p className="text-white/70">{t('agroProcessing.productionContent')}</p>
          </div>
        );
      case 'locations':
        return (
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
            <h3 className="text-lg font-semibold text-white mb-4">{t('agroProcessing.locations')}</h3>
            <p className="text-white/70">{t('agroProcessing.locationsContent')}</p>
          </div>
        );
      case 'research':
        return (
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
            <h3 className="text-lg font-semibold text-white mb-4">{t('agroProcessing.research')}</h3>
            <p className="text-white/70">{t('agroProcessing.researchContent')}</p>
          </div>
        );
      case 'economics':
        return (
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
            <h3 className="text-lg font-semibold text-white mb-4">{t('agroProcessing.economics')}</h3>
            <p className="text-white/70">{t('agroProcessing.economicsContent')}</p>
          </div>
        );
      case 'workers':
        return (
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
            <h3 className="text-lg font-semibold text-white mb-4">{t('agroProcessing.workers')}</h3>
            <p className="text-white/70">{t('agroProcessing.workersContent')}</p>
          </div>
        );
      case 'distribution':
        return (
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
            <h3 className="text-lg font-semibold text-white mb-4">{t('agroProcessing.distribution')}</h3>
            <p className="text-white/70">{t('agroProcessing.distributionContent')}</p>
          </div>
        );
      case 'scheduling':
        return (
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
            <h3 className="text-lg font-semibold text-white mb-4">{t('agroProcessing.scheduling')}</h3>
            <p className="text-white/70">{t('agroProcessing.schedulingContent')}</p>
          </div>
        );
      case 'reports':
        return (
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
            <h3 className="text-lg font-semibold text-white mb-4">{t('agroProcessing.reports')}</h3>
            <p className="text-white/70">{t('agroProcessing.reportsContent')}</p>
          </div>
        );
      default:
        return renderOverview();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-900 via-amber-800 to-yellow-900">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center space-x-4 mb-4">
            <div className="p-3 bg-orange-500/20 rounded-xl">
              <CogIcon className="h-8 w-8 text-orange-400" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-white">{t('agroProcessing.title')}</h1>
              <p className="text-white/70">{t('agroProcessing.subtitle')}</p>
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
                      ? 'bg-orange-500 text-white shadow-lg'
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

export default AgroProcessingPage;
