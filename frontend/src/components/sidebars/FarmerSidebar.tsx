import React, { useState } from 'react';
import { useI18n } from '../../i18n/I18nContext';
import UnifiedSidebar from './UnifiedSidebar';

const FarmerSidebar: React.FC = () => {
  const { t } = useI18n();
  const [collapsed, setCollapsed] = useState(false);

  const navigationItems = [
    {
      name: t('sidebar.dashboard'),
      href: '/farmer/dashboard',
      icon: '🏠'
    },
    {
      name: 'My Farm',
      href: '/farmer/farm',
      icon: '🚜'
    },
    {
      name: 'Crop Management',
      href: '/farmer/crops',
      icon: '🌾',
      badge: 'Active',
      badgeColor: 'bg-green-100 text-green-800'
    },
    {
      name: 'Livestock',
      href: '/farmer/livestock',
      icon: '🐄'
    },
    {
      name: 'Products & Sales',
      href: '/farmer/products',
      icon: '📦'
    },
    {
      name: 'Tasks & Planning',
      href: '/farmer/tasks',
      icon: '📅',
      badge: '5',
      badgeColor: 'bg-red-100 text-red-800'
    },
    {
      name: 'Weather & Climate',
      href: '/farmer/weather',
      icon: '🌤️'
    },
    {
      name: 'Financial Management',
      href: '/farmer/finance',
      icon: '💰'
    },
    {
      name: 'Resources & Supplies',
      href: '/farmer/resources',
      icon: '🛠️'
    },
    {
      name: 'Learning & Support',
      href: '/farmer/learning',
      icon: '📚'
    }
  ];

  return (
    <UnifiedSidebar
      role="farmer"
      navigationItems={navigationItems}
      collapsed={collapsed}
      onToggle={() => setCollapsed(!collapsed)}
    />
  );
};

export default FarmerSidebar;