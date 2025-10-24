import React, { useState } from 'react';
import { useI18n } from '../../i18n/I18nContext';
import UnifiedSidebar from './UnifiedSidebar';

const InvestorSidebar: React.FC = () => {
  const { t } = useI18n();
  const [collapsed, setCollapsed] = useState(false);

  const navigationItems = [
    {
      name: t('sidebar.dashboard'),
      href: '/investor/dashboard',
      icon: '🏠'
    },
    {
      name: 'Investment Portfolio',
      href: '/investor/portfolio',
      icon: '📊',
      badge: 'Active',
      badgeColor: 'bg-green-100 text-green-800'
    },
    {
      name: 'Farm Investments',
      href: '/investor/farms',
      icon: '🚜'
    },
    {
      name: 'Land Opportunities',
      href: '/investor/lands',
      icon: '🏞️'
    },
    {
      name: 'Product Investments',
      href: '/investor/products',
      icon: '📦'
    },
    {
      name: 'Financial Management',
      href: '/investor/finance',
      icon: '💰'
    },
    {
      name: 'Market Analysis',
      href: '/investor/market',
      icon: '📈'
    },
    {
      name: 'Due Diligence',
      href: '/investor/due-diligence',
      icon: '🔍'
    },
    {
      name: 'Investment Tools',
      href: '/investor/tools',
      icon: '🛠️'
    },
    {
      name: 'Support & Resources',
      href: '/investor/support',
      icon: '🆘'
    }
  ];

  return (
    <UnifiedSidebar
      role="investor"
      navigationItems={navigationItems}
      collapsed={collapsed}
      onToggle={() => setCollapsed(!collapsed)}
    />
  );
};

export default InvestorSidebar;