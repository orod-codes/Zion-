import { useAuth } from '../context/AuthContext';
import { 
  hasPermission, 
  hasAnyPermission, 
  hasAllPermissions, 
  canAccessResource, 
  canAccessFeature,
  PERMISSIONS,
  FEATURE_ACCESS 
} from '../config/permissions';

export const usePermissions = () => {
  const { user } = useAuth();
  const userRoles = user?.roles || [];

  return {
    // Basic permission checks
    hasPermission: (permission: string) => hasPermission(userRoles, permission),
    hasAnyPermission: (permissions: string[]) => hasAnyPermission(userRoles, permissions),
    hasAllPermissions: (permissions: string[]) => hasAllPermissions(userRoles, permissions),
    
    // Resource-based permission checks
    canAccessResource: (resource: string, action: string) => canAccessResource(userRoles, resource, action),
    
    // Feature-based access control
    canAccessFeature: (feature: keyof typeof FEATURE_ACCESS) => canAccessFeature(userRoles, feature),
    
    // Specific permission checks
    canCreateUser: () => hasPermission(userRoles, PERMISSIONS.USER_CREATE),
    canReadUser: () => hasPermission(userRoles, PERMISSIONS.USER_READ),
    canUpdateUser: () => hasPermission(userRoles, PERMISSIONS.USER_UPDATE),
    canDeleteUser: () => hasPermission(userRoles, PERMISSIONS.USER_DELETE),
    canManageUserRoles: () => hasPermission(userRoles, PERMISSIONS.USER_MANAGE_ROLES),
    
    canCreateProduct: () => hasPermission(userRoles, PERMISSIONS.PRODUCT_CREATE),
    canReadProduct: () => hasPermission(userRoles, PERMISSIONS.PRODUCT_READ),
    canUpdateProduct: () => hasPermission(userRoles, PERMISSIONS.PRODUCT_UPDATE),
    canDeleteProduct: () => hasPermission(userRoles, PERMISSIONS.PRODUCT_DELETE),
    canPublishProduct: () => hasPermission(userRoles, PERMISSIONS.PRODUCT_PUBLISH),
    
    canCreateLand: () => hasPermission(userRoles, PERMISSIONS.LAND_CREATE),
    canReadLand: () => hasPermission(userRoles, PERMISSIONS.LAND_READ),
    canUpdateLand: () => hasPermission(userRoles, PERMISSIONS.LAND_UPDATE),
    canDeleteLand: () => hasPermission(userRoles, PERMISSIONS.LAND_DELETE),
    canAssignLand: () => hasPermission(userRoles, PERMISSIONS.LAND_ASSIGN),
    
    canCreateOrder: () => hasPermission(userRoles, PERMISSIONS.ORDER_CREATE),
    canReadOrder: () => hasPermission(userRoles, PERMISSIONS.ORDER_READ),
    canUpdateOrder: () => hasPermission(userRoles, PERMISSIONS.ORDER_UPDATE),
    canDeleteOrder: () => hasPermission(userRoles, PERMISSIONS.ORDER_DELETE),
    canApproveOrder: () => hasPermission(userRoles, PERMISSIONS.ORDER_APPROVE),
    canCancelOrder: () => hasPermission(userRoles, PERMISSIONS.ORDER_CANCEL),
    
    canCreatePayment: () => hasPermission(userRoles, PERMISSIONS.PAYMENT_CREATE),
    canReadPayment: () => hasPermission(userRoles, PERMISSIONS.PAYMENT_READ),
    canUpdatePayment: () => hasPermission(userRoles, PERMISSIONS.PAYMENT_UPDATE),
    canDeletePayment: () => hasPermission(userRoles, PERMISSIONS.PAYMENT_DELETE),
    canApprovePayment: () => hasPermission(userRoles, PERMISSIONS.PAYMENT_APPROVE),
    
    canViewAnalytics: () => hasPermission(userRoles, PERMISSIONS.ANALYTICS_VIEW),
    canGenerateReports: () => hasPermission(userRoles, PERMISSIONS.REPORTS_GENERATE),
    canExportReports: () => hasPermission(userRoles, PERMISSIONS.REPORTS_EXPORT),
    
    // Cooperative permissions
    canManageCooperativeMembers: () => hasPermission(userRoles, PERMISSIONS.COOPERATIVE_MANAGE_MEMBERS),
    canManageCooperativeResources: () => hasPermission(userRoles, PERMISSIONS.COOPERATIVE_MANAGE_RESOURCES),
    canManageCooperativeMeetings: () => hasPermission(userRoles, PERMISSIONS.COOPERATIVE_MANAGE_MEETINGS),
    canViewCooperativeFinancials: () => hasPermission(userRoles, PERMISSIONS.COOPERATIVE_VIEW_FINANCIALS),
    
    // Government permissions
    canManagePolicies: () => hasPermission(userRoles, PERMISSIONS.GOVERNMENT_MANAGE_POLICIES),
    canManageProjects: () => hasPermission(userRoles, PERMISSIONS.GOVERNMENT_MANAGE_PROJECTS),
    canManageSubsidies: () => hasPermission(userRoles, PERMISSIONS.GOVERNMENT_MANAGE_SUBSIDIES),
    canViewCompliance: () => hasPermission(userRoles, PERMISSIONS.GOVERNMENT_VIEW_COMPLIANCE),
    
    // NGO permissions
    canManagePrograms: () => hasPermission(userRoles, PERMISSIONS.NGO_MANAGE_PROGRAMS),
    canManageCommunities: () => hasPermission(userRoles, PERMISSIONS.NGO_MANAGE_COMMUNITIES),
    canManageTraining: () => hasPermission(userRoles, PERMISSIONS.NGO_MANAGE_TRAINING),
    canViewImpact: () => hasPermission(userRoles, PERMISSIONS.NGO_VIEW_IMPACT),
    
    // Research permissions
    canManageStudies: () => hasPermission(userRoles, PERMISSIONS.RESEARCH_MANAGE_STUDIES),
    canManageData: () => hasPermission(userRoles, PERMISSIONS.RESEARCH_MANAGE_DATA),
    canPublishResearch: () => hasPermission(userRoles, PERMISSIONS.RESEARCH_PUBLISH),
    canCollaborate: () => hasPermission(userRoles, PERMISSIONS.RESEARCH_COLLABORATE),
    
    // System permissions
    canConfigureSystem: () => hasPermission(userRoles, PERMISSIONS.SYSTEM_CONFIG),
    canBackupSystem: () => hasPermission(userRoles, PERMISSIONS.SYSTEM_BACKUP),
    canViewSystemLogs: () => hasPermission(userRoles, PERMISSIONS.SYSTEM_LOGS),
    canMaintainSystem: () => hasPermission(userRoles, PERMISSIONS.SYSTEM_MAINTENANCE),
    
    // Feature access checks
    canAccessUserManagement: () => canAccessFeature(userRoles, 'USER_MANAGEMENT'),
    canAccessProductManagement: () => canAccessFeature(userRoles, 'PRODUCT_MANAGEMENT'),
    canAccessLandManagement: () => canAccessFeature(userRoles, 'LAND_MANAGEMENT'),
    canAccessOrderManagement: () => canAccessFeature(userRoles, 'ORDER_MANAGEMENT'),
    canAccessPaymentManagement: () => canAccessFeature(userRoles, 'PAYMENT_MANAGEMENT'),
    canAccessAnalytics: () => canAccessFeature(userRoles, 'ANALYTICS'),
    canAccessCooperativeFeatures: () => canAccessFeature(userRoles, 'COOPERATIVE_FEATURES'),
    canAccessGovernmentFeatures: () => canAccessFeature(userRoles, 'GOVERNMENT_FEATURES'),
    canAccessNGOFeatures: () => canAccessFeature(userRoles, 'NGO_FEATURES'),
    canAccessResearchFeatures: () => canAccessFeature(userRoles, 'RESEARCH_FEATURES'),
    canAccessSystemAdmin: () => canAccessFeature(userRoles, 'SYSTEM_ADMIN'),
    
    // User info
    userRoles,
    isAdmin: () => userRoles.includes('admin'),
    isSupervisor: () => userRoles.includes('supervisor'),
    isFarmer: () => userRoles.includes('farmer'),
    isInvestor: () => userRoles.includes('investor'),
    isBuyer: () => userRoles.includes('buyer'),
    isCooperative: () => userRoles.includes('cooperative'),
    isGovernment: () => userRoles.includes('government'),
    isNGO: () => userRoles.includes('ngo'),
    isResearcher: () => userRoles.includes('researcher'),
  };
};
