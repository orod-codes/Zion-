import React from 'react';

interface SkeletonLoaderProps {
  className?: string;
  variant?: 'text' | 'rectangular' | 'circular' | 'card' | 'table' | 'list';
  width?: string | number;
  height?: string | number;
  lines?: number;
  animated?: boolean;
}

const SkeletonLoader: React.FC<SkeletonLoaderProps> = ({
  className = '',
  variant = 'text',
  width,
  height,
  lines = 1,
  animated = true,
}) => {
  const baseClasses = `bg-gray-200 dark:bg-gray-700 ${
    animated ? 'animate-pulse' : ''
  }`;

  const getVariantClasses = () => {
    switch (variant) {
      case 'circular':
        return 'rounded-full';
      case 'rectangular':
        return 'rounded-lg';
      case 'card':
        return 'rounded-xl';
      case 'table':
        return 'rounded';
      case 'list':
        return 'rounded-lg';
      default:
        return 'rounded';
    }
  };

  const getDimensions = () => {
    if (width || height) {
      return {
        width: width || '100%',
        height: height || '1rem',
      };
    }

    switch (variant) {
      case 'circular':
        return { width: '2.5rem', height: '2.5rem' };
      case 'rectangular':
        return { width: '100%', height: '8rem' };
      case 'card':
        return { width: '100%', height: '12rem' };
      case 'table':
        return { width: '100%', height: '3rem' };
      case 'list':
        return { width: '100%', height: '4rem' };
      default:
        return { width: '100%', height: '1rem' };
    }
  };

  const dimensions = getDimensions();

  if (variant === 'text' && lines > 1) {
    return (
      <div className={`space-y-2 ${className}`}>
        {Array.from({ length: lines }, (_, index) => (
          <div
            key={index}
            className={`${baseClasses} ${getVariantClasses()}`}
            style={{
              width: index === lines - 1 ? '75%' : '100%',
              height: dimensions.height,
            }}
          />
        ))}
      </div>
    );
  }

  return (
    <div
      className={`${baseClasses} ${getVariantClasses()} ${className}`}
      style={dimensions}
    />
  );
};

// Predefined skeleton components for common use cases
export const SkeletonCard: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`fms-card p-6 ${className}`}>
    <div className="flex items-center space-x-4 mb-4">
      <SkeletonLoader variant="circular" width="3rem" height="3rem" />
      <div className="flex-1">
        <SkeletonLoader variant="text" lines={2} />
      </div>
    </div>
    <SkeletonLoader variant="text" lines={3} />
  </div>
);

export const SkeletonTable: React.FC<{ rows?: number; columns?: number; className?: string }> = ({
  rows = 5,
  columns = 4,
  className = '',
}) => (
  <div className={`space-y-3 ${className}`}>
    {/* Header */}
    <div className="grid gap-4" style={{ gridTemplateColumns: `repeat(${columns}, 1fr)` }}>
      {Array.from({ length: columns }, (_, index) => (
        <SkeletonLoader key={index} variant="text" height="1.5rem" />
      ))}
    </div>
    
    {/* Rows */}
    {Array.from({ length: rows }, (_, rowIndex) => (
      <div key={rowIndex} className="grid gap-4" style={{ gridTemplateColumns: `repeat(${columns}, 1fr)` }}>
        {Array.from({ length: columns }, (_, colIndex) => (
          <SkeletonLoader key={colIndex} variant="text" height="1rem" />
        ))}
      </div>
    ))}
  </div>
);

export const SkeletonList: React.FC<{ items?: number; className?: string }> = ({
  items = 5,
  className = '',
}) => (
  <div className={`space-y-4 ${className}`}>
    {Array.from({ length: items }, (_, index) => (
      <div key={index} className="flex items-center space-x-4 p-4">
        <SkeletonLoader variant="circular" width="2.5rem" height="2.5rem" />
        <div className="flex-1 space-y-2">
          <SkeletonLoader variant="text" width="60%" />
          <SkeletonLoader variant="text" width="40%" />
        </div>
        <SkeletonLoader variant="rectangular" width="4rem" height="2rem" />
      </div>
    ))}
  </div>
);

export default SkeletonLoader;
