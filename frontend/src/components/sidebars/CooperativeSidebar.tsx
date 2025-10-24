import React, { useState } from 'react';
import { useI18n } from '../../i18n/I18nContext';
import UnifiedSidebar from './UnifiedSidebar';

const CooperativeSidebar: React.FC = () => {
  const { t } = useI18n();
  const [collapsed, setCollapsed] = useState(false);

  const navigationItems = [
    {
      name: t('sidebar.dashboard'),
      href: '/cooperative/dashboard',
      icon: '🏠'
    },
    {
      name: t('sidebar.members'),
      href: '/cooperative/members',
      icon: '👥'
    },
    {
      name: t('sidebar.resourceSharing'),
      href: '/cooperative/resources',
      icon: '🤝'
    },
    {
      name: t('sidebar.collectiveHarvest'),
      href: '/cooperative/harvest',
      icon: '🌾'
    },
    {
      name: t('sidebar.sharedEquipment'),
      href: '/cooperative/equipment',
      icon: '🚜'
    },
    {
      name: t('sidebar.cooperativeMeetings'),
      href: '/cooperative/meetings',
      icon: '📅'
    },
    {
      name: t('sidebar.memberBenefits'),
      href: '/cooperative/benefits',
      icon: '🎯'
    },
    {
      name: t('sidebar.collectiveMarketing'),
      href: '/cooperative/marketing',
      icon: '📢'
    },
    {
      name: t('sidebar.financialManagement'),
      href: '/cooperative/finance',
      icon: '💰'
    },
    {
      name: t('sidebar.knowledgeSharing'),
      href: '/cooperative/knowledge',
      icon: '📚'
    },
    {
      name: t('sidebar.riskSharing'),
      href: '/cooperative/risk',
      icon: '🛡️'
    },
    {
      name: t('sidebar.cooperativeReports'),
      href: '/cooperative/reports',
      icon: '📊'
    }
  ];

  return (
    <UnifiedSidebar
      role="cooperative"
      navigationItems={navigationItems}
      collapsed={collapsed}
      onToggle={() => setCollapsed(!collapsed)}
    />
  );
};

export default CooperativeSidebar;
