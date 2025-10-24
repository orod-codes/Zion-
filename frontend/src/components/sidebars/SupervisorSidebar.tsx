import React, { useState } from 'react';
import { useI18n } from '../../i18n/I18nContext';
import UnifiedSidebar from './UnifiedSidebar';

const SupervisorSidebar: React.FC = () => {
  const { t } = useI18n();
  const [collapsed, setCollapsed] = useState(false);

  const navigationItems = [
    {
      name: t('sidebar.dashboard'),
      href: '/supervisor/dashboard',
      icon: '🏠'
    },
    {
      name: 'Farm Management',
      href: '/supervisor/farms',
      icon: '🚜'
    },
    {
      name: 'Farmer Management',
      href: '/supervisor/farmers',
      icon: '👨‍🌾'
    },
    {
      name: 'Crop Management',
      href: '/supervisor/crops',
      icon: '🌾'
    },
    {
      name: 'Sectors',
      href: '/sectors',
      icon: '🏭'
    },
    {
      name: 'Reports',
      href: '/supervisor/reports',
      icon: '📊'
    },
    {
      name: 'Settings',
      href: '/supervisor/settings',
      icon: '⚙️'
    }
  ];

  return (
    <UnifiedSidebar
      role="supervisor"
      navigationItems={navigationItems}
      collapsed={collapsed}
      onToggle={() => setCollapsed(!collapsed)}
    />
  );
};

export default SupervisorSidebar;