import React, { useState } from 'react';
import { useI18n } from '../../i18n/I18nContext';
import UnifiedSidebar from './UnifiedSidebar';

const AdminSidebar: React.FC = () => {
  const { t } = useI18n();
  const [collapsed, setCollapsed] = useState(false);

  const navigationItems = [
    {
      name: t('sidebar.dashboard'),
      href: '/admin/dashboard',
      icon: '🏠'
    },
    {
      name: 'User Management',
      href: '/admin/users',
      icon: '👥',
      badge: '9',
      badgeColor: 'bg-red-100 text-red-800'
    },
    {
      name: 'System Administration',
      href: '/admin/system',
      icon: '⚙️',
      badge: 'Live',
      badgeColor: 'bg-green-100 text-green-800'
    },
    {
      name: 'Farm Management',
      href: '/admin/farms',
      icon: '🚜'
    },
    {
      name: 'Content Management',
      href: '/admin/products',
      icon: '📦'
    },
    {
      name: 'Land Management',
      href: '/admin/lands',
      icon: '🏞️'
    },
    {
      name: 'Financial Management',
      href: '/admin/finance',
      icon: '💰',
      badge: 'New',
      badgeColor: 'bg-blue-100 text-blue-800'
    },
    {
      name: 'Security & Compliance',
      href: '/admin/security',
      icon: '🔒'
    },
    {
      name: 'Analytics & Reports',
      href: '/admin/analytics',
      icon: '📊'
    },
    {
      name: 'Communication',
      href: '/admin/communication',
      icon: '📢'
    }
  ];

  return (
    <UnifiedSidebar
      role="admin"
      navigationItems={navigationItems}
      collapsed={collapsed}
      onToggle={() => setCollapsed(!collapsed)}
    />
  );
};


export default AdminSidebar;
