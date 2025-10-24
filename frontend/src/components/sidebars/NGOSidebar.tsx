import React, { useState } from 'react';
import { useI18n } from '../../i18n/I18nContext';
import UnifiedSidebar from './UnifiedSidebar';

const NGOSidebar: React.FC = () => {
  const { t } = useI18n();
  const [collapsed, setCollapsed] = useState(false);

  const navigationItems = [
    {
      name: t('sidebar.dashboard'),
      href: '/ngo/dashboard',
      icon: '🏠'
    },
    {
      name: t('sidebar.programManagement'),
      href: '/ngo/programs',
      icon: '🎯'
    },
    {
      name: t('sidebar.communityOutreach'),
      href: '/ngo/communities',
      icon: '🏘️'
    },
    {
      name: t('sidebar.trainingPrograms'),
      href: '/ngo/training',
      icon: '📚'
    },
    {
      name: t('sidebar.projectManagement'),
      href: '/ngo/projects',
      icon: '🚀'
    },
    {
      name: t('sidebar.farmerSupport'),
      href: '/ngo/farmers',
      icon: '👨‍🌾'
    },
    {
      name: t('sidebar.sustainableAgriculture'),
      href: '/ngo/sustainable-agriculture',
      icon: '🌱'
    },
    {
      name: t('sidebar.climateAdaptation'),
      href: '/ngo/climate-adaptation',
      icon: '🌍'
    },
    {
      name: t('sidebar.womenEmpowerment'),
      href: '/ngo/women-empowerment',
      icon: '👩'
    },
    {
      name: t('sidebar.resourceManagement'),
      href: '/ngo/resources',
      icon: '💧'
    },
    {
      name: t('sidebar.fundingManagement'),
      href: '/ngo/funding',
      icon: '💰'
    },
    {
      name: t('sidebar.impactAssessment'),
      href: '/ngo/impact',
      icon: '📊'
    }
  ];

  return (
    <UnifiedSidebar
      role="ngo"
      navigationItems={navigationItems}
      collapsed={collapsed}
      onToggle={() => setCollapsed(!collapsed)}
    />
  );
};

export default NGOSidebar;
