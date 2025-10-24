'use strict';

const bcrypt = require('bcrypt');

module.exports = {
  async up(queryInterface, Sequelize) {
    // Hash passwords for demo users
    const hashedPassword = await bcrypt.hash('Demo@FMS123', 10);
    
    const demoUsers = [
      // Admin
      {
        id: 'demo-user-admin-001',
        firstName: 'Admin',
        lastName: 'User',
        email: 'admin@fms-demo.local',
        phone: '+251911234560',
        password: hashedPassword,
        roleId: '550e8400-e29b-41d4-a716-446655440001', // admin
        language: 'english',
        isVerified: true,
        isActive: true,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      
      // Supervisor
      {
        id: 'demo-user-supervisor-001',
        firstName: 'Supervisor',
        lastName: 'User',
        email: 'supervisor@fms-demo.local',
        phone: '+251911234561',
        password: hashedPassword,
        roleId: '550e8400-e29b-41d4-a716-446655440007', // supervisor
        language: 'english',
        isVerified: true,
        isActive: true,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      
      // Farmer
      {
        id: 'demo-user-farmer-001',
        firstName: 'Farmer',
        lastName: 'User',
        email: 'farmer@fms-demo.local',
        phone: '+251911234562',
        password: hashedPassword,
        roleId: '550e8400-e29b-41d4-a716-446655440002', // farmer
        language: 'amharic',
        isVerified: true,
        isActive: true,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      
      // Investor
      {
        id: 'demo-user-investor-001',
        firstName: 'Investor',
        lastName: 'User',
        email: 'investor@fms-demo.local',
        phone: '+251911234563',
        password: hashedPassword,
        roleId: '550e8400-e29b-41d4-a716-446655440008', // investor
        language: 'english',
        isVerified: true,
        isActive: true,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      
      // Buyer
      {
        id: 'demo-user-buyer-001',
        firstName: 'Buyer',
        lastName: 'User',
        email: 'buyer@fms-demo.local',
        phone: '+251911234564',
        password: hashedPassword,
        roleId: '550e8400-e29b-41d4-a716-446655440009', // buyer
        language: 'english',
        isVerified: true,
        isActive: true,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      
      // Cooperative Manager
      {
        id: 'demo-user-cooperative-001',
        firstName: 'Alemayehu',
        lastName: 'Kebede',
        email: 'cooperative@fms-demo.local',
        phone: '+251911234565',
        password: hashedPassword,
        roleId: '550e8400-e29b-41d4-a716-446655440003', // cooperative
        language: 'amharic',
        isVerified: true,
        isActive: true,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      
      // Government Official
      {
        id: 'demo-user-government-001',
        firstName: 'Tigist',
        lastName: 'Mengistu',
        email: 'government@fms-demo.local',
        phone: '+251911234566',
        password: hashedPassword,
        roleId: '550e8400-e29b-41d4-a716-446655440004', // government
        language: 'amharic',
        isVerified: true,
        isActive: true,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      
      // NGO Officer
      {
        id: 'demo-user-ngo-001',
        firstName: 'Hirut',
        lastName: 'Tesfaye',
        email: 'ngo@fms-demo.local',
        phone: '+251911234567',
        password: hashedPassword,
        roleId: '550e8400-e29b-41d4-a716-446655440005', // ngo
        language: 'english',
        isVerified: true,
        isActive: true,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      
      // Researcher
      {
        id: 'demo-user-researcher-001',
        firstName: 'Daniel',
        lastName: 'Assefa',
        email: 'researcher@fms-demo.local',
        phone: '+251911234568',
        password: hashedPassword,
        roleId: '550e8400-e29b-41d4-a716-446655440006', // researcher
        language: 'english',
        isVerified: true,
        isActive: true,
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ];

    await queryInterface.bulkInsert('Users', demoUsers, {});
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('Users', {
      email: [
        'admin@fms-demo.local',
        'supervisor@fms-demo.local',
        'farmer@fms-demo.local',
        'investor@fms-demo.local',
        'buyer@fms-demo.local',
        'cooperative@fms-demo.local',
        'government@fms-demo.local',
        'ngo@fms-demo.local',
        'researcher@fms-demo.local'
      ]
    }, {});
  }
};
