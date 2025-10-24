'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('CropCycles', {
      id: {
        type: Sequelize.UUID,
        defaultValue: Sequelize.UUIDV4,
        primaryKey: true
      },
      farmId: {
        type: Sequelize.UUID,
        allowNull: false,
        references: {
          model: 'Farms',
          key: 'id'
        }
      },
      cropId: {
        type: Sequelize.UUID,
        allowNull: false,
        references: {
          model: 'Crops',
          key: 'id'
        }
      },
      cycleName: {
        type: Sequelize.STRING(200),
        allowNull: false
      },
      season: {
        type: Sequelize.ENUM('belg', 'meher', 'year_round'),
        allowNull: false
      },
      year: {
        type: Sequelize.INTEGER,
        allowNull: false
      },
      plantingDate: {
        type: Sequelize.DATEONLY,
        allowNull: false
      },
      expectedHarvestDate: {
        type: Sequelize.DATEONLY,
        allowNull: true
      },
      actualHarvestDate: {
        type: Sequelize.DATEONLY,
        allowNull: true
      },
      areaPlanted: {
        type: Sequelize.DECIMAL(8, 2),
        allowNull: false
      },
      areaUnit: {
        type: Sequelize.ENUM('hectare', 'acre', 'square_meter'),
        defaultValue: 'hectare',
        allowNull: false
      },
      seedQuantity: {
        type: Sequelize.DECIMAL(8, 2),
        allowNull: true
      },
      seedCost: {
        type: Sequelize.DECIMAL(10, 2),
        allowNull: true
      },
      fertilizerQuantity: {
        type: Sequelize.DECIMAL(8, 2),
        allowNull: true
      },
      fertilizerCost: {
        type: Sequelize.DECIMAL(10, 2),
        allowNull: true
      },
      pesticideQuantity: {
        type: Sequelize.DECIMAL(8, 2),
        allowNull: true
      },
      pesticideCost: {
        type: Sequelize.DECIMAL(10, 2),
        allowNull: true
      },
      irrigationCost: {
        type: Sequelize.DECIMAL(10, 2),
        allowNull: true
      },
      laborCost: {
        type: Sequelize.DECIMAL(10, 2),
        allowNull: true
      },
      otherCosts: {
        type: Sequelize.DECIMAL(10, 2),
        allowNull: true
      },
      expectedYield: {
        type: Sequelize.DECIMAL(10, 2),
        allowNull: true
      },
      actualYield: {
        type: Sequelize.DECIMAL(10, 2),
        allowNull: true
      },
      yieldPerHectare: {
        type: Sequelize.DECIMAL(8, 2),
        allowNull: true
      },
      sellingPrice: {
        type: Sequelize.DECIMAL(10, 2),
        allowNull: true
      },
      totalRevenue: {
        type: Sequelize.DECIMAL(12, 2),
        allowNull: true
      },
      profit: {
        type: Sequelize.DECIMAL(12, 2),
        allowNull: true
      },
      status: {
        type: Sequelize.ENUM('planned', 'planted', 'growing', 'harvesting', 'harvested', 'completed', 'failed'),
        defaultValue: 'planned',
        allowNull: false
      },
      notes: {
        type: Sequelize.TEXT,
        allowNull: true
      },
      weatherImpact: {
        type: Sequelize.JSON,
        allowNull: true
      },
      pestDiseaseImpact: {
        type: Sequelize.JSON,
        allowNull: true
      },
      aiRecommendations: {
        type: Sequelize.JSON,
        allowNull: true
      },
      createdAt: {
        allowNull: false,
        type: Sequelize.DATE
      },
      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE
      },
      deletedAt: {
        type: Sequelize.DATE,
        allowNull: true
      }
    });

    // Add indexes
    await queryInterface.addIndex('CropCycles', ['farmId']);
    await queryInterface.addIndex('CropCycles', ['cropId']);
    await queryInterface.addIndex('CropCycles', ['season', 'year']);
    await queryInterface.addIndex('CropCycles', ['status']);
    await queryInterface.addIndex('CropCycles', ['plantingDate']);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('CropCycles');
  }
};
