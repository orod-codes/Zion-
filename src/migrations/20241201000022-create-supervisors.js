'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('Supervisors', {
      id: {
        type: Sequelize.UUID,
        defaultValue: Sequelize.UUIDV4,
        primaryKey: true
      },
      userId: {
        type: Sequelize.UUID,
        allowNull: false,
        references: {
          model: 'Users',
          key: 'id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
      },
      adminId: {
        type: Sequelize.UUID,
        allowNull: false,
        references: {
          model: 'Users',
          key: 'id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
      },
      region: {
        type: Sequelize.STRING(100),
        allowNull: false
      },
      zone: {
        type: Sequelize.STRING(100),
        allowNull: true
      },
      woreda: {
        type: Sequelize.STRING(100),
        allowNull: true
      },
      kebele: {
        type: Sequelize.STRING(100),
        allowNull: true
      },
      maxFarmers: {
        type: Sequelize.INTEGER,
        allowNull: false,
        defaultValue: 50
      },
      currentFarmers: {
        type: Sequelize.INTEGER,
        allowNull: false,
        defaultValue: 0
      },
      isActive: {
        type: Sequelize.BOOLEAN,
        allowNull: false,
        defaultValue: true
      },
      lastActivity: {
        type: Sequelize.DATE,
        allowNull: true
      },
      notes: {
        type: Sequelize.TEXT,
        allowNull: true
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
    await queryInterface.addIndex('Supervisors', ['userId'], { unique: true });
    await queryInterface.addIndex('Supervisors', ['adminId']);
    await queryInterface.addIndex('Supervisors', ['region', 'zone', 'woreda']);
    await queryInterface.addIndex('Supervisors', ['isActive']);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('Supervisors');
  }
};
