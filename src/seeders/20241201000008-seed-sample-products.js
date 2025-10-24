'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    // Get a farm ID for products
    const farm = await queryInterface.sequelize.query(
      'SELECT id FROM "Farms" LIMIT 1',
      {
        type: queryInterface.sequelize.QueryTypes.SELECT
      }
    );

    if (farm.length === 0) {
      console.log('No farms found, skipping product seeding');
      return;
    }

    const farmId = farm[0].id;

    // Get supervisor ID
    const supervisor = await queryInterface.sequelize.query(
      'SELECT id FROM "Supervisors" LIMIT 1',
      {
        type: queryInterface.sequelize.QueryTypes.SELECT
      }
    );

    const supervisorId = supervisor.length > 0 ? supervisor[0].id : null;

    const products = [
      {
        id: '550e8400-e29b-41d4-a716-446655440020',
        farmId: farmId,
        supervisorId: supervisorId,
        name: 'Fresh Tomatoes',
        category: 'crop',
        subcategory: 'vegetables',
        description: 'Fresh, organic tomatoes grown in the highlands of Ethiopia',
        quantity: 100,
        unit: 'kg',
        pricePerUnit: 25.00,
        minOrderQuantity: 5,
        maxOrderQuantity: 50,
        harvestDate: new Date(),
        expiryDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days
        qualityGrade: 'premium',
        organic: true,
        certified: true,
        certificationDetails: 'Organic certification from Ethiopian Organic Agriculture Movement',
        images: JSON.stringify(['tomato1.jpg', 'tomato2.jpg']),
        location: JSON.stringify({
          region: 'Oromia',
          zone: 'West Shewa',
          woreda: 'Ambo',
          kebele: 'Ambo Town'
        }),
        isAvailable: true,
        isActive: true,
        tags: JSON.stringify(['organic', 'fresh', 'vegetables', 'tomatoes']),
        specifications: JSON.stringify({
          color: 'red',
          size: 'medium',
          weight: '150-200g per piece'
        }),
        storageRequirements: 'Store in cool, dry place. Refrigerate for longer shelf life.',
        shippingInfo: JSON.stringify({
          deliveryTime: '1-2 days',
          shippingCost: 50,
          freeShippingThreshold: 500
        }),
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: '550e8400-e29b-41d4-a716-446655440021',
        farmId: farmId,
        supervisorId: supervisorId,
        name: 'Ethiopian Coffee Beans',
        category: 'crop',
        subcategory: 'coffee',
        description: 'Premium Ethiopian coffee beans, single origin from Sidamo region',
        quantity: 50,
        unit: 'kg',
        pricePerUnit: 180.00,
        minOrderQuantity: 1,
        maxOrderQuantity: 20,
        harvestDate: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000), // 30 days ago
        qualityGrade: 'premium',
        organic: true,
        certified: true,
        certificationDetails: 'Fair Trade and Organic certified',
        images: JSON.stringify(['coffee1.jpg', 'coffee2.jpg']),
        location: JSON.stringify({
          region: 'SNNPR',
          zone: 'Sidama',
          woreda: 'Hawassa',
          kebele: 'Hawassa Town'
        }),
        isAvailable: true,
        isActive: true,
        tags: JSON.stringify(['coffee', 'premium', 'organic', 'fair-trade']),
        specifications: JSON.stringify({
          origin: 'Sidamo',
          roast: 'medium',
          flavor: 'fruity, wine-like'
        }),
        storageRequirements: 'Store in airtight container in cool, dry place',
        shippingInfo: JSON.stringify({
          deliveryTime: '2-3 days',
          shippingCost: 100,
          freeShippingThreshold: 1000
        }),
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: '550e8400-e29b-41d4-a716-446655440022',
        farmId: farmId,
        supervisorId: supervisorId,
        name: 'Fresh Milk',
        category: 'livestock',
        subcategory: 'dairy',
        description: 'Fresh cow milk from grass-fed cattle',
        quantity: 200,
        unit: 'liters',
        pricePerUnit: 15.00,
        minOrderQuantity: 10,
        maxOrderQuantity: 100,
        harvestDate: new Date(),
        expiryDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000), // 3 days
        qualityGrade: 'standard',
        organic: false,
        certified: false,
        images: JSON.stringify(['milk1.jpg']),
        location: JSON.stringify({
          region: 'Amhara',
          zone: 'North Shewa',
          woreda: 'Debre Berhan',
          kebele: 'Debre Berhan Town'
        }),
        isAvailable: true,
        isActive: true,
        tags: JSON.stringify(['dairy', 'milk', 'fresh', 'livestock']),
        specifications: JSON.stringify({
          fatContent: '3.5%',
          temperature: '4°C',
          packaging: 'plastic bottles'
        }),
        storageRequirements: 'Keep refrigerated at 4°C or below',
        shippingInfo: JSON.stringify({
          deliveryTime: 'Same day',
          shippingCost: 30,
          freeShippingThreshold: 200
        }),
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: '550e8400-e29b-41d4-a716-446655440023',
        farmId: farmId,
        supervisorId: supervisorId,
        name: 'Tilapia Fish',
        category: 'fishery',
        subcategory: 'freshwater fish',
        description: 'Fresh tilapia fish from sustainable aquaculture',
        quantity: 30,
        unit: 'kg',
        pricePerUnit: 45.00,
        minOrderQuantity: 2,
        maxOrderQuantity: 15,
        harvestDate: new Date(),
        expiryDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000), // 2 days
        qualityGrade: 'standard',
        organic: false,
        certified: false,
        images: JSON.stringify(['tilapia1.jpg', 'tilapia2.jpg']),
        location: JSON.stringify({
          region: 'Oromia',
          zone: 'West Shewa',
          woreda: 'Ambo',
          kebele: 'Ambo Town'
        }),
        isAvailable: true,
        isActive: true,
        tags: JSON.stringify(['fish', 'tilapia', 'aquaculture', 'fresh']),
        specifications: JSON.stringify({
          size: '300-500g per fish',
          condition: 'fresh',
          packaging: 'ice-packed'
        }),
        storageRequirements: 'Keep on ice or refrigerated',
        shippingInfo: JSON.stringify({
          deliveryTime: 'Same day',
          shippingCost: 40,
          freeShippingThreshold: 300
        }),
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: '550e8400-e29b-41d4-a716-446655440024',
        farmId: farmId,
        supervisorId: supervisorId,
        name: 'Eucalyptus Timber',
        category: 'forestry',
        subcategory: 'timber',
        description: 'High-quality eucalyptus timber for construction and furniture',
        quantity: 100,
        unit: 'cubic meters',
        pricePerUnit: 2500.00,
        minOrderQuantity: 1,
        maxOrderQuantity: 20,
        harvestDate: new Date(Date.now() - 60 * 24 * 60 * 60 * 1000), // 60 days ago
        qualityGrade: 'premium',
        organic: true,
        certified: true,
        certificationDetails: 'FSC certified sustainable forestry',
        images: JSON.stringify(['timber1.jpg', 'timber2.jpg']),
        location: JSON.stringify({
          region: 'SNNPR',
          zone: 'Gurage',
          woreda: 'Wolkite',
          kebele: 'Wolkite Town'
        }),
        isAvailable: true,
        isActive: true,
        tags: JSON.stringify(['timber', 'eucalyptus', 'construction', 'furniture']),
        specifications: JSON.stringify({
          species: 'Eucalyptus globulus',
          length: '2.4m',
          diameter: '15-25cm',
          moisture: '12-15%'
        }),
        storageRequirements: 'Store in dry, well-ventilated area',
        shippingInfo: JSON.stringify({
          deliveryTime: '3-5 days',
          shippingCost: 500,
          freeShippingThreshold: 5000
        }),
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ];

    await queryInterface.bulkInsert('Products', products, {});
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('Products', null, {});
  }
};
