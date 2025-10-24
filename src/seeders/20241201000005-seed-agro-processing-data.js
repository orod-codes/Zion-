'use strict';

const { v4: uuidv4 } = require('uuid');

module.exports = {
  async up(queryInterface, Sequelize) {
    try {
      console.log('🏭 Seeding Agro-Processing data...');

      // Get existing farms for associations
      const farms = await queryInterface.sequelize.query(
        'SELECT id FROM "Farms" LIMIT 3',
        { type: Sequelize.QueryTypes.SELECT }
      );

      if (farms.length === 0) {
        console.log('⚠️  No farms found. Skipping agro-processing data seeding.');
        return;
      }

      // Seed Processing Facilities
      const processingFacilities = [
        {
          id: uuidv4(),
          farmId: farms[0].id,
          name: 'Ethiopian Coffee Processing Plant',
          facilityType: 'coffee_processing',
          location: 'Oromia Region, Jimma Zone',
          capacity: 5000.0,
          capacityUnit: 'kg_per_day',
          status: 'operational',
          equipment: JSON.stringify([
            'Coffee pulping machine',
            'Fermentation tanks',
            'Drying beds',
            'Hulling machine',
            'Grading equipment'
          ]),
          certifications: JSON.stringify(['Organic', 'Fair Trade', 'UTZ']),
          contactInfo: JSON.stringify({
            phone: '+251-911-234-567',
            email: 'coffee@ethiopianfarms.com',
            address: 'Jimma, Oromia Region, Ethiopia'
          }),
          notes: 'State-of-the-art coffee processing facility',
          createdAt: new Date(),
          updatedAt: new Date()
        },
        {
          id: uuidv4(),
          farmId: farms[1]?.id || farms[0].id,
          name: 'Grain Milling Center',
          facilityType: 'grain_processing',
          location: 'Amhara Region, North Shewa Zone',
          capacity: 2000.0,
          capacityUnit: 'kg_per_day',
          status: 'operational',
          equipment: JSON.stringify([
            'Grain cleaning machine',
            'Milling equipment',
            'Packaging machine',
            'Quality control lab',
            'Storage silos'
          ]),
          certifications: JSON.stringify(['ISO 22000', 'HACCP']),
          contactInfo: JSON.stringify({
            phone: '+251-912-345-678',
            email: 'grain@ethiopianfarms.com',
            address: 'Debre Berhan, Amhara Region, Ethiopia'
          }),
          notes: 'Modern grain processing and packaging facility',
          createdAt: new Date(),
          updatedAt: new Date()
        },
        {
          id: uuidv4(),
          farmId: farms[2]?.id || farms[0].id,
          name: 'Dairy Processing Unit',
          facilityType: 'dairy_processing',
          location: 'SNNPR, Sidama Zone',
          capacity: 1000.0,
          capacityUnit: 'liters_per_day',
          status: 'operational',
          equipment: JSON.stringify([
            'Milk pasteurizer',
            'Cheese making equipment',
            'Yogurt production line',
            'Packaging machine',
            'Cold storage units'
          ]),
          certifications: JSON.stringify(['ISO 22000', 'Organic']),
          contactInfo: JSON.stringify({
            phone: '+251-913-456-789',
            email: 'dairy@ethiopianfarms.com',
            address: 'Hawassa, SNNPR, Ethiopia'
          }),
          notes: 'Small-scale dairy processing for local markets',
          createdAt: new Date(),
          updatedAt: new Date()
        }
      ];

      await queryInterface.bulkInsert('ProcessingFacilities', processingFacilities);
      console.log(`✅ Seeded ${processingFacilities.length} processing facilities`);

      // Get facility IDs for raw material associations
      const seededFacilities = await queryInterface.sequelize.query(
        'SELECT id FROM "ProcessingFacilities" ORDER BY "createdAt" DESC LIMIT 3',
        { type: Sequelize.QueryTypes.SELECT }
      );

      // Seed Raw Materials
      const rawMaterials = [
        {
          id: uuidv4(),
          facilityId: seededFacilities[0].id,
          materialType: 'coffee_cherries',
          supplier: 'Local Coffee Farmers Cooperative',
          quantity: 2000.0,
          unit: 'kg',
          quality: 'grade_a',
          purchasePrice: 25.0,
          receivedDate: new Date('2024-11-20'),
          expiryDate: new Date('2024-12-20'),
          storageConditions: JSON.stringify({
            temperature: '15-20°C',
            humidity: '60-70%',
            storage: 'ventilated_warehouse'
          }),
          status: 'received',
          notes: 'High-quality Arabica coffee cherries',
          createdAt: new Date(),
          updatedAt: new Date()
        },
        {
          id: uuidv4(),
          facilityId: seededFacilities[0].id,
          materialType: 'coffee_cherries',
          supplier: 'Smallholder Farmers Group',
          quantity: 1500.0,
          unit: 'kg',
          quality: 'grade_b',
          purchasePrice: 22.0,
          receivedDate: new Date('2024-11-22'),
          expiryDate: new Date('2024-12-22'),
          storageConditions: JSON.stringify({
            temperature: '15-20°C',
            humidity: '60-70%',
            storage: 'ventilated_warehouse'
          }),
          status: 'received',
          notes: 'Good quality coffee cherries from smallholders',
          createdAt: new Date(),
          updatedAt: new Date()
        },
        {
          id: uuidv4(),
          facilityId: seededFacilities[1].id,
          materialType: 'wheat',
          supplier: 'Amhara Farmers Union',
          quantity: 5000.0,
          unit: 'kg',
          quality: 'grade_a',
          purchasePrice: 18.0,
          receivedDate: new Date('2024-11-18'),
          expiryDate: new Date('2025-05-18'),
          storageConditions: JSON.stringify({
            temperature: '10-15°C',
            humidity: '50-60%',
            storage: 'grain_silo'
          }),
          status: 'received',
          notes: 'Premium quality wheat for flour production',
          createdAt: new Date(),
          updatedAt: new Date()
        },
        {
          id: uuidv4(),
          facilityId: seededFacilities[1].id,
          materialType: 'teff',
          supplier: 'Local Teff Producers',
          quantity: 3000.0,
          unit: 'kg',
          quality: 'grade_a',
          purchasePrice: 35.0,
          receivedDate: new Date('2024-11-25'),
          expiryDate: new Date('2025-05-25'),
          storageConditions: JSON.stringify({
            temperature: '10-15°C',
            humidity: '50-60%',
            storage: 'grain_silo'
          }),
          status: 'received',
          notes: 'High-quality teff for injera flour',
          createdAt: new Date(),
          updatedAt: new Date()
        },
        {
          id: uuidv4(),
          facilityId: seededFacilities[2].id,
          materialType: 'fresh_milk',
          supplier: 'Local Dairy Farmers',
          quantity: 800.0,
          unit: 'liters',
          quality: 'grade_a',
          purchasePrice: 12.0,
          receivedDate: new Date('2024-12-01'),
          expiryDate: new Date('2024-12-03'),
          storageConditions: JSON.stringify({
            temperature: '2-4°C',
            humidity: '80-90%',
            storage: 'refrigerated_tank'
          }),
          status: 'received',
          notes: 'Fresh milk from local dairy farmers',
          createdAt: new Date(),
          updatedAt: new Date()
        }
      ];

      await queryInterface.bulkInsert('RawMaterials', rawMaterials);
      console.log(`✅ Seeded ${rawMaterials.length} raw materials`);

      // Seed Production Batches
      const productionBatches = [
        {
          id: uuidv4(),
          facilityId: seededFacilities[0].id,
          batchNumber: 'COFFEE-2024-001',
          productType: 'green_coffee_beans',
          startDate: new Date('2024-11-20'),
          endDate: new Date('2024-11-25'),
          plannedQuantity: 1500.0,
          actualQuantity: 1480.0,
          unit: 'kg',
          status: 'completed',
          qualityGrade: 'grade_a',
          processingMethod: 'washed',
          notes: 'High-quality washed coffee beans',
          createdAt: new Date(),
          updatedAt: new Date()
        },
        {
          id: uuidv4(),
          facilityId: seededFacilities[0].id,
          batchNumber: 'COFFEE-2024-002',
          productType: 'green_coffee_beans',
          startDate: new Date('2024-11-22'),
          endDate: new Date('2024-11-27'),
          plannedQuantity: 1200.0,
          actualQuantity: 0.0,
          unit: 'kg',
          status: 'in_progress',
          qualityGrade: 'grade_b',
          processingMethod: 'natural',
          notes: 'Natural processed coffee beans in progress',
          createdAt: new Date(),
          updatedAt: new Date()
        },
        {
          id: uuidv4(),
          facilityId: seededFacilities[1].id,
          batchNumber: 'FLOUR-2024-001',
          productType: 'wheat_flour',
          startDate: new Date('2024-11-18'),
          endDate: new Date('2024-11-20'),
          plannedQuantity: 4000.0,
          actualQuantity: 3950.0,
          unit: 'kg',
          status: 'completed',
          qualityGrade: 'grade_a',
          processingMethod: 'milling',
          notes: 'Premium wheat flour for baking',
          createdAt: new Date(),
          updatedAt: new Date()
        },
        {
          id: uuidv4(),
          facilityId: seededFacilities[1].id,
          batchNumber: 'TEFF-2024-001',
          productType: 'teff_flour',
          startDate: new Date('2024-11-25'),
          endDate: new Date('2024-11-27'),
          plannedQuantity: 2500.0,
          actualQuantity: 0.0,
          unit: 'kg',
          status: 'in_progress',
          qualityGrade: 'grade_a',
          processingMethod: 'milling',
          notes: 'Teff flour for injera production',
          createdAt: new Date(),
          updatedAt: new Date()
        },
        {
          id: uuidv4(),
          facilityId: seededFacilities[2].id,
          batchNumber: 'DAIRY-2024-001',
          productType: 'yogurt',
          startDate: new Date('2024-12-01'),
          endDate: new Date('2024-12-02'),
          plannedQuantity: 600.0,
          actualQuantity: 0.0,
          unit: 'liters',
          status: 'in_progress',
          qualityGrade: 'grade_a',
          processingMethod: 'fermentation',
          notes: 'Natural yogurt production',
          createdAt: new Date(),
          updatedAt: new Date()
        }
      ];

      await queryInterface.bulkInsert('ProductionBatches', productionBatches);
      console.log(`✅ Seeded ${productionBatches.length} production batches`);

      // Seed Quality Checks
      const qualityChecks = [
        {
          id: uuidv4(),
          batchId: (await queryInterface.sequelize.query(
            'SELECT id FROM "ProductionBatches" WHERE "batchNumber" = \'COFFEE-2024-001\'',
            { type: Sequelize.QueryTypes.SELECT }
          ))[0].id,
          checkType: 'moisture_content',
          testDate: new Date('2024-11-25'),
          result: 11.5,
          unit: 'percentage',
          standard: 12.0,
          status: 'passed',
          testedBy: 'Quality Control Lab',
          notes: 'Moisture content within acceptable range',
          createdAt: new Date(),
          updatedAt: new Date()
        },
        {
          id: uuidv4(),
          batchId: (await queryInterface.sequelize.query(
            'SELECT id FROM "ProductionBatches" WHERE "batchNumber" = 'COFFEE-2024-001'',
            { type: Sequelize.QueryTypes.SELECT }
          ))[0].id,
          checkType: 'bean_size',
          testDate: new Date('2024-11-25'),
          result: 7.2,
          unit: 'mm',
          standard: 7.0,
          status: 'passed',
          testedBy: 'Quality Control Lab',
          notes: 'Bean size meets premium grade requirements',
          createdAt: new Date(),
          updatedAt: new Date()
        },
        {
          id: uuidv4(),
          batchId: (await queryInterface.sequelize.query(
            'SELECT id FROM "ProductionBatches" WHERE "batchNumber" = \'FLOUR-2024-001\'',
            { type: Sequelize.QueryTypes.SELECT }
          ))[0].id,
          checkType: 'protein_content',
          testDate: new Date('2024-11-20'),
          result: 12.8,
          unit: 'percentage',
          standard: 12.0,
          status: 'passed',
          testedBy: 'Quality Control Lab',
          notes: 'High protein content for bread making',
          createdAt: new Date(),
          updatedAt: new Date()
        },
        {
          id: uuidv4(),
          batchId: (await queryInterface.sequelize.query(
            'SELECT id FROM "ProductionBatches" WHERE "batchNumber" = \'FLOUR-2024-001\'',
            { type: Sequelize.QueryTypes.SELECT }
          ))[0].id,
          checkType: 'ash_content',
          testDate: new Date('2024-11-20'),
          result: 0.45,
          unit: 'percentage',
          standard: 0.50,
          status: 'passed',
          testedBy: 'Quality Control Lab',
          notes: 'Low ash content indicates good milling quality',
          createdAt: new Date(),
          updatedAt: new Date()
        },
        {
          id: uuidv4(),
          batchId: (await queryInterface.sequelize.query(
            'SELECT id FROM "ProductionBatches" WHERE "batchNumber" = \'DAIRY-2024-001\'',
            { type: Sequelize.QueryTypes.SELECT }
          ))[0].id,
          checkType: 'ph_level',
          testDate: new Date('2024-12-01'),
          result: 4.2,
          unit: 'ph',
          standard: 4.0,
          status: 'passed',
          testedBy: 'Quality Control Lab',
          notes: 'Optimal pH for yogurt fermentation',
          createdAt: new Date(),
          updatedAt: new Date()
        }
      ];

      await queryInterface.bulkInsert('QualityChecks', qualityChecks);
      console.log(`✅ Seeded ${qualityChecks.length} quality checks`);

      console.log('🏭 Agro-Processing data seeding completed successfully!');
    } catch (error) {
      console.error('❌ Agro-Processing data seeding failed:', error);
      throw error;
    }
  },

  async down(queryInterface, Sequelize) {
    try {
      console.log('🗑️  Removing Agro-Processing data...');
      
      await queryInterface.bulkDelete('QualityChecks', null, {});
      await queryInterface.bulkDelete('ProductionBatches', null, {});
      await queryInterface.bulkDelete('RawMaterials', null, {});
      await queryInterface.bulkDelete('ProcessingFacilities', null, {});
      
      console.log('✅ Agro-Processing data removed successfully!');
    } catch (error) {
      console.error('❌ Failed to remove Agro-Processing data:', error);
      throw error;
    }
  }
};
