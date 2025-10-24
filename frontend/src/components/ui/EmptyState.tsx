import React from 'react';
import { useI18n } from '../../i18n/I18nContext';

interface EmptyStateProps {
  icon?: React.ReactNode;
  title?: string;
  description?: string;
  action?: React.ReactNode;
  className?: string;
  variant?: 'default' | 'search' | 'error' | 'loading';
}

const EmptyState: React.FC<EmptyStateProps> = ({
  icon,
  title,
  description,
  action,
  className = '',
  variant = 'default',
}) => {
  const { t } = useI18n();

  // Default icons for different variants
  const defaultIcons = {
    default: (
      <svg className="w-16 h-16 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
      </svg>
    ),
    search: (
      <svg className="w-16 h-16 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
      </svg>
    ),
    error: (
      <svg className="w-16 h-16 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
      </svg>
    ),
    loading: (
      <div className="w-16 h-16 border-4 border-brand-200 border-t-brand-500 rounded-full animate-spin"></div>
    ),
  };

  // Default titles and descriptions
  const defaultContent = {
    default: {
      title: t('common.noData'),
      description: t('common.noDataDescription'),
    },
    search: {
      title: t('common.noResults'),
      description: t('common.noResultsDescription'),
    },
    error: {
      title: t('common.error'),
      description: t('common.errorDescription'),
    },
    loading: {
      title: t('common.loading'),
      description: t('common.loadingDescription'),
    },
  };

  const displayIcon = icon || defaultIcons[variant];
  const displayTitle = title || defaultContent[variant].title;
  const displayDescription = description || defaultContent[variant].description;

  return (
    <div className={`flex flex-col items-center justify-center py-12 px-4 text-center ${className}`}>
      <div className="mb-4 fms-animate-fade-in">
        {displayIcon}
      </div>
      
      <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2 fms-animate-slide-up">
        {displayTitle}
      </h3>
      
      {displayDescription && (
        <p className="text-gray-500 dark:text-gray-400 mb-6 max-w-sm fms-animate-slide-up">
          {displayDescription}
        </p>
      )}
      
      {action && (
        <div className="fms-animate-grow">
          {action}
        </div>
      )}
    </div>
  );
};

export default EmptyState;
