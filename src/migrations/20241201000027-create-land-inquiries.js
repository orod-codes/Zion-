'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('LandInquiries', {
      id: {
        type: Sequelize.UUID,
        defaultValue: Sequelize.UUIDV4,
        primaryKey: true
      },
      landId: {
        type: Sequelize.UUID,
        allowNull: false,
        references: {
          model: 'Lands',
          key: 'id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
      },
      inquirerId: {
        type: Sequelize.UUID,
        allowNull: false,
        references: {
          model: 'Users',
          key: 'id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
      },
      inquiryType: {
        type: Sequelize.ENUM('rental', 'purchase', 'investment', 'partnership', 'general'),
        allowNull: false
      },
      message: {
        type: Sequelize.TEXT,
        allowNull: false
      },
      proposedAmount: {
        type: Sequelize.DECIMAL(15, 2),
        allowNull: true
      },
      proposedDuration: {
        type: Sequelize.INTEGER,
        allowNull: true
      },
      contactPreference: {
        type: Sequelize.ENUM('phone', 'email', 'sms', 'whatsapp'),
        allowNull: false,
        defaultValue: 'phone'
      },
      status: {
        type: Sequelize.ENUM('pending', 'responded', 'negotiating', 'accepted', 'rejected', 'expired'),
        allowNull: false,
        defaultValue: 'pending'
      },
      response: {
        type: Sequelize.TEXT,
        allowNull: true
      },
      responseDate: {
        type: Sequelize.DATE,
        allowNull: true
      },
      isActive: {
        type: Sequelize.BOOLEAN,
        allowNull: false,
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
    await queryInterface.addIndex('LandInquiries', ['landId']);
    await queryInterface.addIndex('LandInquiries', ['inquirerId']);
    await queryInterface.addIndex('LandInquiries', ['inquiryType']);
    await queryInterface.addIndex('LandInquiries', ['status']);
    await queryInterface.addIndex('LandInquiries', ['createdAt']);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('LandInquiries');
  }
};
