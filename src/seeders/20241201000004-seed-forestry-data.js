'use strict';

const { v4: uuidv4 } = require('uuid');

module.exports = {
  async up(queryInterface, Sequelize) {
    try {
      console.log('🌲 Seeding Forestry data...');

      // Get existing farms for associations
      const farms = await queryInterface.sequelize.query(
        'SELECT id FROM "Farms" LIMIT 5',
        { type: Sequelize.QueryTypes.SELECT }
      );

      if (farms.length === 0) {
        console.log('⚠️  No farms found. Skipping forestry data seeding.');
        return;
      }

      // Seed Plantations
      const plantations = [
        {
          id: uuidv4(),
          farmId: farms[0].id,
          name: 'Eucalyptus Plantation - Block A',
          location: 'Oromia Region, West Shewa Zone',
          area: 25.5,
          plantationType: 'eucalyptus',
          plantingDate: new Date('2020-03-15'),
          expectedHarvestDate: new Date('2025-03-15'),
          soilType: 'clay_loam',
          irrigationSystem: 'drip',
          status: 'growing',
          notes: 'High-quality timber plantation for construction materials',
          createdAt: new Date(),
          updatedAt: new Date()
        },
        {
          id: uuidv4(),
          farmId: farms[1]?.id || farms[0].id,
          name: 'Fruit Tree Orchard',
          location: 'SNNPR, Sidama Zone',
          area: 12.0,
          plantationType: 'fruit_trees',
          plantingDate: new Date('2019-06-10'),
          expectedHarvestDate: new Date('2024-06-10'),
          soilType: 'sandy_loam',
          irrigationSystem: 'sprinkler',
          status: 'mature',
          notes: 'Mixed fruit orchard with avocado, mango, and citrus',
          createdAt: new Date(),
          updatedAt: new Date()
        },
        {
          id: uuidv4(),
          farmId: farms[2]?.id || farms[0].id,
          name: 'Bamboo Grove',
          location: 'Amhara Region, North Shewa Zone',
          area: 8.0,
          plantationType: 'bamboo',
          plantingDate: new Date('2021-08-20'),
          expectedHarvestDate: new Date('2024-08-20'),
          soilType: 'loam',
          irrigationSystem: 'flood',
          status: 'growing',
          notes: 'Fast-growing bamboo for construction and crafts',
          createdAt: new Date(),
          updatedAt: new Date()
        }
      ];

      await queryInterface.bulkInsert('Plantations', plantations);
      console.log(`✅ Seeded ${plantations.length} plantations`);

      // Get plantation IDs for tree associations
      const seededPlantations = await queryInterface.sequelize.query(
        'SELECT id FROM "Plantations" ORDER BY "createdAt" DESC LIMIT 3',
        { type: Sequelize.QueryTypes.SELECT }
      );

      // Seed Trees
      const trees = [
        {
          id: uuidv4(),
          plantationId: seededPlantations[0].id,
          species: 'Eucalyptus globulus',
          variety: 'Blue Gum',
          plantingDate: new Date('2020-03-15'),
          height: 8.5,
          diameter: 15.2,
          healthStatus: 'healthy',
          growthStage: 'juvenile',
          coordinates: JSON.stringify({ lat: 9.1450, lng: 38.7667 }),
          notes: 'Excellent growth rate, no pest issues',
          createdAt: new Date(),
          updatedAt: new Date()
        },
        {
          id: uuidv4(),
          plantationId: seededPlantations[0].id,
          species: 'Eucalyptus camaldulensis',
          variety: 'River Red Gum',
          plantingDate: new Date('2020-03-20'),
          height: 7.8,
          diameter: 12.8,
          healthStatus: 'healthy',
          growthStage: 'juvenile',
          coordinates: JSON.stringify({ lat: 9.1451, lng: 38.7668 }),
          notes: 'Good drought resistance',
          createdAt: new Date(),
          updatedAt: new Date()
        },
        {
          id: uuidv4(),
          plantationId: seededPlantations[1].id,
          species: 'Persea americana',
          variety: 'Hass Avocado',
          plantingDate: new Date('2019-06-10'),
          height: 4.2,
          diameter: 8.5,
          healthStatus: 'healthy',
          growthStage: 'mature',
          coordinates: JSON.stringify({ lat: 6.8283, lng: 38.4815 }),
          notes: 'First harvest expected next season',
          createdAt: new Date(),
          updatedAt: new Date()
        },
        {
          id: uuidv4(),
          plantationId: seededPlantations[1].id,
          species: 'Mangifera indica',
          variety: 'Tommy Atkins',
          plantingDate: new Date('2019-06-15'),
          height: 3.8,
          diameter: 7.2,
          healthStatus: 'healthy',
          growthStage: 'mature',
          coordinates: JSON.stringify({ lat: 6.8284, lng: 38.4816 }),
          notes: 'High-quality fruit production',
          createdAt: new Date(),
          updatedAt: new Date()
        },
        {
          id: uuidv4(),
          plantationId: seededPlantations[2].id,
          species: 'Bambusa oldhamii',
          variety: 'Giant Timber Bamboo',
          plantingDate: new Date('2021-08-20'),
          height: 6.0,
          diameter: 4.5,
          healthStatus: 'healthy',
          growthStage: 'juvenile',
          coordinates: JSON.stringify({ lat: 10.1632, lng: 39.2078 }),
          notes: 'Rapid growth, excellent for construction',
          createdAt: new Date(),
          updatedAt: new Date()
        }
      ];

      await queryInterface.bulkInsert('Trees', trees);
      console.log(`✅ Seeded ${trees.length} trees`);

      // Seed Forest Products
      const forestProducts = [
        {
          id: uuidv4(),
          plantationId: seededPlantations[0].id,
          productType: 'timber',
          species: 'Eucalyptus globulus',
          quantity: 150.0,
          unit: 'cubic_meters',
          quality: 'grade_a',
          harvestDate: new Date('2024-12-01'),
          price: 2500.0,
          status: 'harvested',
          buyer: 'Ethiopian Construction Company',
          notes: 'High-quality construction timber',
          createdAt: new Date(),
          updatedAt: new Date()
        },
        {
          id: uuidv4(),
          plantationId: seededPlantations[1].id,
          productType: 'fruits',
          species: 'Persea americana',
          quantity: 500.0,
          unit: 'kilograms',
          quality: 'premium',
          harvestDate: new Date('2024-11-15'),
          price: 45.0,
          status: 'sold',
          buyer: 'Addis Ababa Fruit Market',
          notes: 'Organic avocados, excellent quality',
          createdAt: new Date(),
          updatedAt: new Date()
        },
        {
          id: uuidv4(),
          plantationId: seededPlantations[1].id,
          productType: 'fruits',
          species: 'Mangifera indica',
          quantity: 800.0,
          unit: 'kilograms',
          quality: 'grade_a',
          harvestDate: new Date('2024-10-20'),
          price: 35.0,
          status: 'sold',
          buyer: 'Export Company Ltd',
          notes: 'Export quality mangoes',
          createdAt: new Date(),
          updatedAt: new Date()
        },
        {
          id: uuidv4(),
          plantationId: seededPlantations[2].id,
          productType: 'bamboo_poles',
          species: 'Bambusa oldhamii',
          quantity: 200.0,
          unit: 'pieces',
          quality: 'grade_b',
          harvestDate: new Date('2024-11-30'),
          price: 15.0,
          status: 'harvested',
          buyer: 'Local Construction',
          notes: 'Medium-sized poles for construction',
          createdAt: new Date(),
          updatedAt: new Date()
        }
      ];

      await queryInterface.bulkInsert('ForestProducts', forestProducts);
      console.log(`✅ Seeded ${forestProducts.length} forest products`);

      // Seed Environmental Alerts
      const environmentalAlerts = [
        {
          id: uuidv4(),
          plantationId: seededPlantations[0].id,
          alertType: 'drought_warning',
          severity: 'medium',
          title: 'Drought Conditions Detected',
          description: 'Below-average rainfall detected in the region. Consider irrigation adjustments.',
          location: 'Oromia Region, West Shewa Zone',
          coordinates: JSON.stringify({ lat: 9.1450, lng: 38.7667 }),
          detectedAt: new Date('2024-11-20'),
          status: 'active',
          recommendedActions: JSON.stringify([
            'Increase irrigation frequency',
            'Monitor soil moisture levels',
            'Consider drought-resistant species for future planting'
          ]),
          createdAt: new Date(),
          updatedAt: new Date()
        },
        {
          id: uuidv4(),
          plantationId: seededPlantations[1].id,
          alertType: 'pest_infestation',
          severity: 'high',
          title: 'Fruit Fly Infestation',
          description: 'Mediterranean fruit fly detected in fruit trees. Immediate action required.',
          location: 'SNNPR, Sidama Zone',
          coordinates: JSON.stringify({ lat: 6.8283, lng: 38.4815 }),
          detectedAt: new Date('2024-11-25'),
          status: 'active',
          recommendedActions: JSON.stringify([
            'Apply organic pest control measures',
            'Remove affected fruits immediately',
            'Set up pheromone traps',
            'Schedule regular monitoring'
          ]),
          createdAt: new Date(),
          updatedAt: new Date()
        },
        {
          id: uuidv4(),
          plantationId: seededPlantations[2].id,
          alertType: 'soil_erosion',
          severity: 'low',
          title: 'Minor Soil Erosion',
          description: 'Light soil erosion detected on slopes. Preventive measures recommended.',
          location: 'Amhara Region, North Shewa Zone',
          coordinates: JSON.stringify({ lat: 10.1632, lng: 39.2078 }),
          detectedAt: new Date('2024-11-28'),
          status: 'resolved',
          recommendedActions: JSON.stringify([
            'Plant ground cover vegetation',
            'Install erosion control measures',
            'Monitor slope stability'
          ]),
          createdAt: new Date(),
          updatedAt: new Date()
        }
      ];

      await queryInterface.bulkInsert('EnvironmentalAlerts', environmentalAlerts);
      console.log(`✅ Seeded ${environmentalAlerts.length} environmental alerts`);

      console.log('🌲 Forestry data seeding completed successfully!');
    } catch (error) {
      console.error('❌ Forestry data seeding failed:', error);
      throw error;
    }
  },

  async down(queryInterface, Sequelize) {
    try {
      console.log('🗑️  Removing Forestry data...');
      
      await queryInterface.bulkDelete('EnvironmentalAlerts', null, {});
      await queryInterface.bulkDelete('ForestProducts', null, {});
      await queryInterface.bulkDelete('Trees', null, {});
      await queryInterface.bulkDelete('Plantations', null, {});
      
      console.log('✅ Forestry data removed successfully!');
    } catch (error) {
      console.error('❌ Failed to remove Forestry data:', error);
      throw error;
    }
  }
};
