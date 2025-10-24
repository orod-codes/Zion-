'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    const roles = [
      {
        id: '550e8400-e29b-41d4-a716-446655440001',
        name: 'admin',
        description: 'System administrator with full access',
        permissions: [
          'users:read', 'users:write', 'users:delete',
          'farms:read', 'farms:write', 'farms:delete',
          'crops:read', 'crops:write', 'crops:delete',
          'livestock:read', 'livestock:write', 'livestock:delete',
          'fisheries:read', 'fisheries:write', 'fisheries:delete',
          'forestry:read', 'forestry:write', 'forestry:delete',
          'agro-processing:read', 'agro-processing:write', 'agro-processing:delete',
          'ai-insights:read', 'ai-insights:write', 'ai-insights:delete',
          'dashboards:read', 'dashboards:write',
          'weather:read', 'weather:write',
          'market:read', 'market:write',
          'finance:read', 'finance:write',
          'subsidies:read', 'subsidies:write', 'subsidies:approve',
          'notifications:read', 'notifications:write',
          'analytics:read', 'analytics:write',
          'supervisors:read', 'supervisors:write', 'supervisors:delete',
          'investors:read', 'investors:write', 'investors:delete',
          'buyers:read', 'buyers:write', 'buyers:delete',
          'products:read', 'products:write', 'products:delete',
          'lands:read', 'lands:write', 'lands:delete',
          'transactions:read', 'transactions:write', 'transactions:delete',
          'payments:read', 'payments:write', 'payments:delete',
          'system:admin'
        ],
        isActive: true,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: '550e8400-e29b-41d4-a716-446655440002',
        name: 'farmer',
        description: 'Individual farmer with access to their own data',
        permissions: [
          'farms:read', 'farms:write',
          'crops:read', 'crops:write',
          'livestock:read', 'livestock:write',
          'fisheries:read', 'fisheries:write',
          'forestry:read', 'forestry:write',
          'agro-processing:read', 'agro-processing:write',
          'ai-insights:read',
          'dashboards:read',
          'weather:read',
          'market:read',
          'finance:read', 'finance:write',
          'subsidies:read', 'subsidies:write',
          'notifications:read'
        ],
        isActive: true,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: '550e8400-e29b-41d4-a716-446655440003',
        name: 'cooperative',
        description: 'Cooperative manager with access to member data',
        permissions: [
          'users:read',
          'farms:read', 'farms:write',
          'crops:read', 'crops:write',
          'livestock:read', 'livestock:write',
          'fisheries:read', 'fisheries:write',
          'forestry:read', 'forestry:write',
          'agro-processing:read', 'agro-processing:write',
          'ai-insights:read',
          'dashboards:read',
          'weather:read',
          'market:read', 'market:write',
          'finance:read', 'finance:write',
          'subsidies:read', 'subsidies:write',
          'notifications:read', 'notifications:write',
          'analytics:read'
        ],
        isActive: true,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: '550e8400-e29b-41d4-a716-446655440004',
        name: 'government',
        description: 'Government official with access to regional data',
        permissions: [
          'users:read',
          'farms:read',
          'crops:read',
          'livestock:read',
          'fisheries:read',
          'forestry:read',
          'agro-processing:read',
          'ai-insights:read',
          'dashboards:read',
          'weather:read', 'weather:write',
          'market:read', 'market:write',
          'finance:read',
          'subsidies:read', 'subsidies:write', 'subsidies:approve',
          'notifications:read', 'notifications:write',
          'analytics:read', 'analytics:write'
        ],
        isActive: true,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: '550e8400-e29b-41d4-a716-446655440005',
        name: 'ngo',
        description: 'NGO representative with access to project data',
        permissions: [
          'users:read',
          'farms:read',
          'crops:read',
          'livestock:read',
          'fisheries:read',
          'forestry:read',
          'agro-processing:read',
          'ai-insights:read',
          'dashboards:read',
          'weather:read',
          'market:read',
          'finance:read',
          'subsidies:read', 'subsidies:write',
          'notifications:read', 'notifications:write',
          'analytics:read'
        ],
        isActive: true,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: '550e8400-e29b-41d4-a716-446655440006',
        name: 'researcher',
        description: 'Agricultural researcher with read-only access',
        permissions: [
          'farms:read',
          'crops:read',
          'livestock:read',
          'fisheries:read',
          'forestry:read',
          'agro-processing:read',
          'ai-insights:read',
          'dashboards:read',
          'weather:read',
          'market:read',
          'finance:read',
          'analytics:read'
        ],
        isActive: true,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: '550e8400-e29b-41d4-a716-446655440007',
        name: 'supervisor',
        description: 'Supervisor who manages farmers and their content',
        permissions: [
          'users:read', 'users:write',
          'farms:read', 'farms:write',
          'crops:read', 'crops:write',
          'livestock:read', 'livestock:write',
          'fisheries:read', 'fisheries:write',
          'forestry:read', 'forestry:write',
          'agro-processing:read', 'agro-processing:write',
          'ai-insights:read',
          'dashboards:read',
          'weather:read',
          'market:read',
          'finance:read', 'finance:write',
          'subsidies:read', 'subsidies:write',
          'notifications:read', 'notifications:write',
          'products:read', 'products:write', 'products:delete',
          'lands:read', 'lands:write', 'lands:delete',
          'transactions:read', 'transactions:write',
          'payments:read', 'payments:write'
        ],
        isActive: true,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: '550e8400-e29b-41d4-a716-446655440008',
        name: 'investor',
        description: 'Investor who can purchase products, rent lands, and invest in farms',
        permissions: [
          'farms:read',
          'crops:read',
          'livestock:read',
          'fisheries:read',
          'forestry:read',
          'agro-processing:read',
          'ai-insights:read',
          'dashboards:read',
          'weather:read',
          'market:read',
          'finance:read', 'finance:write',
          'notifications:read',
          'products:read',
          'lands:read',
          'transactions:read', 'transactions:write',
          'payments:read', 'payments:write'
        ],
        isActive: true,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: '550e8400-e29b-41d4-a716-446655440009',
        name: 'buyer',
        description: 'Buyer who can purchase farm products',
        permissions: [
          'farms:read',
          'crops:read',
          'livestock:read',
          'fisheries:read',
          'forestry:read',
          'agro-processing:read',
          'ai-insights:read',
          'dashboards:read',
          'weather:read',
          'market:read',
          'finance:read', 'finance:write',
          'notifications:read',
          'products:read',
          'transactions:read', 'transactions:write',
          'payments:read', 'payments:write'
        ],
        isActive: true,
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ];

    await queryInterface.bulkInsert('Roles', roles, {});
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('Roles', null, {});
  }
};
