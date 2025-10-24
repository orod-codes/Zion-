'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('Plantations', {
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
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
      },
      name: {
        type: Sequelize.STRING(100),
        allowNull: false
      },
      plantationType: {
        type: Sequelize.ENUM('agroforestry', 'forest', 'orchard', 'woodlot', 'windbreak', 'riparian'),
        allowNull: false
      },
      area: {
        type: Sequelize.DECIMAL(10, 2),
        allowNull: false,
        comment: 'Area in hectares'
      },
      soilType: {
        type: Sequelize.ENUM('clay', 'sandy', 'loamy', 'silty', 'rocky', 'mixed'),
        allowNull: true
      },
      soilPh: {
        type: Sequelize.DECIMAL(4, 2),
        allowNull: true,
        comment: 'Soil pH level'
      },
      elevation: {
        type: Sequelize.DECIMAL(8, 2),
        allowNull: true,
        comment: 'Elevation in meters above sea level'
      },
      slope: {
        type: Sequelize.DECIMAL(5, 2),
        allowNull: true,
        comment: 'Slope percentage'
      },
      aspect: {
        type: Sequelize.ENUM('north', 'south', 'east', 'west', 'northeast', 'northwest', 'southeast', 'southwest'),
        allowNull: true,
        comment: 'Slope aspect'
      },
      establishmentDate: {
        type: Sequelize.DATE,
        allowNull: false
      },
      expectedMaturityDate: {
        type: Sequelize.DATE,
        allowNull: true
      },
      irrigationSystem: {
        type: Sequelize.ENUM('none', 'drip', 'sprinkler', 'flood', 'manual'),
        defaultValue: 'none'
      },
      waterSource: {
        type: Sequelize.ENUM('rain', 'borehole', 'river', 'well', 'municipal'),
        allowNull: true
      },
      fertilizerApplication: {
        type: Sequelize.BOOLEAN,
        defaultValue: false
      },
      lastFertilizerDate: {
        type: Sequelize.DATE,
        allowNull: true
      },
      pestControl: {
        type: Sequelize.BOOLEAN,
        defaultValue: false
      },
      lastPestControlDate: {
        type: Sequelize.DATE,
        allowNull: true
      },
      status: {
        type: Sequelize.ENUM('planning', 'establishing', 'growing', 'mature', 'harvesting', 'replanting'),
        defaultValue: 'establishing'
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
    await queryInterface.addIndex('Plantations', ['farmId']);
    await queryInterface.addIndex('Plantations', ['plantationType']);
    await queryInterface.addIndex('Plantations', ['status']);
    await queryInterface.addIndex('Plantations', ['establishmentDate']);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('Plantations');
  }
};
