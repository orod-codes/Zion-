'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('Regions', {
      id: {
        type: Sequelize.UUID,
        defaultValue: Sequelize.UUIDV4,
        primaryKey: true
      },
      name: {
        type: Sequelize.STRING(100),
        allowNull: false,
        unique: true
      },
      nameAmharic: {
        type: Sequelize.STRING(100),
        allowNull: true
      },
      nameOromo: {
        type: Sequelize.STRING(100),
        allowNull: true
      },
      code: {
        type: Sequelize.STRING(10),
        allowNull: false,
        unique: true
      },
      capital: {
        type: Sequelize.STRING(100),
        allowNull: true
      },
      area: {
        type: Sequelize.DECIMAL(12, 2),
        allowNull: true
      },
      population: {
        type: Sequelize.INTEGER,
        allowNull: true
      },
      latitude: {
        type: Sequelize.DECIMAL(10, 8),
        allowNull: true
      },
      longitude: {
        type: Sequelize.DECIMAL(11, 8),
        allowNull: true
      },
      altitude: {
        type: Sequelize.INTEGER,
        allowNull: true
      },
      climate: {
        type: Sequelize.ENUM('tropical', 'subtropical', 'temperate', 'alpine'),
        allowNull: true
      },
      rainfall: {
        type: Sequelize.INTEGER,
        allowNull: true
      },
      temperature: {
        type: Sequelize.DECIMAL(5, 2),
        allowNull: true
      },
      soilTypes: {
        type: Sequelize.JSON,
        allowNull: true
      },
      mainCrops: {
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
    await queryInterface.addIndex('Regions', ['code'], { unique: true });
    await queryInterface.addIndex('Regions', ['isActive']);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('Regions');
  }
};
