'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('Farms', {
      id: {
        type: Sequelize.UUID,
        defaultValue: Sequelize.UUIDV4,
        primaryKey: true
      },
      name: {
        type: Sequelize.STRING(200),
        allowNull: false
      },
      description: {
        type: Sequelize.TEXT,
        allowNull: true
      },
      size: {
        type: Sequelize.DECIMAL(10, 2),
        allowNull: false
      },
      sizeUnit: {
        type: Sequelize.ENUM('hectare', 'acre', 'square_meter'),
        defaultValue: 'hectare',
        allowNull: false
      },
      soilType: {
        type: Sequelize.ENUM(
          'clay', 'sandy', 'loamy', 'silty', 'peaty', 'chalky', 'black_cotton', 'red_soil'
        ),
        allowNull: false
      },
      soilPh: {
        type: Sequelize.DECIMAL(3, 1),
        allowNull: true
      },
      organicMatter: {
        type: Sequelize.DECIMAL(5, 2),
        allowNull: true
      },
      waterSource: {
        type: Sequelize.ENUM('rainfall', 'irrigation', 'well', 'river', 'lake', 'mixed'),
        allowNull: false
      },
      irrigationType: {
        type: Sequelize.ENUM('drip', 'sprinkler', 'flood', 'furrow', 'none'),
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
      ownerId: {
        type: Sequelize.UUID,
        allowNull: false,
        references: {
          model: 'Users',
          key: 'id'
        }
      },
      kebeleId: {
        type: Sequelize.UUID,
        allowNull: false,
        references: {
          model: 'Kebeles',
          key: 'id'
        }
      },
      isActive: {
        type: Sequelize.BOOLEAN,
        defaultValue: true
      },
      registrationDate: {
        type: Sequelize.DATEONLY,
        defaultValue: Sequelize.NOW
      },
      certificationStatus: {
        type: Sequelize.ENUM('none', 'organic', 'fair_trade', 'rainforest_alliance'),
        defaultValue: 'none'
      },
      certificationNumber: {
        type: Sequelize.STRING(100),
        allowNull: true
      },
      certificationExpiry: {
        type: Sequelize.DATEONLY,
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
    await queryInterface.addIndex('Farms', ['ownerId']);
    await queryInterface.addIndex('Farms', ['kebeleId']);
    await queryInterface.addIndex('Farms', ['soilType']);
    await queryInterface.addIndex('Farms', ['isActive']);
    await queryInterface.addIndex('Farms', ['latitude', 'longitude']);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('Farms');
  }
};
