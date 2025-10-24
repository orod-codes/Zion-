'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('WaterQuality', {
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
      measurementDate: {
        type: Sequelize.DATE,
        allowNull: false
      },
      temperature: {
        type: Sequelize.DECIMAL(5, 2),
        allowNull: true,
        comment: 'Water temperature in Celsius'
      },
      ph: {
        type: Sequelize.DECIMAL(4, 2),
        allowNull: true,
        comment: 'pH level (6.5-8.5 optimal)'
      },
      dissolvedOxygen: {
        type: Sequelize.DECIMAL(6, 2),
        allowNull: true,
        comment: 'Dissolved oxygen in mg/L'
      },
      ammonia: {
        type: Sequelize.DECIMAL(6, 3),
        allowNull: true,
        comment: 'Ammonia level in mg/L'
      },
      nitrite: {
        type: Sequelize.DECIMAL(6, 3),
        allowNull: true,
        comment: 'Nitrite level in mg/L'
      },
      nitrate: {
        type: Sequelize.DECIMAL(6, 3),
        allowNull: true,
        comment: 'Nitrate level in mg/L'
      },
      turbidity: {
        type: Sequelize.DECIMAL(6, 2),
        allowNull: true,
        comment: 'Turbidity in NTU'
      },
      alkalinity: {
        type: Sequelize.DECIMAL(6, 2),
        allowNull: true,
        comment: 'Alkalinity in mg/L CaCO3'
      },
      hardness: {
        type: Sequelize.DECIMAL(6, 2),
        allowNull: true,
        comment: 'Water hardness in mg/L CaCO3'
      },
      salinity: {
        type: Sequelize.DECIMAL(6, 2),
        allowNull: true,
        comment: 'Salinity in ppt'
      },
      waterLevel: {
        type: Sequelize.DECIMAL(6, 2),
        allowNull: true,
        comment: 'Water level in meters'
      },
      waterColor: {
        type: Sequelize.ENUM('clear', 'green', 'brown', 'blue_green', 'red', 'yellow'),
        allowNull: true
      },
      algaePresence: {
        type: Sequelize.BOOLEAN,
        defaultValue: false
      },
      algaeType: {
        type: Sequelize.STRING(100),
        allowNull: true
      },
      overallQuality: {
        type: Sequelize.ENUM('excellent', 'good', 'fair', 'poor', 'critical'),
        allowNull: true
      },
      recommendations: {
        type: Sequelize.TEXT,
        allowNull: true,
        comment: 'AI-generated recommendations'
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
    await queryInterface.addIndex('WaterQuality', ['pondId']);
    await queryInterface.addIndex('WaterQuality', ['measurementDate']);
    await queryInterface.addIndex('WaterQuality', ['overallQuality']);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('WaterQuality');
  }
};
