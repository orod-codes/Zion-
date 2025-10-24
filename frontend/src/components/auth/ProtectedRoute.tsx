import React from 'react';
import { Navigate, useLocation } from 'react-router';
import { useAuth } from '../../context/AuthContext';
import { usePermissions } from '../../hooks/usePermissions';
import { canAccessFeature, FEATURE_ACCESS } from '../../config/permissions';

interface ProtectedRouteProps {
  children: React.ReactNode;
  requiredRoles?: string[];
  requiredPermissions?: string[];
  requiredFeature?: keyof typeof FEATURE_ACCESS;
  fallbackPath?: string;
  showUnauthorized?: boolean;
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({
  children,
  requiredRoles = [],
  requiredPermissions = [],
  requiredFeature,
  fallbackPath = '/signin',
  showUnauthorized = true,
}) => {
  const { isAuthenticated, isLoading, hasAnyRole } = useAuth();
  const { hasAllPermissions, canAccessFeature: canAccess } = usePermissions();
  const location = useLocation();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-green-50 to-blue-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-green-500 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to={fallbackPath} state={{ from: location }} replace />;
  }

  // Check role-based access
  if (requiredRoles.length > 0 && !hasAnyRole(requiredRoles)) {
    return showUnauthorized ? <Navigate to="/unauthorized" replace /> : null;
  }

  // Check permission-based access
  if (requiredPermissions.length > 0 && !hasAllPermissions(requiredPermissions)) {
    return showUnauthorized ? <Navigate to="/unauthorized" replace /> : null;
  }

  // Check feature-based access
  if (requiredFeature && !canAccess(requiredFeature)) {
    return showUnauthorized ? <Navigate to="/unauthorized" replace /> : null;
  }

  return <>{children}</>;
};

export default ProtectedRoute;
