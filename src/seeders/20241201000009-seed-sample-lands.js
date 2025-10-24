'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    // Get a farm ID for lands
    const farm = await queryInterface.sequelize.query(
      'SELECT id FROM "Farms" LIMIT 1',
      {
        type: queryInterface.sequelize.QueryTypes.SELECT
      }
    );

    if (farm.length === 0) {
      console.log('No farms found, skipping land seeding');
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

    const lands = [
      {
        id: '550e8400-e29b-41d4-a716-446655440030',
        farmId: farmId,
        supervisorId: supervisorId,
        title: 'Agricultural Land for Rent - West Shewa',
        description: 'Prime agricultural land suitable for crop cultivation. Well-irrigated with access to main road.',
        landType: 'agricultural',
        size: 5.0,
        unit: 'hectares',
        soilType: 'loamy',
        soilQuality: 'good',
        waterAvailability: 'sufficient',
        irrigation: true,
        irrigationType: 'drip',
        accessRoad: true,
        electricity: true,
        listingType: 'rental',
        rentalPricePerMonth: 5000.00,
        minimumRentalPeriod: 12,
        maximumRentalPeriod: 60,
        location: JSON.stringify({
          region: 'Oromia',
          zone: 'West Shewa',
          woreda: 'Ambo',
          kebele: 'Ambo Town',
          coordinates: {
            latitude: 8.9833,
            longitude: 37.8500
          }
        }),
        boundaries: JSON.stringify({
          north: { lat: 8.9900, lng: 37.8500 },
          south: { lat: 8.9800, lng: 37.8500 },
          east: { lat: 8.9833, lng: 37.8600 },
          west: { lat: 8.9833, lng: 37.8400 }
        }),
        images: JSON.stringify(['land1.jpg', 'land2.jpg', 'land3.jpg']),
        documents: JSON.stringify({
          titleDeed: 'title_deed_001.pdf',
          surveyMap: 'survey_map_001.pdf'
        }),
        restrictions: 'No industrial use allowed. Must maintain soil conservation practices.',
        features: JSON.stringify({
          irrigation: 'Drip irrigation system',
          access: 'Gravel road access',
          utilities: 'Electricity available',
          water: 'Borehole with pump'
        }),
        isAvailable: true,
        isActive: true,
        isVerified: true,
        verificationDate: new Date(),
        verificationNotes: 'Land verified by agricultural extension officer',
        tags: JSON.stringify(['agricultural', 'irrigated', 'road-access', 'electricity']),
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: '550e8400-e29b-41d4-a716-446655440031',
        farmId: farmId,
        supervisorId: supervisorId,
        title: 'Pasture Land for Sale - North Shewa',
        description: 'Extensive pasture land ideal for livestock grazing. Natural water sources available.',
        landType: 'pasture',
        size: 15.0,
        unit: 'hectares',
        soilType: 'sandy loam',
        soilQuality: 'fair',
        waterAvailability: 'sufficient',
        irrigation: false,
        accessRoad: true,
        electricity: false,
        listingType: 'sale',
        pricePerHectare: 150000.00,
        totalPrice: 2250000.00,
        location: JSON.stringify({
          region: 'Amhara',
          zone: 'North Shewa',
          woreda: 'Debre Berhan',
          kebele: 'Debre Berhan Town',
          coordinates: {
            latitude: 9.6833,
            longitude: 39.5333
          }
        }),
        boundaries: JSON.stringify({
          north: { lat: 9.6900, lng: 39.5333 },
          south: { lat: 9.6800, lng: 39.5333 },
          east: { lat: 9.6833, lng: 39.5500 },
          west: { lat: 9.6833, lng: 39.5200 }
        }),
        images: JSON.stringify(['pasture1.jpg', 'pasture2.jpg']),
        documents: JSON.stringify({
          titleDeed: 'title_deed_002.pdf',
          surveyMap: 'survey_map_002.pdf'
        }),
        restrictions: 'Suitable for livestock grazing only. No crop cultivation allowed.',
        features: JSON.stringify({
          water: 'Natural springs',
          access: 'Dirt road access',
          vegetation: 'Natural grass and shrubs'
        }),
        isAvailable: true,
        isActive: true,
        isVerified: true,
        verificationDate: new Date(),
        verificationNotes: 'Land verified by livestock extension officer',
        tags: JSON.stringify(['pasture', 'livestock', 'natural-water', 'grazing']),
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: '550e8400-e29b-41d4-a716-446655440032',
        farmId: farmId,
        supervisorId: supervisorId,
        title: 'Forest Land for Investment - Gurage',
        description: 'Forest land available for sustainable forestry investment. Existing eucalyptus plantation.',
        landType: 'forest',
        size: 20.0,
        unit: 'hectares',
        soilType: 'clay loam',
        soilQuality: 'good',
        waterAvailability: 'abundant',
        irrigation: false,
        accessRoad: true,
        electricity: false,
        listingType: 'investment',
        investmentAmount: 500000.00,
        expectedROI: 15.0,
        location: JSON.stringify({
          region: 'SNNPR',
          zone: 'Gurage',
          woreda: 'Wolkite',
          kebele: 'Wolkite Town',
          coordinates: {
            latitude: 8.3000,
            longitude: 37.7833
          }
        }),
        boundaries: JSON.stringify({
          north: { lat: 8.3100, lng: 37.7833 },
          south: { lat: 8.2900, lng: 37.7833 },
          east: { lat: 8.3000, lng: 37.8000 },
          west: { lat: 8.3000, lng: 37.7700 }
        }),
        images: JSON.stringify(['forest1.jpg', 'forest2.jpg', 'forest3.jpg']),
        documents: JSON.stringify({
          titleDeed: 'title_deed_003.pdf',
          surveyMap: 'survey_map_003.pdf',
          forestPermit: 'forest_permit_001.pdf'
        }),
        restrictions: 'Must follow sustainable forestry practices. No clear-cutting allowed.',
        features: JSON.stringify({
          trees: 'Existing eucalyptus plantation',
          water: 'Stream running through property',
          access: 'Gravel road access',
          wildlife: 'Protected area for wildlife'
        }),
        isAvailable: true,
        isActive: true,
        isVerified: true,
        verificationDate: new Date(),
        verificationNotes: 'Land verified by forestry department',
        tags: JSON.stringify(['forest', 'investment', 'eucalyptus', 'sustainable']),
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: '550e8400-e29b-41d4-a716-446655440033',
        farmId: farmId,
        supervisorId: supervisorId,
        title: 'Mixed-Use Land for Partnership - Sidama',
        description: 'Versatile land suitable for both agriculture and livestock. Perfect for integrated farming.',
        landType: 'mixed_use',
        size: 8.0,
        unit: 'hectares',
        soilType: 'loamy',
        soilQuality: 'excellent',
        waterAvailability: 'abundant',
        irrigation: true,
        irrigationType: 'sprinkler',
        accessRoad: true,
        electricity: true,
        listingType: 'partnership',
        pricePerHectare: 200000.00,
        totalPrice: 1600000.00,
        location: JSON.stringify({
          region: 'SNNPR',
          zone: 'Sidama',
          woreda: 'Hawassa',
          kebele: 'Hawassa Town',
          coordinates: {
            latitude: 7.0500,
            longitude: 38.4667
          }
        }),
        boundaries: JSON.stringify({
          north: { lat: 7.0600, lng: 38.4667 },
          south: { lat: 7.0400, lng: 38.4667 },
          east: { lat: 7.0500, lng: 38.4800 },
          west: { lat: 7.0500, lng: 38.4500 }
        }),
        images: JSON.stringify(['mixed1.jpg', 'mixed2.jpg']),
        documents: JSON.stringify({
          titleDeed: 'title_deed_004.pdf',
          surveyMap: 'survey_map_004.pdf'
        }),
        restrictions: 'Must maintain sustainable farming practices. Partnership agreement required.',
        features: JSON.stringify({
          irrigation: 'Sprinkler irrigation system',
          access: 'Paved road access',
          utilities: 'Electricity and water available',
          buildings: 'Storage shed included'
        }),
        isAvailable: true,
        isActive: true,
        isVerified: true,
        verificationDate: new Date(),
        verificationNotes: 'Land verified by agricultural extension officer',
        tags: JSON.stringify(['mixed-use', 'partnership', 'irrigated', 'utilities']),
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ];

    await queryInterface.bulkInsert('Lands', lands, {});
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('Lands', null, {});
  }
};
