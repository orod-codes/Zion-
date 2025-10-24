'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('FishStocks', {
      id: {
        type: Sequelize.UUID,
        defaultValue: Sequelize.UUIDV4,
        primaryKey: true
      },
      pondId: {
        type: Sequelize.UUID,
        allowNull: false,
        references: {
          model: 'Ponds',
          key: 'id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
      },
      fishSpecies: {
        type: Sequelize.STRING(100),
        allowNull: false
      },
      localName: {
        type: Sequelize.STRING(100),
        allowNull: true,
        comment: 'Local name in Amharic, Oromo, etc.'
      },
      scientificName: {
        type: Sequelize.STRING(200),
        allowNull: true
      },
      stockDate: {
        type: Sequelize.DATE,
        allowNull: false
      },
      initialQuantity: {
        type: Sequelize.INTEGER,
        allowNull: false
      },
      currentQuantity: {
        type: Sequelize.INTEGER,
        allowNull: false
      },
      averageWeight: {
        type: Sequelize.DECIMAL(8, 3),
        allowNull: true,
        comment: 'Average weight in grams'
      },
      totalWeight: {
        type: Sequelize.DECIMAL(10, 3),
        allowNull: true,
        comment: 'Total weight in kg'
      },
      ageInDays: {
        type: Sequelize.INTEGER,
        allowNull: true,
        comment: 'Age in days since stocking'
      },
      expectedHarvestDate: {
        type: Sequelize.DATE,
        allowNull: true
      },
      feedType: {
        type: Sequelize.STRING(100),
        allowNull: true
      },
      feedConversionRatio: {
        type: Sequelize.DECIMAL(5, 2),
        allowNull: true,
        comment: 'Feed conversion ratio'
      },
      mortalityRate: {
        type: Sequelize.DECIMAL(5, 2),
        allowNull: true,
        comment: 'Mortality rate percentage'
      },
      growthRate: {
        type: Sequelize.DECIMAL(8, 3),
        allowNull: true,
        comment: 'Daily growth rate in grams'
      },
      healthStatus: {
        type: Sequelize.ENUM('excellent', 'good', 'fair', 'poor', 'critical'),
        defaultValue: 'good'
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
    await queryInterface.addIndex('FishStocks', ['pondId']);
    await queryInterface.addIndex('FishStocks', ['fishSpecies']);
    await queryInterface.addIndex('FishStocks', ['stockDate']);
    await queryInterface.addIndex('FishStocks', ['healthStatus']);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('FishStocks');
  }
};
