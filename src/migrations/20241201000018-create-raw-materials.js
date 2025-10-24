'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('RawMaterials', {
      id: {
        type: Sequelize.UUID,
        defaultValue: Sequelize.UUIDV4,
        primaryKey: true
      },
      processingFacilityId: {
        type: Sequelize.UUID,
        allowNull: false,
        references: {
          model: 'ProcessingFacilities',
          key: 'id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
      },
      materialType: {
        type: Sequelize.ENUM('crop', 'livestock', 'fish', 'forest_product', 'dairy', 'grain', 'fruit', 'vegetable', 'spice', 'other'),
        allowNull: false
      },
      materialName: {
        type: Sequelize.STRING(100),
        allowNull: false
      },
      localName: {
        type: Sequelize.STRING(100),
        allowNull: true,
        comment: 'Local name in Amharic, Oromo, etc.'
      },
      source: {
        type: Sequelize.ENUM('own_farm', 'local_supplier', 'imported', 'cooperative', 'market'),
        allowNull: false
      },
      supplierName: {
        type: Sequelize.STRING(200),
        allowNull: true
      },
      supplierContact: {
        type: Sequelize.STRING(100),
        allowNull: true
      },
      purchaseDate: {
        type: Sequelize.DATE,
        allowNull: false
      },
      quantity: {
        type: Sequelize.DECIMAL(10, 3),
        allowNull: false,
        comment: 'Quantity purchased'
      },
      unit: {
        type: Sequelize.ENUM('kg', 'tons', 'liters', 'pieces', 'bags', 'crates'),
        allowNull: false
      },
      unitPrice: {
        type: Sequelize.DECIMAL(10, 2),
        allowNull: true,
        comment: 'Price per unit in ETB'
      },
      totalCost: {
        type: Sequelize.DECIMAL(12, 2),
        allowNull: true,
        comment: 'Total cost in ETB'
      },
      quality: {
        type: Sequelize.ENUM('premium', 'good', 'fair', 'poor'),
        allowNull: true
      },
      moistureContent: {
        type: Sequelize.DECIMAL(5, 2),
        allowNull: true,
        comment: 'Moisture content percentage'
      },
      proteinContent: {
        type: Sequelize.DECIMAL(5, 2),
        allowNull: true,
        comment: 'Protein content percentage'
      },
      fatContent: {
        type: Sequelize.DECIMAL(5, 2),
        allowNull: true,
        comment: 'Fat content percentage'
      },
      fiberContent: {
        type: Sequelize.DECIMAL(5, 2),
        allowNull: true,
        comment: 'Fiber content percentage'
      },
      shelfLife: {
        type: Sequelize.INTEGER,
        allowNull: true,
        comment: 'Shelf life in days'
      },
      storageCondition: {
        type: Sequelize.ENUM('room_temperature', 'refrigerated', 'frozen', 'dried', 'vacuum_sealed'),
        allowNull: true
      },
      storageLocation: {
        type: Sequelize.STRING(100),
        allowNull: true
      },
      batchNumber: {
        type: Sequelize.STRING(50),
        allowNull: true
      },
      certification: {
        type: Sequelize.ENUM('organic', 'conventional', 'gmo_free', 'halal', 'kosher', 'none'),
        defaultValue: 'conventional'
      },
      contaminationCheck: {
        type: Sequelize.BOOLEAN,
        defaultValue: false
      },
      contaminationResults: {
        type: Sequelize.TEXT,
        allowNull: true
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
    await queryInterface.addIndex('RawMaterials', ['processingFacilityId']);
    await queryInterface.addIndex('RawMaterials', ['materialType']);
    await queryInterface.addIndex('RawMaterials', ['source']);
    await queryInterface.addIndex('RawMaterials', ['purchaseDate']);
    await queryInterface.addIndex('RawMaterials', ['quality']);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('RawMaterials');
  }
};
