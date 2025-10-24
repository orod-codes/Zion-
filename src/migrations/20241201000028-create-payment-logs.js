'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('PaymentLogs', {
      id: {
        type: Sequelize.UUID,
        defaultValue: Sequelize.UUIDV4,
        primaryKey: true
      },
      transactionId: {
        type: Sequelize.UUID,
        allowNull: false,
        references: {
          model: 'Transactions',
          key: 'id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
      },
      paymentMethod: {
        type: Sequelize.ENUM('telebirr', 'm_pesa', 'cbe_birr', 'bank_transfer', 'cash', 'other'),
        allowNull: false
      },
      amount: {
        type: Sequelize.DECIMAL(15, 2),
        allowNull: false
      },
      currency: {
        type: Sequelize.STRING(3),
        allowNull: false,
        defaultValue: 'ETB'
      },
      status: {
        type: Sequelize.ENUM('initiated', 'processing', 'completed', 'failed', 'cancelled', 'refunded'),
        allowNull: false
      },
      gatewayReference: {
        type: Sequelize.STRING(100),
        allowNull: true
      },
      gatewayResponse: {
        type: Sequelize.JSON,
        allowNull: true
      },
      errorMessage: {
        type: Sequelize.TEXT,
        allowNull: true
      },
      processedAt: {
        type: Sequelize.DATE,
        allowNull: true
      },
      metadata: {
        type: Sequelize.JSON,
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
    await queryInterface.addIndex('PaymentLogs', ['transactionId']);
    await queryInterface.addIndex('PaymentLogs', ['paymentMethod']);
    await queryInterface.addIndex('PaymentLogs', ['status']);
    await queryInterface.addIndex('PaymentLogs', ['gatewayReference']);
    await queryInterface.addIndex('PaymentLogs', ['createdAt']);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('PaymentLogs');
  }
};
