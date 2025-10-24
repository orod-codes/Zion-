import React, { useState } from 'react';
import { useI18n } from '../../i18n/I18nContext';
import UnifiedSidebar from './UnifiedSidebar';

const ResearcherSidebar: React.FC = () => {
  const { t } = useI18n();
  const [collapsed, setCollapsed] = useState(false);

  const navigationItems = [
    {
      name: t('sidebar.dashboard'),
      href: '/researcher/dashboard',
      icon: '🏠'
    },
    {
      name: t('sidebar.researchStudies'),
      href: '/researcher/studies',
      icon: '🔬'
    },
    {
      name: t('sidebar.dataCollection'),
      href: '/researcher/data',
      icon: '📊'
    },
    {
      name: t('sidebar.fieldTrials'),
      href: '/researcher/trials',
      icon: '🌾'
    },
    {
      name: t('sidebar.laboratoryAnalysis'),
      href: '/researcher/lab',
      icon: '🧪'
    },
    {
      name: t('sidebar.publications'),
      href: '/researcher/publications',
      icon: '📄'
    },
    {
      name: t('sidebar.collaborations'),
      href: '/researcher/collaborations',
      icon: '🤝'
    },
    {
      name: t('sidebar.researchTools'),
      href: '/researcher/tools',
      icon: '🛠️'
    },
    {
      name: t('sidebar.cropResearch'),
      href: '/researcher/crops',
      icon: '🌱'
    },
    {
      name: t('sidebar.soilAnalysis'),
      href: '/researcher/soil',
      icon: '🌍'
    },
    {
      name: t('sidebar.climateResearch'),
      href: '/researcher/climate',
      icon: '🌤️'
    },
    {
      name: t('sidebar.researchReports'),
      href: '/researcher/reports',
      icon: '📈'
    }
  ];

  return (
    <UnifiedSidebar
      role="researcher"
      navigationItems={navigationItems}
      collapsed={collapsed}
      onToggle={() => setCollapsed(!collapsed)}
    />
  );
};

export default ResearcherSidebar;
