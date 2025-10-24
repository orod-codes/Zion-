'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('ForestProducts', {
      id: {
        type: Sequelize.UUID,
        defaultValue: Sequelize.UUIDV4,
        primaryKey: true
      },
      treeId: {
        type: Sequelize.UUID,
        allowNull: true,
        references: {
          model: 'Trees',
          key: 'id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'SET NULL'
      },
      plantationId: {
        type: Sequelize.UUID,
        allowNull: true,
        references: {
          model: 'Plantations',
          key: 'id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'SET NULL'
      },
      productType: {
        type: Sequelize.ENUM('timber', 'firewood', 'charcoal', 'fruits', 'nuts', 'seeds', 'leaves', 'bark', 'resin', 'honey', 'mushrooms', 'medicinal'),
        allowNull: false
      },
      productName: {
        type: Sequelize.STRING(100),
        allowNull: false
      },
      localName: {
        type: Sequelize.STRING(100),
        allowNull: true,
        comment: 'Local name in Amharic, Oromo, etc.'
      },
      harvestDate: {
        type: Sequelize.DATE,
        allowNull: false
      },
      quantity: {
        type: Sequelize.DECIMAL(10, 3),
        allowNull: false,
        comment: 'Quantity harvested'
      },
      unit: {
        type: Sequelize.ENUM('kg', 'tons', 'pieces', 'bundles', 'cubic_meters', 'liters', 'bags'),
        allowNull: false
      },
      quality: {
        type: Sequelize.ENUM('premium', 'good', 'fair', 'poor'),
        allowNull: true
      },
      grade: {
        type: Sequelize.STRING(50),
        allowNull: true,
        comment: 'Product grade classification'
      },
      moistureContent: {
        type: Sequelize.DECIMAL(5, 2),
        allowNull: true,
        comment: 'Moisture content percentage'
      },
      processingMethod: {
        type: Sequelize.ENUM('raw', 'dried', 'processed', 'refined', 'packaged'),
        allowNull: true
      },
      storageMethod: {
        type: Sequelize.ENUM('fresh', 'dried', 'frozen', 'canned', 'preserved'),
        allowNull: true
      },
      shelfLife: {
        type: Sequelize.INTEGER,
        allowNull: true,
        comment: 'Shelf life in days'
      },
      marketPrice: {
        type: Sequelize.DECIMAL(10, 2),
        allowNull: true,
        comment: 'Market price per unit in ETB'
      },
      totalValue: {
        type: Sequelize.DECIMAL(12, 2),
        allowNull: true,
        comment: 'Total value in ETB'
      },
      destination: {
        type: Sequelize.ENUM('local_market', 'export', 'processing', 'consumption', 'storage'),
        allowNull: true
      },
      buyer: {
        type: Sequelize.STRING(200),
        allowNull: true,
        comment: 'Buyer information'
      },
      certification: {
        type: Sequelize.ENUM('organic', 'sustainable', 'fsc', 'none'),
        defaultValue: 'none'
      },
      carbonFootprint: {
        type: Sequelize.DECIMAL(8, 2),
        allowNull: true,
        comment: 'Carbon footprint in kg CO2'
      },
      sustainabilityScore: {
        type: Sequelize.DECIMAL(5, 2),
        allowNull: true,
        comment: 'Sustainability score (0-100)'
      },
      notes: {
        type: Sequelize.TEXT,
        allowNull: true
      },
      isActive: {
        type: Sequelize.BOOLEAN,
        defaultValue: true
      },
      createdAt: {
        allowNull: false,
        type: Sequelize.DATE
      },
      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE
      }
    });

    // Add indexes
    await queryInterface.addIndex('ForestProducts', ['treeId']);
    await queryInterface.addIndex('ForestProducts', ['plantationId']);
    await queryInterface.addIndex('ForestProducts', ['productType']);
    await queryInterface.addIndex('ForestProducts', ['harvestDate']);
    await queryInterface.addIndex('ForestProducts', ['quality']);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('ForestProducts');
  }
};
