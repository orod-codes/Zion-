'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('Trees', {
      id: {
        type: Sequelize.UUID,
        defaultValue: Sequelize.UUIDV4,
        primaryKey: true
      },
      plantationId: {
        type: Sequelize.UUID,
        allowNull: false,
        references: {
          model: 'Plantations',
          key: 'id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
      },
      species: {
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
      treeType: {
        type: Sequelize.ENUM('timber', 'fruit', 'nut', 'medicinal', 'ornamental', 'fuel', 'fodder', 'mixed'),
        allowNull: false
      },
      plantingDate: {
        type: Sequelize.DATE,
        allowNull: false
      },
      ageInYears: {
        type: Sequelize.DECIMAL(5, 2),
        allowNull: true,
        comment: 'Age in years'
      },
      height: {
        type: Sequelize.DECIMAL(6, 2),
        allowNull: true,
        comment: 'Height in meters'
      },
      diameter: {
        type: Sequelize.DECIMAL(6, 2),
        allowNull: true,
        comment: 'Diameter at breast height (DBH) in cm'
      },
      canopySpread: {
        type: Sequelize.DECIMAL(6, 2),
        allowNull: true,
        comment: 'Canopy spread in meters'
      },
      trunkCircumference: {
        type: Sequelize.DECIMAL(6, 2),
        allowNull: true,
        comment: 'Trunk circumference in cm'
      },
      expectedMaturityAge: {
        type: Sequelize.INTEGER,
        allowNull: true,
        comment: 'Expected maturity age in years'
      },
      expectedLifespan: {
        type: Sequelize.INTEGER,
        allowNull: true,
        comment: 'Expected lifespan in years'
      },
      growthRate: {
        type: Sequelize.ENUM('slow', 'moderate', 'fast', 'very_fast'),
        allowNull: true
      },
      healthStatus: {
        type: Sequelize.ENUM('excellent', 'good', 'fair', 'poor', 'dead'),
        defaultValue: 'good'
      },
      lastPruningDate: {
        type: Sequelize.DATE,
        allowNull: true
      },
      lastFertilizerDate: {
        type: Sequelize.DATE,
        allowNull: true
      },
      lastPestControlDate: {
        type: Sequelize.DATE,
        allowNull: true
      },
      floweringSeason: {
        type: Sequelize.ENUM('jan', 'feb', 'mar', 'apr', 'may', 'jun', 
                            'jul', 'aug', 'sep', 'oct', 'nov', 'dec', 'year_round'),
        allowNull: true
      },
      fruitingSeason: {
        type: Sequelize.ENUM('jan', 'feb', 'mar', 'apr', 'may', 'jun', 
                            'jul', 'aug', 'sep', 'oct', 'nov', 'dec', 'year_round'),
        allowNull: true
      },
      carbonSequestration: {
        type: Sequelize.DECIMAL(8, 2),
        allowNull: true,
        comment: 'Carbon sequestration in kg CO2/year'
      },
      economicValue: {
        type: Sequelize.DECIMAL(12, 2),
        allowNull: true,
        comment: 'Estimated economic value in ETB'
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
    await queryInterface.addIndex('Trees', ['plantationId']);
    await queryInterface.addIndex('Trees', ['species']);
    await queryInterface.addIndex('Trees', ['treeType']);
    await queryInterface.addIndex('Trees', ['healthStatus']);
    await queryInterface.addIndex('Trees', ['plantingDate']);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('Trees');
  }
};
