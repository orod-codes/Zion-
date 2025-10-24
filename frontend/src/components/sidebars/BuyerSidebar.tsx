import React, { useState } from 'react';
import { useI18n } from '../../i18n/I18nContext';
import UnifiedSidebar from './UnifiedSidebar';

const BuyerSidebar: React.FC = () => {
  const { t } = useI18n();
  const [collapsed, setCollapsed] = useState(false);

  const navigationItems = [
    {
      name: t('sidebar.dashboard'),
      href: '/buyer/dashboard',
      icon: '🏠'
    },
    {
      name: 'Products',
      href: '/buyer/products',
      icon: '📦',
      badge: 'New',
      badgeColor: 'bg-green-100 text-green-800'
    },
    {
      name: 'Orders & Purchases',
      href: '/buyer/orders',
      icon: '🛒',
      badge: '3',
      badgeColor: 'bg-orange-100 text-orange-800'
    },
    {
      name: 'Shopping Cart',
      href: '/buyer/cart',
      icon: '🛍️'
    },
    {
      name: 'Wishlist',
      href: '/buyer/wishlist',
      icon: '❤️'
    },
    {
      name: 'Payments',
      href: '/buyer/payments',
      icon: '💳'
    },
    {
      name: 'Delivery',
      href: '/buyer/delivery',
      icon: '🚚'
    },
    {
      name: 'Reviews',
      href: '/buyer/reviews',
      icon: '⭐'
    },
    {
      name: 'Favorites',
      href: '/buyer/favorites',
      icon: '⭐'
    },
    {
      name: 'Marketplace',
      href: '/buyer/marketplace',
      icon: '🏪'
    },
    {
      name: 'Support',
      href: '/buyer/support',
      icon: '🆘'
    }
  ];

  return (
    <UnifiedSidebar
      role="buyer"
      navigationItems={navigationItems}
      collapsed={collapsed}
      onToggle={() => setCollapsed(!collapsed)}
    />
  );
};

export default BuyerSidebar;