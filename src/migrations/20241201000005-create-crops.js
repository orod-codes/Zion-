'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('Crops', {
      id: {
        type: Sequelize.UUID,
        defaultValue: Sequelize.UUIDV4,
        primaryKey: true
      },
      name: {
        type: Sequelize.STRING(100),
        allowNull: false
      },
      scientificName: {
        type: Sequelize.STRING(200),
        allowNull: true
      },
      localName: {
        type: Sequelize.STRING(100),
        allowNull: true
      },
      category: {
        type: Sequelize.ENUM(
          'cereal', 'legume', 'vegetable', 'fruit', 'spice', 'oil_crop', 
          'fiber_crop', 'root_crop', 'forage', 'cash_crop'
        ),
        allowNull: false
      },
      variety: {
        type: Sequelize.STRING(100),
        allowNull: true
      },
      season: {
        type: Sequelize.ENUM('belg', 'meher', 'year_round'),
        allowNull: false
      },
      plantingSeason: {
        type: Sequelize.ENUM('jan', 'feb', 'mar', 'apr', 'may', 'jun', 
                            'jul', 'aug', 'sep', 'oct', 'nov', 'dec'),
        allowNull: true
      },
      harvestingSeason: {
        type: Sequelize.ENUM('jan', 'feb', 'mar', 'apr', 'may', 'jun', 
                            'jul', 'aug', 'sep', 'oct', 'nov', 'dec'),
        allowNull: true
      },
      growthPeriod: {
        type: Sequelize.INTEGER,
        allowNull: true
      },
      waterRequirement: {
        type: Sequelize.ENUM('low', 'medium', 'high'),
        allowNull: true
      },
      soilType: {
        type: Sequelize.ENUM(
          'clay', 'sandy', 'loamy', 'silty', 'peaty', 'chalky', 'black_cotton', 'red_soil'
        ),
        allowNull: true
      },
      soilPhMin: {
        type: Sequelize.DECIMAL(3, 1),
        allowNull: true
      },
      soilPhMax: {
        type: Sequelize.DECIMAL(3, 1),
        allowNull: true
      },
      temperatureMin: {
        type: Sequelize.DECIMAL(5, 2),
        allowNull: true
      },
      temperatureMax: {
        type: Sequelize.DECIMAL(5, 2),
        allowNull: true
      },
      rainfallMin: {
        type: Sequelize.INTEGER,
        allowNull: true
      },
      rainfallMax: {
        type: Sequelize.INTEGER,
        allowNull: true
      },
      altitudeMin: {
        type: Sequelize.INTEGER,
        allowNull: true
      },
      altitudeMax: {
        type: Sequelize.INTEGER,
        allowNull: true
      },
      yieldPerHectare: {
        type: Sequelize.DECIMAL(8, 2),
        allowNull: true
      },
      marketPrice: {
        type: Sequelize.DECIMAL(10, 2),
        allowNull: true
      },
      nutritionalValue: {
        type: Sequelize.JSON,
        allowNull: true
      },
      commonPests: {
        type: Sequelize.JSON,
        allowNull: true
      },
      commonDiseases: {
        type: Sequelize.JSON,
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
    await queryInterface.addIndex('Crops', ['category']);
    await queryInterface.addIndex('Crops', ['season']);
    await queryInterface.addIndex('Crops', ['isActive']);
    await queryInterface.addIndex('Crops', ['name']);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('Crops');
  }
};
