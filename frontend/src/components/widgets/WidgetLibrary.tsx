import React from 'react';
import { useI18n } from '../../i18n/I18nContext';

// Generic Metric Widget
interface MetricWidgetProps {
  title: string;
  value: string | number;
  change?: string;
  changeType?: 'positive' | 'negative' | 'neutral';
  icon?: string;
  description?: string;
  color?: 'blue' | 'green' | 'purple' | 'yellow' | 'red' | 'indigo';
}

export const MetricWidget: React.FC<MetricWidgetProps> = ({
  title,
  value,
  change,
  changeType = 'neutral',
  icon,
  description,
  color = 'blue'
}) => {
  const colorClasses = {
    blue: 'bg-blue-50 text-blue-600',
    green: 'bg-green-50 text-green-600',
    purple: 'bg-purple-50 text-purple-600',
    yellow: 'bg-yellow-50 text-yellow-600',
    red: 'bg-red-50 text-red-600',
    indigo: 'bg-indigo-50 text-indigo-600'
  };

  const changeClasses = {
    positive: 'text-green-600',
    negative: 'text-red-600',
    neutral: 'text-gray-600'
  };

  return (
    <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/20 hover:shadow-xl transition-shadow">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-600">{title}</p>
          <p className="text-3xl font-bold text-gray-900">{value}</p>
          {change && (
            <p className={`text-sm ${changeClasses[changeType]}`}>
              {changeType === 'positive' && '↗️ '}
              {changeType === 'negative' && '↘️ '}
              {change}
            </p>
          )}
          {description && (
            <p className="text-xs text-gray-500 mt-1">{description}</p>
          )}
        </div>
        {icon && (
          <div className={`w-12 h-12 rounded-full ${colorClasses[color]} flex items-center justify-center`}>
            <span className="text-2xl">{icon}</span>
          </div>
        )}
      </div>
    </div>
  );
};

// Progress Bar Widget
interface ProgressWidgetProps {
  title: string;
  value: number;
  max?: number;
  color?: 'blue' | 'green' | 'purple' | 'yellow' | 'red';
  showPercentage?: boolean;
  description?: string;
}

export const ProgressWidget: React.FC<ProgressWidgetProps> = ({
  title,
  value,
  max = 100,
  color = 'blue',
  showPercentage = true,
  description
}) => {
  const percentage = Math.min((value / max) * 100, 100);
  
  const colorClasses = {
    blue: 'bg-blue-500',
    green: 'bg-green-500',
    purple: 'bg-purple-500',
    yellow: 'bg-yellow-500',
    red: 'bg-red-500'
  };

  return (
    <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/20">
      <div className="flex justify-between items-center mb-2">
        <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
        {showPercentage && (
          <span className="text-sm font-medium text-gray-600">{Math.round(percentage)}%</span>
        )}
      </div>
      <div className="w-full bg-gray-200 rounded-full h-3 mb-2">
        <div 
          className={`h-3 rounded-full transition-all duration-500 ${colorClasses[color]}`}
          style={{ width: `${percentage}%` }}
        ></div>
      </div>
      {description && (
        <p className="text-sm text-gray-600">{description}</p>
      )}
    </div>
  );
};

// Activity Feed Widget
interface ActivityItem {
  id: string;
  title: string;
  description: string;
  timestamp: string;
  icon: string;
  type?: 'success' | 'warning' | 'info' | 'error';
}

interface ActivityFeedWidgetProps {
  title: string;
  activities: ActivityItem[];
  maxItems?: number;
}

export const ActivityFeedWidget: React.FC<ActivityFeedWidgetProps> = ({
  title,
  activities,
  maxItems = 5
}) => {
  const typeClasses = {
    success: 'bg-green-50 border-green-200',
    warning: 'bg-yellow-50 border-yellow-200',
    info: 'bg-blue-50 border-blue-200',
    error: 'bg-red-50 border-red-200'
  };

  return (
    <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/20">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">{title}</h3>
      <div className="space-y-3">
        {activities.slice(0, maxItems).map((activity) => (
          <div 
            key={activity.id} 
            className={`p-3 rounded-lg border ${typeClasses[activity.type || 'info']}`}
          >
            <div className="flex items-start space-x-3">
              <span className="text-lg">{activity.icon}</span>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900">{activity.title}</p>
                <p className="text-sm text-gray-600">{activity.description}</p>
                <p className="text-xs text-gray-500 mt-1">{activity.timestamp}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// Quick Actions Widget
interface QuickAction {
  id: string;
  title: string;
  description: string;
  icon: string;
  color: 'blue' | 'green' | 'purple' | 'yellow' | 'red';
  onClick: () => void;
}

interface QuickActionsWidgetProps {
  title: string;
  actions: QuickAction[];
  columns?: 2 | 3 | 4;
}

export const QuickActionsWidget: React.FC<QuickActionsWidgetProps> = ({
  title,
  actions,
  columns = 2
}) => {
  const gridClasses = {
    2: 'grid-cols-2',
    3: 'grid-cols-3',
    4: 'grid-cols-4'
  };

  const colorClasses = {
    blue: 'bg-blue-500 hover:bg-blue-600',
    green: 'bg-green-500 hover:bg-green-600',
    purple: 'bg-purple-500 hover:bg-purple-600',
    yellow: 'bg-yellow-500 hover:bg-yellow-600',
    red: 'bg-red-500 hover:bg-red-600'
  };

  return (
    <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/20">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">{title}</h3>
      <div className={`grid ${gridClasses[columns]} gap-4`}>
        {actions.map((action) => (
          <button
            key={action.id}
            onClick={action.onClick}
            className={`p-4 rounded-lg text-white transition-colors ${colorClasses[action.color]}`}
          >
            <div className="text-center">
              <span className="text-2xl mb-2 block">{action.icon}</span>
              <p className="text-sm font-medium">{action.title}</p>
              <p className="text-xs opacity-90 mt-1">{action.description}</p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

// Status Card Widget
interface StatusCardProps {
  title: string;
  status: 'active' | 'inactive' | 'pending' | 'completed' | 'error';
  count: number;
  description?: string;
  icon?: string;
}

export const StatusCard: React.FC<StatusCardProps> = ({
  title,
  status,
  count,
  description,
  icon
}) => {
  const statusClasses = {
    active: 'bg-green-100 text-green-800 border-green-200',
    inactive: 'bg-gray-100 text-gray-800 border-gray-200',
    pending: 'bg-yellow-100 text-yellow-800 border-yellow-200',
    completed: 'bg-blue-100 text-blue-800 border-blue-200',
    error: 'bg-red-100 text-red-800 border-red-200'
  };

  return (
    <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/20">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
        {icon && <span className="text-2xl">{icon}</span>}
      </div>
      <div className="text-3xl font-bold text-gray-900 mb-2">{count}</div>
      <div className={`inline-flex px-2 py-1 rounded-full text-xs font-medium border ${statusClasses[status]}`}>
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </div>
      {description && (
        <p className="text-sm text-gray-600 mt-2">{description}</p>
      )}
    </div>
  );
};

// Chart Container Widget
interface ChartContainerProps {
  title: string;
  children: React.ReactNode;
  height?: number;
  actions?: React.ReactNode;
}

export const ChartContainer: React.FC<ChartContainerProps> = ({
  title,
  children,
  height = 300,
  actions
}) => {
  return (
    <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/20">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
        {actions && <div>{actions}</div>}
      </div>
      <div style={{ height: `${height}px` }}>
        {children}
      </div>
    </div>
  );
};

// Data Table Widget
interface TableColumn {
  key: string;
  title: string;
  render?: (value: any, row: any) => React.ReactNode;
}

interface DataTableWidgetProps {
  title: string;
  columns: TableColumn[];
  data: any[];
  maxRows?: number;
  actions?: React.ReactNode;
}

export const DataTableWidget: React.FC<DataTableWidgetProps> = ({
  title,
  columns,
  data,
  maxRows = 10,
  actions
}) => {
  return (
    <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/20">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
        {actions && <div>{actions}</div>}
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-200">
              {columns.map((column) => (
                <th key={column.key} className="text-left py-3 px-4 font-medium text-gray-700">
                  {column.title}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.slice(0, maxRows).map((row, index) => (
              <tr key={index} className="border-b border-gray-100 hover:bg-gray-50">
                {columns.map((column) => (
                  <td key={column.key} className="py-3 px-4 text-sm text-gray-900">
                    {column.render ? column.render(row[column.key], row) : row[column.key]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {data.length > maxRows && (
        <div className="mt-4 text-center">
          <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
            View All ({data.length} items)
          </button>
        </div>
      )}
    </div>
  );
};
