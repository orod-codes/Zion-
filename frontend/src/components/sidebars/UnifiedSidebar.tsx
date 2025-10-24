import React, { useState } from 'react';
import { Link, useLocation } from 'react-router';
import { useI18n } from '../../i18n/I18nContext';
import { designSystem, roleColors } from '../../config/designSystem';

interface NavItem {
  name: string;
  href: string;
  icon: string;
  current?: boolean;
  badge?: string;
  badgeColor?: string;
  subItems?: NavItem[];
}

interface UnifiedSidebarProps {
  role: string;
  navigationItems: NavItem[];
  collapsed?: boolean;
  onToggle?: () => void;
}

const UnifiedSidebar: React.FC<UnifiedSidebarProps> = ({ 
  role, 
  navigationItems, 
  collapsed = false,
  onToggle 
}) => {
  const { t } = useI18n();
  const location = useLocation();
  const [expandedItems, setExpandedItems] = useState<string[]>([]);

  const roleColor = roleColors[role as keyof typeof roleColors] || roleColors.cooperative;

  const toggleExpanded = (itemName: string) => {
    setExpandedItems(prev => 
      prev.includes(itemName) 
        ? prev.filter(name => name !== itemName)
        : [...prev, itemName]
    );
  };

  const isActive = (href: string) => {
    if (href === `/${role}/dashboard`) {
      return location.pathname === href;
    }
    return location.pathname.startsWith(href);
  };

  const renderNavItem = (item: NavItem, level: number = 0) => {
    const isExpanded = expandedItems.includes(item.name);
    const hasSubItems = item.subItems && item.subItems.length > 0;
    const isItemActive = isActive(item.href);

    return (
      <div key={item.name}>
        <div
          className={`group flex items-center justify-between px-3 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${
            isItemActive
              ? 'bg-gradient-to-r from-green-500 to-green-600 text-white shadow-lg'
              : 'text-gray-700 hover:bg-white/70 hover:text-gray-900'
          } ${level > 0 ? 'ml-4' : ''}`}
        >
          <Link
            to={item.href}
            className="flex items-center flex-1"
            onClick={hasSubItems ? (e) => {
              e.preventDefault();
              toggleExpanded(item.name);
            } : undefined}
          >
            <span className="text-lg mr-3 group-hover:scale-110 transition-transform duration-200">
              {item.icon}
            </span>
            {!collapsed && (
              <>
                <span className="flex-1">{item.name}</span>
                {item.badge && (
                  <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                    item.badgeColor || 'bg-green-100 text-green-800'
                  }`}>
                    {item.badge}
                  </span>
                )}
              </>
            )}
          </Link>
          {hasSubItems && !collapsed && (
            <button
              onClick={() => toggleExpanded(item.name)}
              className="ml-2 p-1 rounded hover:bg-white/50 transition-colors"
            >
              <svg
                className={`w-4 h-4 transition-transform duration-200 ${
                  isExpanded ? 'rotate-180' : ''
                }`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
          )}
        </div>
        
        {hasSubItems && isExpanded && !collapsed && (
          <div className="mt-1 space-y-1">
            {item.subItems?.map((subItem) => renderNavItem(subItem, level + 1))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className={`flex flex-col h-full bg-white/90 backdrop-blur-sm border-r border-gray-200/50 transition-all duration-300 ${
      collapsed ? 'w-20' : 'w-72'
    }`}>
      {/* Logo */}
      <div className="flex items-center justify-center h-16 px-4 border-b border-gray-200/50">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center shadow-lg">
            <span className="text-white font-bold text-lg">🌱</span>
          </div>
          {!collapsed && (
            <div>
              <h1 className="text-xl font-bold text-gray-900 capitalize">{role}</h1>
              <p className="text-xs text-gray-600">FMS Platform</p>
            </div>
          )}
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
        {navigationItems.map((item) => renderNavItem(item))}
      </nav>

      {/* Role Info */}
      {!collapsed && (
        <div className="p-4 border-t border-gray-200/50">
          <div className="bg-gradient-to-r from-green-50 to-green-100 rounded-xl p-4">
            <div className="flex items-center space-x-3 mb-3">
              <div className="w-8 h-8 bg-gradient-to-br from-green-500 to-green-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">🌱</span>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-gray-900 capitalize">{role} Portal</h3>
                <p className="text-xs text-gray-600">FMS Platform</p>
              </div>
            </div>
            <div className="space-y-2 text-xs text-gray-600">
              <div className="flex justify-between">
                <span>Status:</span>
                <span className="font-medium text-green-600">Active</span>
              </div>
              <div className="flex justify-between">
                <span>Last Login:</span>
                <span className="font-medium">Today</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Toggle Button */}
      <div className="p-4 border-t border-gray-200/50">
        <button
          onClick={onToggle}
          className="w-full flex items-center justify-center p-2 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-lg hover:from-green-600 hover:to-green-700 transition-all duration-200 transform hover:scale-105"
        >
          <svg
            className={`w-5 h-5 transition-transform duration-200 ${
              collapsed ? 'rotate-180' : ''
            }`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 19l-7-7 7-7m8 14l-7-7 7-7" />
          </svg>
          {!collapsed && <span className="ml-2 text-sm font-medium">Collapse</span>}
        </button>
      </div>
    </div>
  );
};

export default UnifiedSidebar;
