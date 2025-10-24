'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('FeedingLogs', {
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
      fishStockId: {
        type: Sequelize.UUID,
        allowNull: true,
        references: {
          model: 'FishStocks',
          key: 'id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'SET NULL'
      },
      feedingDate: {
        type: Sequelize.DATE,
        allowNull: false
      },
      feedType: {
        type: Sequelize.STRING(100),
        allowNull: false
      },
      feedBrand: {
        type: Sequelize.STRING(100),
        allowNull: true
      },
      feedQuantity: {
        type: Sequelize.DECIMAL(8, 3),
        allowNull: false,
        comment: 'Feed quantity in kg'
      },
      proteinContent: {
        type: Sequelize.DECIMAL(5, 2),
        allowNull: true,
        comment: 'Protein content percentage'
      },
      feedingTime: {
        type: Sequelize.TIME,
        allowNull: true
      },
      feedingMethod: {
        type: Sequelize.ENUM('manual', 'automatic', 'demand_feeder'),
        allowNull: false
      },
      feedingFrequency: {
        type: Sequelize.INTEGER,
        allowNull: true,
        comment: 'Times per day'
      },
      feedConversionRatio: {
        type: Sequelize.DECIMAL(5, 2),
        allowNull: true,
        comment: 'FCR for this feeding'
      },
      fishResponse: {
        type: Sequelize.ENUM('excellent', 'good', 'fair', 'poor'),
        allowNull: true,
        comment: 'How fish responded to feeding'
      },
      leftoverFeed: {
        type: Sequelize.DECIMAL(8, 3),
        allowNull: true,
        comment: 'Leftover feed in kg'
      },
      waterTemperature: {
        type: Sequelize.DECIMAL(5, 2),
        allowNull: true,
        comment: 'Water temperature during feeding'
      },
      weatherCondition: {
        type: Sequelize.ENUM('sunny', 'cloudy', 'rainy', 'stormy'),
        allowNull: true
      },
      cost: {
        type: Sequelize.DECIMAL(10, 2),
        allowNull: true,
        comment: 'Cost of feed in ETB'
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
    await queryInterface.addIndex('FeedingLogs', ['pondId']);
    await queryInterface.addIndex('FeedingLogs', ['fishStockId']);
    await queryInterface.addIndex('FeedingLogs', ['feedingDate']);
    await queryInterface.addIndex('FeedingLogs', ['feedType']);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('FeedingLogs');
  }
};
