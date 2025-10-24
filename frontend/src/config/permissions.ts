// Permission configuration for FMS
export interface Permission {
  id: string;
  name: string;
  description: string;
  resource: string;
  action: string;
}

export interface RolePermissions {
  role: string;
  permissions: string[];
  restrictions?: string[];
}

// Define all available permissions
export const PERMISSIONS = {
  // User Management
  USER_CREATE: 'user:create',
  USER_READ: 'user:read',
  USER_UPDATE: 'user:update',
  USER_DELETE: 'user:delete',
  USER_MANAGE_ROLES: 'user:manage_roles',
  
  // Product Management
  PRODUCT_CREATE: 'product:create',
  PRODUCT_READ: 'product:read',
  PRODUCT_UPDATE: 'product:update',
  PRODUCT_DELETE: 'product:delete',
  PRODUCT_PUBLISH: 'product:publish',
  
  // Land Management
  LAND_CREATE: 'land:create',
  LAND_READ: 'land:read',
  LAND_UPDATE: 'land:update',
  LAND_DELETE: 'land:delete',
  LAND_ASSIGN: 'land:assign',
  
  // Order Management
  ORDER_CREATE: 'order:create',
  ORDER_READ: 'order:read',
  ORDER_UPDATE: 'order:update',
  ORDER_DELETE: 'order:delete',
  ORDER_APPROVE: 'order:approve',
  ORDER_CANCEL: 'order:cancel',
  
  // Payment Management
  PAYMENT_CREATE: 'payment:create',
  PAYMENT_READ: 'payment:read',
  PAYMENT_UPDATE: 'payment:update',
  PAYMENT_DELETE: 'payment:delete',
  PAYMENT_APPROVE: 'payment:approve',
  
  // Analytics & Reports
  ANALYTICS_VIEW: 'analytics:view',
  REPORTS_GENERATE: 'reports:generate',
  REPORTS_EXPORT: 'reports:export',
  
  // Cooperative Management
  COOPERATIVE_MANAGE_MEMBERS: 'cooperative:manage_members',
  COOPERATIVE_MANAGE_RESOURCES: 'cooperative:manage_resources',
  COOPERATIVE_MANAGE_MEETINGS: 'cooperative:manage_meetings',
  COOPERATIVE_VIEW_FINANCIALS: 'cooperative:view_financials',
  
  // Government Management
  GOVERNMENT_MANAGE_POLICIES: 'government:manage_policies',
  GOVERNMENT_MANAGE_PROJECTS: 'government:manage_projects',
  GOVERNMENT_MANAGE_SUBSIDIES: 'government:manage_subsidies',
  GOVERNMENT_VIEW_COMPLIANCE: 'government:view_compliance',
  
  // NGO Management
  NGO_MANAGE_PROGRAMS: 'ngo:manage_programs',
  NGO_MANAGE_COMMUNITIES: 'ngo:manage_communities',
  NGO_MANAGE_TRAINING: 'ngo:manage_training',
  NGO_VIEW_IMPACT: 'ngo:view_impact',
  
  // Research Management
  RESEARCH_MANAGE_STUDIES: 'research:manage_studies',
  RESEARCH_MANAGE_DATA: 'research:manage_data',
  RESEARCH_PUBLISH: 'research:publish',
  RESEARCH_COLLABORATE: 'research:collaborate',
  
  // System Administration
  SYSTEM_CONFIG: 'system:config',
  SYSTEM_BACKUP: 'system:backup',
  SYSTEM_LOGS: 'system:logs',
  SYSTEM_MAINTENANCE: 'system:maintenance',
} as const;

// Role-based permission mapping
export const ROLE_PERMISSIONS: RolePermissions[] = [
  {
    role: 'admin',
    permissions: [
      PERMISSIONS.USER_CREATE,
      PERMISSIONS.USER_READ,
      PERMISSIONS.USER_UPDATE,
      PERMISSIONS.USER_DELETE,
      PERMISSIONS.USER_MANAGE_ROLES,
      PERMISSIONS.PRODUCT_CREATE,
      PERMISSIONS.PRODUCT_READ,
      PERMISSIONS.PRODUCT_UPDATE,
      PERMISSIONS.PRODUCT_DELETE,
      PERMISSIONS.PRODUCT_PUBLISH,
      PERMISSIONS.LAND_CREATE,
      PERMISSIONS.LAND_READ,
      PERMISSIONS.LAND_UPDATE,
      PERMISSIONS.LAND_DELETE,
      PERMISSIONS.LAND_ASSIGN,
      PERMISSIONS.ORDER_CREATE,
      PERMISSIONS.ORDER_READ,
      PERMISSIONS.ORDER_UPDATE,
      PERMISSIONS.ORDER_DELETE,
      PERMISSIONS.ORDER_APPROVE,
      PERMISSIONS.ORDER_CANCEL,
      PERMISSIONS.PAYMENT_CREATE,
      PERMISSIONS.PAYMENT_READ,
      PERMISSIONS.PAYMENT_UPDATE,
      PERMISSIONS.PAYMENT_DELETE,
      PERMISSIONS.PAYMENT_APPROVE,
      PERMISSIONS.ANALYTICS_VIEW,
      PERMISSIONS.REPORTS_GENERATE,
      PERMISSIONS.REPORTS_EXPORT,
      PERMISSIONS.SYSTEM_CONFIG,
      PERMISSIONS.SYSTEM_BACKUP,
      PERMISSIONS.SYSTEM_LOGS,
      PERMISSIONS.SYSTEM_MAINTENANCE,
    ]
  },
  {
    role: 'supervisor',
    permissions: [
      PERMISSIONS.USER_READ,
      PERMISSIONS.PRODUCT_CREATE,
      PERMISSIONS.PRODUCT_READ,
      PERMISSIONS.PRODUCT_UPDATE,
      PERMISSIONS.LAND_CREATE,
      PERMISSIONS.LAND_READ,
      PERMISSIONS.LAND_UPDATE,
      PERMISSIONS.ORDER_CREATE,
      PERMISSIONS.ORDER_READ,
      PERMISSIONS.ORDER_UPDATE,
      PERMISSIONS.ORDER_APPROVE,
      PERMISSIONS.PAYMENT_READ,
      PERMISSIONS.ANALYTICS_VIEW,
      PERMISSIONS.REPORTS_GENERATE,
    ]
  },
  {
    role: 'farmer',
    permissions: [
      PERMISSIONS.PRODUCT_CREATE,
      PERMISSIONS.PRODUCT_READ,
      PERMISSIONS.PRODUCT_UPDATE,
      PERMISSIONS.LAND_READ,
      PERMISSIONS.ORDER_CREATE,
      PERMISSIONS.ORDER_READ,
      PERMISSIONS.PAYMENT_CREATE,
      PERMISSIONS.PAYMENT_READ,
      PERMISSIONS.ANALYTICS_VIEW,
    ]
  },
  {
    role: 'investor',
    permissions: [
      PERMISSIONS.PRODUCT_READ,
      PERMISSIONS.LAND_READ,
      PERMISSIONS.ORDER_READ,
      PERMISSIONS.PAYMENT_READ,
      PERMISSIONS.ANALYTICS_VIEW,
      PERMISSIONS.REPORTS_GENERATE,
    ]
  },
  {
    role: 'buyer',
    permissions: [
      PERMISSIONS.PRODUCT_READ,
      PERMISSIONS.ORDER_CREATE,
      PERMISSIONS.ORDER_READ,
      PERMISSIONS.ORDER_UPDATE,
      PERMISSIONS.PAYMENT_CREATE,
      PERMISSIONS.PAYMENT_READ,
    ]
  },
  {
    role: 'cooperative',
    permissions: [
      PERMISSIONS.PRODUCT_CREATE,
      PERMISSIONS.PRODUCT_READ,
      PERMISSIONS.PRODUCT_UPDATE,
      PERMISSIONS.LAND_READ,
      PERMISSIONS.ORDER_CREATE,
      PERMISSIONS.ORDER_READ,
      PERMISSIONS.PAYMENT_READ,
      PERMISSIONS.COOPERATIVE_MANAGE_MEMBERS,
      PERMISSIONS.COOPERATIVE_MANAGE_RESOURCES,
      PERMISSIONS.COOPERATIVE_MANAGE_MEETINGS,
      PERMISSIONS.COOPERATIVE_VIEW_FINANCIALS,
      PERMISSIONS.ANALYTICS_VIEW,
    ]
  },
  {
    role: 'government',
    permissions: [
      PERMISSIONS.USER_READ,
      PERMISSIONS.PRODUCT_READ,
      PERMISSIONS.LAND_READ,
      PERMISSIONS.ORDER_READ,
      PERMISSIONS.PAYMENT_READ,
      PERMISSIONS.ANALYTICS_VIEW,
      PERMISSIONS.REPORTS_GENERATE,
      PERMISSIONS.REPORTS_EXPORT,
      PERMISSIONS.GOVERNMENT_MANAGE_POLICIES,
      PERMISSIONS.GOVERNMENT_MANAGE_PROJECTS,
      PERMISSIONS.GOVERNMENT_MANAGE_SUBSIDIES,
      PERMISSIONS.GOVERNMENT_VIEW_COMPLIANCE,
    ]
  },
  {
    role: 'ngo',
    permissions: [
      PERMISSIONS.USER_READ,
      PERMISSIONS.PRODUCT_READ,
      PERMISSIONS.LAND_READ,
      PERMISSIONS.ORDER_READ,
      PERMISSIONS.PAYMENT_READ,
      PERMISSIONS.ANALYTICS_VIEW,
      PERMISSIONS.REPORTS_GENERATE,
      PERMISSIONS.NGO_MANAGE_PROGRAMS,
      PERMISSIONS.NGO_MANAGE_COMMUNITIES,
      PERMISSIONS.NGO_MANAGE_TRAINING,
      PERMISSIONS.NGO_VIEW_IMPACT,
    ]
  },
  {
    role: 'researcher',
    permissions: [
      PERMISSIONS.USER_READ,
      PERMISSIONS.PRODUCT_READ,
      PERMISSIONS.LAND_READ,
      PERMISSIONS.ORDER_READ,
      PERMISSIONS.ANALYTICS_VIEW,
      PERMISSIONS.REPORTS_GENERATE,
      PERMISSIONS.REPORTS_EXPORT,
      PERMISSIONS.RESEARCH_MANAGE_STUDIES,
      PERMISSIONS.RESEARCH_MANAGE_DATA,
      PERMISSIONS.RESEARCH_PUBLISH,
      PERMISSIONS.RESEARCH_COLLABORATE,
    ]
  }
];

// Helper functions for permission checking
export const getRolePermissions = (role: string): string[] => {
  const rolePermission = ROLE_PERMISSIONS.find(rp => rp.role === role);
  return rolePermission?.permissions || [];
};

export const hasPermission = (userRoles: string[], permission: string): boolean => {
  return userRoles.some(role => {
    const rolePermissions = getRolePermissions(role);
    return rolePermissions.includes(permission);
  });
};

export const hasAnyPermission = (userRoles: string[], permissions: string[]): boolean => {
  return permissions.some(permission => hasPermission(userRoles, permission));
};

export const hasAllPermissions = (userRoles: string[], permissions: string[]): boolean => {
  return permissions.every(permission => hasPermission(userRoles, permission));
};

// Resource-based permission checking
export const canAccessResource = (userRoles: string[], resource: string, action: string): boolean => {
  const permission = `${resource}:${action}`;
  return hasPermission(userRoles, permission);
};

// Feature-based access control
export const FEATURE_ACCESS = {
  USER_MANAGEMENT: ['admin'],
  PRODUCT_MANAGEMENT: ['admin', 'supervisor', 'farmer', 'cooperative'],
  LAND_MANAGEMENT: ['admin', 'supervisor', 'farmer'],
  ORDER_MANAGEMENT: ['admin', 'supervisor', 'farmer', 'buyer', 'cooperative'],
  PAYMENT_MANAGEMENT: ['admin', 'supervisor', 'farmer', 'buyer'],
  ANALYTICS: ['admin', 'supervisor', 'investor', 'government', 'ngo', 'researcher'],
  COOPERATIVE_FEATURES: ['cooperative', 'admin'],
  GOVERNMENT_FEATURES: ['government', 'admin'],
  NGO_FEATURES: ['ngo', 'admin'],
  RESEARCH_FEATURES: ['researcher', 'admin'],
  SYSTEM_ADMIN: ['admin'],
} as const;

export const canAccessFeature = (userRoles: string[], feature: keyof typeof FEATURE_ACCESS): boolean => {
  const allowedRoles = FEATURE_ACCESS[feature];
  return userRoles.some(role => allowedRoles.includes(role as any));
};
