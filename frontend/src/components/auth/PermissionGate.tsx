import React from 'react';
import { usePermissions } from '../../hooks/usePermissions';
import { canAccessFeature, FEATURE_ACCESS } from '../../config/permissions';

interface PermissionGateProps {
  children: React.ReactNode;
  requiredRoles?: string[];
  requiredPermissions?: string[];
  requiredFeature?: keyof typeof FEATURE_ACCESS;
  fallback?: React.ReactNode;
  mode?: 'hide' | 'disable' | 'show-fallback';
}

export const PermissionGate: React.FC<PermissionGateProps> = ({
  children,
  requiredRoles = [],
  requiredPermissions = [],
  requiredFeature,
  fallback = null,
  mode = 'hide',
}) => {
  const { hasAnyRole, hasAllPermissions, canAccessFeature: canAccess } = usePermissions();

  // Check role-based access
  const hasRoleAccess = requiredRoles.length === 0 || hasAnyRole(requiredRoles);
  
  // Check permission-based access
  const hasPermissionAccess = requiredPermissions.length === 0 || hasAllPermissions(requiredPermissions);
  
  // Check feature-based access
  const hasFeatureAccess = !requiredFeature || canAccess(requiredFeature);
  
  const hasAccess = hasRoleAccess && hasPermissionAccess && hasFeatureAccess;

  if (!hasAccess) {
    switch (mode) {
      case 'disable':
        return (
          <div className="opacity-50 pointer-events-none">
            {children}
          </div>
        );
      case 'show-fallback':
        return <>{fallback}</>;
      case 'hide':
      default:
        return null;
    }
  }

  return <>{children}</>;
};

// Convenience components for common permission checks
export const AdminOnly: React.FC<{ children: React.ReactNode; fallback?: React.ReactNode }> = ({ 
  children, 
  fallback 
}) => (
  <PermissionGate requiredRoles={['admin']} fallback={fallback}>
    {children}
  </PermissionGate>
);

export const SupervisorOnly: React.FC<{ children: React.ReactNode; fallback?: React.ReactNode }> = ({ 
  children, 
  fallback 
}) => (
  <PermissionGate requiredRoles={['admin', 'supervisor']} fallback={fallback}>
    {children}
  </PermissionGate>
);

export const FarmerOnly: React.FC<{ children: React.ReactNode; fallback?: React.ReactNode }> = ({ 
  children, 
  fallback 
}) => (
  <PermissionGate requiredRoles={['admin', 'supervisor', 'farmer']} fallback={fallback}>
    {children}
  </PermissionGate>
);

export const CooperativeOnly: React.FC<{ children: React.ReactNode; fallback?: React.ReactNode }> = ({ 
  children, 
  fallback 
}) => (
  <PermissionGate requiredRoles={['admin', 'cooperative']} fallback={fallback}>
    {children}
  </PermissionGate>
);

export const GovernmentOnly: React.FC<{ children: React.ReactNode; fallback?: React.ReactNode }> = ({ 
  children, 
  fallback 
}) => (
  <PermissionGate requiredRoles={['admin', 'government']} fallback={fallback}>
    {children}
  </PermissionGate>
);

export const NGOOnly: React.FC<{ children: React.ReactNode; fallback?: React.ReactNode }> = ({ 
  children, 
  fallback 
}) => (
  <PermissionGate requiredRoles={['admin', 'ngo']} fallback={fallback}>
    {children}
  </PermissionGate>
);

export const ResearcherOnly: React.FC<{ children: React.ReactNode; fallback?: React.ReactNode }> = ({ 
  children, 
  fallback 
}) => (
  <PermissionGate requiredRoles={['admin', 'researcher']} fallback={fallback}>
    {children}
  </PermissionGate>
);

export default PermissionGate;
