// Use the existing bcryptjs from the backend's node_modules
const bcrypt = require('bcryptjs');
const { sequelize } = require('./src/config/sequelize');
const { User, Role, UserRole } = require('./src/models');

async function createDemoUsers() {
  try {
    console.log('🔄 Connecting to database...');
    await sequelize.authenticate();
    console.log('✅ Database connected successfully');

    // Hash password for all demo users
    const hashedPassword = await bcrypt.hash('admin123', 12); // Same password for all demo users

    // Demo users data
    const demoUsers = [
      {
        id: 'demo-admin-001',
        firstName: 'Admin',
        lastName: 'User',
        email: 'admin@fms.com',
        phone: '+251911000001',
        password: hashedPassword,
        isActive: true,
        isVerified: true,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: 'demo-supervisor-001',
        firstName: 'Supervisor',
        lastName: 'User',
        email: 'supervisor@fms.com',
        phone: '+251911000002',
        password: hashedPassword,
        isActive: true,
        isVerified: true,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: 'demo-farmer-001',
        firstName: 'Farmer',
        lastName: 'User',
        email: 'farmer@fms.com',
        phone: '+251911000003',
        password: hashedPassword,
        isActive: true,
        isVerified: true,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: 'demo-investor-001',
        firstName: 'Investor',
        lastName: 'User',
        email: 'investor@fms.com',
        phone: '+251911000004',
        password: hashedPassword,
        isActive: true,
        isVerified: true,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: 'demo-buyer-001',
        firstName: 'Buyer',
        lastName: 'User',
        email: 'buyer@fms.com',
        phone: '+251911000005',
        password: hashedPassword,
        isActive: true,
        isVerified: true,
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ];

    // Role mapping
    const roleMapping = {
      'admin@fms.com': 'admin',
      'supervisor@fms.com': 'supervisor',
      'farmer@fms.com': 'farmer',
      'investor@fms.com': 'investor',
      'buyer@fms.com': 'buyer'
    };

    console.log('🔄 Creating demo users...');

    for (const userData of demoUsers) {
      // Check if user already exists
      const existingUser = await User.findOne({ where: { email: userData.email } });
      
      if (existingUser) {
        console.log(`⚠️ User ${userData.email} already exists, skipping...`);
        continue;
      }

      // Create user
      const user = await User.create(userData);
      console.log(`✅ Created user: ${userData.email}`);

      // Get role
      const role = await Role.findOne({ where: { name: roleMapping[userData.email] } });
      
      if (role) {
        // Assign role to user
        await UserRole.create({
          userId: user.id,
          roleId: role.id,
          createdAt: new Date(),
          updatedAt: new Date()
        });
        console.log(`✅ Assigned ${roleMapping[userData.email]} role to ${userData.email}`);
      } else {
        console.log(`⚠️ Role ${roleMapping[userData.email]} not found for ${userData.email}`);
      }
    }

    console.log('🎉 Demo users created successfully!');
    console.log('\n📋 Demo Login Credentials:');
    console.log('┌─────────────┬─────────────────┬────────────┐');
    console.log('│ Role        │ Email           │ Password   │');
    console.log('├─────────────┼─────────────────┼────────────┤');
    console.log('│ Admin       │ admin@fms.com   │ admin123   │');
    console.log('│ Supervisor  │ supervisor@fms.com │ admin123 │');
    console.log('│ Farmer      │ farmer@fms.com  │ admin123   │');
    console.log('│ Investor    │ investor@fms.com │ admin123  │');
    console.log('│ Buyer       │ buyer@fms.com   │ admin123   │');
    console.log('└─────────────┴─────────────────┴────────────┘');

  } catch (error) {
    console.error('❌ Error creating demo users:', error);
  } finally {
    await sequelize.close();
    console.log('🔌 Database connection closed');
  }
}

// Run the script
createDemoUsers();
