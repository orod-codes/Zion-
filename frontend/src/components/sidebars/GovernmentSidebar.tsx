import React, { useState } from 'react';
import { useI18n } from '../../i18n/I18nContext';
import UnifiedSidebar from './UnifiedSidebar';

const GovernmentSidebar: React.FC = () => {
  const { t } = useI18n();
  const [collapsed, setCollapsed] = useState(false);

  const navigationItems = [
    {
      name: t('sidebar.dashboard'),
      href: '/government/dashboard',
      icon: '🏠'
    },
    {
      name: t('sidebar.policyManagement'),
      href: '/government/policies',
      icon: '📋'
    },
    {
      name: t('sidebar.projectOversight'),
      href: '/government/projects',
      icon: '🏗️'
    },
    {
      name: t('sidebar.farmerRegistration'),
      href: '/government/farmers',
      icon: '👨‍🌾'
    },
    {
      name: t('sidebar.subsidyManagement'),
      href: '/government/subsidies',
      icon: '💸'
    },
    {
      name: t('sidebar.complianceMonitoring'),
      href: '/government/compliance',
      icon: '🔍'
    },
    {
      name: t('sidebar.regionalManagement'),
      href: '/government/regions',
      icon: '🗺️'
    },
    {
      name: t('sidebar.fundingAllocation'),
      href: '/government/funding',
      icon: '💰'
    },
    {
      name: t('sidebar.environmentalMonitoring'),
      href: '/government/environment',
      icon: '🌱'
    },
    {
      name: t('sidebar.foodSecurity'),
      href: '/government/food-security',
      icon: '🌾'
    },
    {
      name: t('sidebar.ruralDevelopment'),
      href: '/government/rural-development',
      icon: '🏘️'
    },
    {
      name: t('sidebar.governmentReports'),
      href: '/government/reports',
      icon: '📊'
    }
  ];

  return (
    <UnifiedSidebar
      role="government"
      navigationItems={navigationItems}
      collapsed={collapsed}
      onToggle={() => setCollapsed(!collapsed)}
    />
  );
};

export default GovernmentSidebar;
