'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('ProductionBatches', {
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
      batchNumber: {
        type: Sequelize.STRING(50),
        allowNull: false,
        unique: true
      },
      productName: {
        type: Sequelize.STRING(100),
        allowNull: false
      },
      productType: {
        type: Sequelize.ENUM('food', 'beverage', 'textile', 'biofuel', 'fertilizer', 'feed', 'cosmetic', 'pharmaceutical', 'other'),
        allowNull: false
      },
      productionDate: {
        type: Sequelize.DATE,
        allowNull: false
      },
      startTime: {
        type: Sequelize.TIME,
        allowNull: true
      },
      endTime: {
        type: Sequelize.TIME,
        allowNull: true
      },
      productionDuration: {
        type: Sequelize.INTEGER,
        allowNull: true,
        comment: 'Production duration in minutes'
      },
      rawMaterialsUsed: {
        type: Sequelize.JSON,
        allowNull: true,
        comment: 'Array of raw materials with quantities'
      },
      totalRawMaterialCost: {
        type: Sequelize.DECIMAL(12, 2),
        allowNull: true,
        comment: 'Total cost of raw materials in ETB'
      },
      outputQuantity: {
        type: Sequelize.DECIMAL(10, 3),
        allowNull: false,
        comment: 'Quantity of finished product'
      },
      outputUnit: {
        type: Sequelize.ENUM('kg', 'tons', 'liters', 'pieces', 'bags', 'bottles', 'crates'),
        allowNull: false
      },
      expectedOutput: {
        type: Sequelize.DECIMAL(10, 3),
        allowNull: true,
        comment: 'Expected output quantity'
      },
      efficiency: {
        type: Sequelize.DECIMAL(5, 2),
        allowNull: true,
        comment: 'Production efficiency percentage'
      },
      qualityGrade: {
        type: Sequelize.ENUM('premium', 'grade_a', 'grade_b', 'grade_c', 'reject'),
        allowNull: true
      },
      qualityTests: {
        type: Sequelize.JSON,
        allowNull: true,
        comment: 'Quality test results'
      },
      packagingType: {
        type: Sequelize.STRING(100),
        allowNull: true
      },
      packagingQuantity: {
        type: Sequelize.INTEGER,
        allowNull: true,
        comment: 'Number of packages'
      },
      packagingCost: {
        type: Sequelize.DECIMAL(10, 2),
        allowNull: true,
        comment: 'Packaging cost in ETB'
      },
      laborCost: {
        type: Sequelize.DECIMAL(10, 2),
        allowNull: true,
        comment: 'Labor cost in ETB'
      },
      energyCost: {
        type: Sequelize.DECIMAL(10, 2),
        allowNull: true,
        comment: 'Energy cost in ETB'
      },
      totalProductionCost: {
        type: Sequelize.DECIMAL(12, 2),
        allowNull: true,
        comment: 'Total production cost in ETB'
      },
      unitProductionCost: {
        type: Sequelize.DECIMAL(10, 2),
        allowNull: true,
        comment: 'Cost per unit in ETB'
      },
      wasteGenerated: {
        type: Sequelize.DECIMAL(8, 3),
        allowNull: true,
        comment: 'Waste generated in kg'
      },
      wasteDisposalMethod: {
        type: Sequelize.ENUM('composting', 'biogas', 'recycling', 'disposal', 'reuse'),
        allowNull: true
      },
      wasteDisposalCost: {
        type: Sequelize.DECIMAL(10, 2),
        allowNull: true,
        comment: 'Waste disposal cost in ETB'
      },
      status: {
        type: Sequelize.ENUM('planning', 'in_progress', 'completed', 'quality_check', 'packaged', 'shipped'),
        defaultValue: 'planning'
      },
      supervisor: {
        type: Sequelize.STRING(100),
        allowNull: true,
        comment: 'Production supervisor name'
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
    await queryInterface.addIndex('ProductionBatches', ['processingFacilityId']);
    await queryInterface.addIndex('ProductionBatches', ['batchNumber']);
    await queryInterface.addIndex('ProductionBatches', ['productType']);
    await queryInterface.addIndex('ProductionBatches', ['productionDate']);
    await queryInterface.addIndex('ProductionBatches', ['status']);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('ProductionBatches');
  }
};
