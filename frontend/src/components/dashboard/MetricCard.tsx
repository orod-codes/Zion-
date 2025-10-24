import React from 'react';
import { useI18n } from '../../i18n/I18nContext';

interface MetricCardProps {
  title: string;
  value: string | number;
  change?: {
    value: number;
    type: 'increase' | 'decrease' | 'neutral';
    period?: string;
  };
  icon?: React.ReactNode;
  color?: 'green' | 'blue' | 'orange' | 'red' | 'purple';
  loading?: boolean;
  className?: string;
  onClick?: () => void;
}

const MetricCard: React.FC<MetricCardProps> = ({
  title,
  value,
  change,
  icon,
  color = 'green',
  loading = false,
  className = '',
  onClick,
}) => {
  const { t } = useI18n();

  const getColorClasses = () => {
    switch (color) {
      case 'green':
        return {
          bg: 'bg-success-50 dark:bg-success-900/20',
          icon: 'text-success-500',
          change: 'text-success-600 dark:text-success-400',
        };
      case 'blue':
        return {
          bg: 'bg-brand-50 dark:bg-brand-900/20',
          icon: 'text-brand-500',
          change: 'text-brand-600 dark:text-brand-400',
        };
      case 'orange':
        return {
          bg: 'bg-warning-50 dark:bg-warning-900/20',
          icon: 'text-warning-500',
          change: 'text-warning-600 dark:text-warning-400',
        };
      case 'red':
        return {
          bg: 'bg-error-50 dark:bg-error-900/20',
          icon: 'text-error-500',
          change: 'text-error-600 dark:text-error-400',
        };
      case 'purple':
        return {
          bg: 'bg-purple-50 dark:bg-purple-900/20',
          icon: 'text-purple-500',
          change: 'text-purple-600 dark:text-purple-400',
        };
      default:
        return {
          bg: 'bg-gray-50 dark:bg-gray-900/20',
          icon: 'text-gray-500',
          change: 'text-gray-600 dark:text-gray-400',
        };
    }
  };

  const getChangeIcon = () => {
    if (!change) return null;
    
    switch (change.type) {
      case 'increase':
        return (
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M3.293 9.707a1 1 0 010-1.414l6-6a1 1 0 011.414 0l6 6a1 1 0 01-1.414 1.414L11 5.414V17a1 1 0 11-2 0V5.414L4.707 9.707a1 1 0 01-1.414 0z" clipRule="evenodd" />
          </svg>
        );
      case 'decrease':
        return (
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M16.707 10.293a1 1 0 010 1.414l-6 6a1 1 0 01-1.414 0l-6-6a1 1 0 111.414-1.414L9 14.586V3a1 1 0 012 0v11.586l4.293-4.293a1 1 0 011.414 0z" clipRule="evenodd" />
          </svg>
        );
      default:
        return (
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M3 10a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
          </svg>
        );
    }
  };

  const colorClasses = getColorClasses();

  if (loading) {
    return (
      <div className={`relative bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border border-white/20 ${className}`}>
        <div className="animate-pulse">
          <div className="flex items-center justify-between mb-6">
            <div className="h-4 bg-gradient-to-r from-gray-200 to-gray-300 dark:from-gray-700 dark:to-gray-600 rounded-full w-24"></div>
            <div className="h-12 w-12 bg-gradient-to-r from-gray-200 to-gray-300 dark:from-gray-700 dark:to-gray-600 rounded-2xl"></div>
          </div>
          <div className="h-10 bg-gradient-to-r from-gray-200 to-gray-300 dark:from-gray-700 dark:to-gray-600 rounded-full w-20 mb-3"></div>
          <div className="h-4 bg-gradient-to-r from-gray-200 to-gray-300 dark:from-gray-700 dark:to-gray-600 rounded-full w-24"></div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`group relative bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border border-white/20 transition-all duration-300 transform hover:scale-105 hover:-translate-y-2 hover:shadow-3xl ${
        onClick ? 'cursor-pointer' : ''
      } ${className}`}
      onClick={onClick}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-green-500/5 to-emerald-500/5 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      <div className="relative z-10">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-sm font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wide">
            {title}
          </h3>
          {icon && (
            <div className={`p-3 rounded-2xl ${colorClasses.bg} group-hover:scale-110 transition-transform duration-300`}>
              <div className={`w-6 h-6 ${colorClasses.icon}`}>
                {icon}
              </div>
            </div>
          )}
        </div>

        <div className="mb-4">
          <p className="text-3xl font-bold text-gray-900 dark:text-gray-100 group-hover:text-green-600 dark:group-hover:text-green-400 transition-colors duration-300">
            {typeof value === 'number' ? value.toLocaleString() : value}
          </p>
        </div>

        {change && (
          <div className="flex items-center gap-2">
            <div className={`flex items-center gap-1 px-3 py-1 rounded-full ${colorClasses.bg} ${colorClasses.change}`}>
              {getChangeIcon()}
              <span className="text-sm font-semibold">
                {Math.abs(change.value)}%
              </span>
            </div>
            {change.period && (
              <span className="text-sm text-gray-500 dark:text-gray-400">
                {change.period}
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default MetricCard;
