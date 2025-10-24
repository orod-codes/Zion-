import React, { useState } from 'react';
import { usePermissions } from '../../hooks/usePermissions';
import { PermissionGate, AdminOnly, SupervisorOnly } from '../auth/PermissionGate';
import { useI18n } from '../../i18n/I18nContext';

const UserManagement: React.FC = () => {
  const { t } = useI18n();
  const {
    canCreateUser,
    canReadUser,
    canUpdateUser,
    canDeleteUser,
    canManageUserRoles,
    isAdmin,
    isSupervisor,
  } = usePermissions();

  const [selectedUser, setSelectedUser] = useState<string | null>(null);

  // Mock users data
  const users = [
    { id: '1', name: 'John Doe', email: 'john@example.com', role: 'farmer', status: 'active' },
    { id: '2', name: 'Jane Smith', email: 'jane@example.com', role: 'supervisor', status: 'active' },
    { id: '3', name: 'Bob Johnson', email: 'bob@example.com', role: 'buyer', status: 'inactive' },
  ];

  return (
    <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/20">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900">{t('navigation.users')}</h2>
        
        <PermissionGate requiredPermissions={['user:create']}>
          <button className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg transition-colors">
            {t('common.add')} {t('navigation.users')}
          </button>
        </PermissionGate>
      </div>

      {/* User List */}
      <div className="space-y-4">
        {users.map((user) => (
          <div
            key={user.id}
            className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
          >
            <div className="flex items-center space-x-4">
              <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center text-white font-semibold">
                {user.name.charAt(0)}
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">{user.name}</h3>
                <p className="text-sm text-gray-600">{user.email}</p>
                <div className="flex items-center space-x-2 mt-1">
                  <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">
                    {user.role}
                  </span>
                  <span className={`text-xs px-2 py-1 rounded ${
                    user.status === 'active' 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-red-100 text-red-800'
                  }`}>
                    {user.status}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <PermissionGate requiredPermissions={['user:read']}>
                <button
                  onClick={() => setSelectedUser(user.id)}
                  className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                >
                  {t('common.view')}
                </button>
              </PermissionGate>

              <PermissionGate requiredPermissions={['user:update']}>
                <button className="text-green-600 hover:text-green-800 text-sm font-medium">
                  {t('common.edit')}
                </button>
              </PermissionGate>

              <PermissionGate requiredPermissions={['user:delete']}>
                <button className="text-red-600 hover:text-red-800 text-sm font-medium">
                  {t('common.delete')}
                </button>
              </PermissionGate>
            </div>
          </div>
        ))}
      </div>

      {/* Role Management Section - Admin Only */}
      <AdminOnly>
        <div className="mt-8 p-4 bg-blue-50 rounded-lg">
          <h3 className="text-lg font-semibold text-blue-900 mb-4">
            {t('dashboard.roleManagement')}
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center p-3 bg-white rounded-lg">
              <div className="text-2xl font-bold text-blue-600">9</div>
              <div className="text-sm text-gray-600">Total Roles</div>
            </div>
            <div className="text-center p-3 bg-white rounded-lg">
              <div className="text-2xl font-bold text-green-600">156</div>
              <div className="text-sm text-gray-600">Active Users</div>
            </div>
            <div className="text-center p-3 bg-white rounded-lg">
              <div className="text-2xl font-bold text-yellow-600">12</div>
              <div className="text-sm text-gray-600">Pending</div>
            </div>
            <div className="text-center p-3 bg-white rounded-lg">
              <div className="text-2xl font-bold text-red-600">3</div>
              <div className="text-sm text-gray-600">Suspended</div>
            </div>
          </div>
        </div>
      </AdminOnly>

      {/* Supervisor Section */}
      <SupervisorOnly>
        <div className="mt-8 p-4 bg-green-50 rounded-lg">
          <h3 className="text-lg font-semibold text-green-900 mb-4">
            {t('dashboard.supervisorTools')}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <button className="p-3 bg-white rounded-lg hover:bg-gray-50 transition-colors">
              <div className="text-sm font-medium text-gray-900">Assign Farmers</div>
              <div className="text-xs text-gray-600">Manage farmer assignments</div>
            </button>
            <button className="p-3 bg-white rounded-lg hover:bg-gray-50 transition-colors">
              <div className="text-sm font-medium text-gray-900">View Reports</div>
              <div className="text-xs text-gray-600">Access field reports</div>
            </button>
            <button className="p-3 bg-white rounded-lg hover:bg-gray-50 transition-colors">
              <div className="text-sm font-medium text-gray-900">Schedule Tasks</div>
              <div className="text-xs text-gray-600">Plan field activities</div>
            </button>
          </div>
        </div>
      </SupervisorOnly>

      {/* Permission-based Feature Toggle */}
      <div className="mt-8 p-4 bg-gray-50 rounded-lg">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          {t('dashboard.permissionDemo')}
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <h4 className="font-medium text-gray-700">Available Actions:</h4>
            <ul className="text-sm text-gray-600 space-y-1">
              {canCreateUser && <li>✅ Create Users</li>}
              {canReadUser && <li>✅ View Users</li>}
              {canUpdateUser && <li>✅ Edit Users</li>}
              {canDeleteUser && <li>✅ Delete Users</li>}
              {canManageUserRoles && <li>✅ Manage Roles</li>}
            </ul>
          </div>
          <div className="space-y-2">
            <h4 className="font-medium text-gray-700">Your Role:</h4>
            <div className="text-sm text-gray-600">
              {isAdmin && <div>🔑 System Administrator</div>}
              {isSupervisor && <div>👨‍💼 Supervisor</div>}
              <div className="mt-2 text-xs text-gray-500">
                Based on your role, you can see different features and actions.
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserManagement;
