'use strict';

const { v4: uuidv4 } = require('uuid');

module.exports = {
  async up(queryInterface, Sequelize) {
    console.log('🐟 Seeding Fisheries data...');

    const users = await queryInterface.sequelize.query(
      'SELECT id FROM "Users" WHERE "roleId" = (SELECT id FROM "Roles" WHERE name = \'farmer\') LIMIT 2',
      { type: Sequelize.QueryTypes.SELECT }
    );

    if (users.length === 0) {
      console.log('⚠️ No farmer users found. Skipping fisheries data seeding.');
      return;
    }

    const farmer1Id = users[0].id;
    const farmer2Id = users[1] ? users[1].id : users[0].id; // Use farmer1 if only one exists

    const ponds = [
      {
        id: uuidv4(),
        userId: farmer1Id,
        name: 'Tilapia Pond 1',
        location: JSON.stringify({ type: 'Point', coordinates: [38.7578, 9.0054] }), // Addis Ababa
        size: 500, // in m2
        depth: 1.5, // in meters
        waterSource: 'borehole',
        status: 'active',
        lastStockingDate: new Date('2024-01-15'),
        nextHarvestDate: new Date('2024-07-15'),
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: uuidv4(),
        userId: farmer2Id,
        name: 'Catfish Pond 2',
        location: JSON.stringify({ type: 'Point', coordinates: [39.2900, 8.5400] }), // Adama
        size: 750,
        depth: 2.0,
        waterSource: 'river',
        status: 'active',
        lastStockingDate: new Date('2024-02-01'),
        nextHarvestDate: new Date('2024-08-01'),
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ];

    await queryInterface.bulkInsert('Ponds', ponds, {});

    const fishStocks = [
      {
        id: uuidv4(),
        pondId: ponds[0].id,
        fishSpecies: 'Nile Tilapia',
        localName: 'ቲላፒያ',
        scientificName: 'Oreochromis niloticus',
        initialCount: 1000,
        currentCount: 950,
        averageWeight: 0.1, // kg
        stockingDate: new Date('2024-01-15'),
        status: 'growing',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: uuidv4(),
        pondId: ponds[1].id,
        fishSpecies: 'African Catfish',
        localName: 'አፍሪካን ካትፊሽ',
        scientificName: 'Clarias gariepinus',
        initialCount: 700,
        currentCount: 680,
        averageWeight: 0.2,
        stockingDate: new Date('2024-02-01'),
        status: 'growing',
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ];

    await queryInterface.bulkInsert('FishStocks', fishStocks, {});

    const waterQualities = [
      {
        id: uuidv4(),
        pondId: ponds[0].id,
        ph: 7.5,
        temperature: 26.0,
        dissolvedOxygen: 6.5,
        ammonia: 0.1,
        nitrite: 0.05,
        nitrate: 5.0,
        readingDate: new Date('2024-06-01'),
        notes: 'Routine check, all parameters within optimal range.',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: uuidv4(),
        pondId: ponds[1].id,
        ph: 7.2,
        temperature: 28.5,
        dissolvedOxygen: 6.0,
        ammonia: 0.2,
        nitrite: 0.1,
        nitrate: 8.0,
        readingDate: new Date('2024-06-01'),
        notes: 'Slightly elevated ammonia, monitoring closely.',
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ];

    await queryInterface.bulkInsert('WaterQualities', waterQualities, {});

    const feedingLogs = [
      {
        id: uuidv4(),
        fishStockId: fishStocks[0].id,
        feedType: 'Grower Feed',
        quantityKg: 5.0,
        feedingTime: new Date('2024-06-01T08:00:00Z'),
        notes: 'Morning feed for Tilapia.',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: uuidv4(),
        fishStockId: fishStocks[1].id,
        feedType: 'Grower Feed',
        quantityKg: 7.0,
        feedingTime: new Date('2024-06-01T09:00:00Z'),
        notes: 'Morning feed for Catfish.',
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ];

    await queryInterface.bulkInsert('FeedingLogs', feedingLogs, {});

    console.log('✅ Fisheries data seeded successfully.');
  },

  async down(queryInterface, Sequelize) {
    console.log('🗑️ Deleting Fisheries data...');
    await queryInterface.bulkDelete('FeedingLogs', null, {});
    await queryInterface.bulkDelete('WaterQualities', null, {});
    await queryInterface.bulkDelete('FishStocks', null, {});
    await queryInterface.bulkDelete('Ponds', null, {});
    console.log('✅ Fisheries data deleted successfully.');
  }
};