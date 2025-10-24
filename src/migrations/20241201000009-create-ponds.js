'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('Ponds', {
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
      pondType: {
        type: Sequelize.ENUM('earthen', 'concrete', 'plastic', 'cage', 'tank'),
        allowNull: false,
        comment: 'Type of pond structure'
      },
      dimensions: {
        type: Sequelize.JSON,
        allowNull: true,
        comment: 'Length, width, depth in meters'
      },
      volume: {
        type: Sequelize.DECIMAL(10, 2),
        allowNull: true,
        comment: 'Volume in cubic meters'
      },
      waterSource: {
        type: Sequelize.ENUM('natural', 'borehole', 'river', 'rain', 'municipal'),
        allowNull: false
      },
      aerationSystem: {
        type: Sequelize.BOOLEAN,
        defaultValue: false
      },
      filtrationSystem: {
        type: Sequelize.BOOLEAN,
        defaultValue: false
      },
      constructionDate: {
        type: Sequelize.DATE,
        allowNull: true
      },
      lastMaintenanceDate: {
        type: Sequelize.DATE,
        allowNull: true
      },
      nextMaintenanceDate: {
        type: Sequelize.DATE,
        allowNull: true
      },
      status: {
        type: Sequelize.ENUM('active', 'maintenance', 'inactive', 'renovation'),
        defaultValue: 'active'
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
    await queryInterface.addIndex('Ponds', ['farmId']);
    await queryInterface.addIndex('Ponds', ['pondType']);
    await queryInterface.addIndex('Ponds', ['status']);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('Ponds');
  }
};
