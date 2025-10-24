'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    // First, get admin user ID
    const adminUser = await queryInterface.sequelize.query(
      'SELECT id FROM "Users" WHERE email = ?',
      {
        replacements: ['admin@fms.et'],
        type: queryInterface.sequelize.QueryTypes.SELECT
      }
    );

    if (adminUser.length === 0) {
      console.log('Admin user not found, skipping supervisor seeding');
      return;
    }

    const adminId = adminUser[0].id;

    const supervisors = [
      {
        id: '550e8400-e29b-41d4-a716-446655440010',
        userId: '550e8400-e29b-41d4-a716-446655440011',
        adminId: adminId,
        region: 'Oromia',
        zone: 'West Shewa',
        woreda: 'Ambo',
        kebele: 'Ambo Town',
        maxFarmers: 50,
        currentFarmers: 0,
        isActive: true,
        notes: 'Experienced supervisor for West Shewa zone',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: '550e8400-e29b-41d4-a716-446655440012',
        userId: '550e8400-e29b-41d4-a716-446655440013',
        adminId: adminId,
        region: 'Amhara',
        zone: 'North Shewa',
        woreda: 'Debre Berhan',
        kebele: 'Debre Berhan Town',
        maxFarmers: 75,
        currentFarmers: 0,
        isActive: true,
        notes: 'Supervisor for North Shewa agricultural activities',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: '550e8400-e29b-41d4-a716-446655440014',
        userId: '550e8400-e29b-41d4-a716-446655440015',
        adminId: adminId,
        region: 'SNNPR',
        zone: 'Gurage',
        woreda: 'Wolkite',
        kebele: 'Wolkite Town',
        maxFarmers: 60,
        currentFarmers: 0,
        isActive: true,
        notes: 'Supervisor for Gurage zone farming activities',
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ];

    // Create supervisor users first
    const supervisorUsers = [
      {
        id: '550e8400-e29b-41d4-a716-446655440011',
        firstName: 'Alemayehu',
        lastName: 'Tadesse',
        email: 'alemayehu.supervisor@fms.et',
        phone: '+251911234567',
        password: '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBPj4J.8KzKz2a', // password123
        isActive: true,
        isVerified: true,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: '550e8400-e29b-41d4-a716-446655440013',
        firstName: 'Meron',
        lastName: 'Gebre',
        email: 'meron.supervisor@fms.et',
        phone: '+251922345678',
        password: '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBPj4J.8KzKz2a', // password123
        isActive: true,
        isVerified: true,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: '550e8400-e29b-41d4-a716-446655440015',
        firstName: 'Tewodros',
        lastName: 'Mengistu',
        email: 'tewodros.supervisor@fms.et',
        phone: '+251933456789',
        password: '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBPj4J.8KzKz2a', // password123
        isActive: true,
        isVerified: true,
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ];

    // Insert supervisor users
    await queryInterface.bulkInsert('Users', supervisorUsers, {});

    // Assign supervisor roles
    const supervisorRole = await queryInterface.sequelize.query(
      'SELECT id FROM "Roles" WHERE name = ?',
      {
        replacements: ['supervisor'],
        type: queryInterface.sequelize.QueryTypes.SELECT
      }
    );

    if (supervisorRole.length > 0) {
      const roleId = supervisorRole[0].id;
      const userRoles = supervisorUsers.map(user => ({
        userId: user.id,
        roleId: roleId,
        createdAt: new Date(),
        updatedAt: new Date()
      }));

      await queryInterface.bulkInsert('UserRoles', userRoles, {});
    }

    // Insert supervisors
    await queryInterface.bulkInsert('Supervisors', supervisors, {});
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('Supervisors', null, {});
    
    // Delete supervisor users
    await queryInterface.bulkDelete('Users', {
      email: {
        [Sequelize.Op.in]: [
          'alemayehu.supervisor@fms.et',
          'meron.supervisor@fms.et',
          'tewodros.supervisor@fms.et'
        ]
      }
    }, {});
  }
};
