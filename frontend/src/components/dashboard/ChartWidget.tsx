import React from 'react';
import { useI18n } from '../../i18n/I18nContext';

interface ChartWidgetProps {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  loading?: boolean;
  className?: string;
  actions?: React.ReactNode;
  height?: string;
}

const ChartWidget: React.FC<ChartWidgetProps> = ({
  title,
  subtitle,
  children,
  loading = false,
  className = '',
  actions,
  height = '300px',
}) => {
  const { t } = useI18n();

  if (loading) {
    return (
      <div className={`fms-card p-6 ${className}`}>
        <div className="animate-pulse">
          <div className="flex items-center justify-between mb-4">
            <div>
              <div className="h-5 bg-gray-200 dark:bg-gray-700 rounded w-32 mb-2"></div>
              {subtitle && (
                <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-24"></div>
              )}
            </div>
            <div className="h-8 w-20 bg-gray-200 dark:bg-gray-700 rounded"></div>
          </div>
          <div 
            className="bg-gray-200 dark:bg-gray-700 rounded"
            style={{ height }}
          ></div>
        </div>
      </div>
    );
  }

  return (
    <div className={`fms-card p-6 ${className}`}>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
            {title}
          </h3>
          {subtitle && (
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
              {subtitle}
            </p>
          )}
        </div>
        {actions && (
          <div className="flex items-center gap-2">
            {actions}
          </div>
        )}
      </div>

      <div 
        className="fms-animate-fade-in"
        style={{ height }}
      >
        {children}
      </div>
    </div>
  );
};

export default ChartWidget;
