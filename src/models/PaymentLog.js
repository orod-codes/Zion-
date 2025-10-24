/**
 * PaymentLog Model
 * Represents payment transaction logs
 */

module.exports = (sequelize, DataTypes) => {
  const PaymentLog = sequelize.define('PaymentLog', {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },
    transactionId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'Transactions',
        key: 'id'
      },
      comment: 'Related transaction'
    },
    paymentMethod: {
      type: DataTypes.ENUM('telebirr', 'm_pesa', 'cbe_birr', 'bank_transfer', 'cash', 'other'),
      allowNull: false,
      comment: 'Payment method used'
    },
    amount: {
      type: DataTypes.DECIMAL(15, 2),
      allowNull: false,
      comment: 'Payment amount'
    },
    currency: {
      type: DataTypes.STRING(3),
      allowNull: false,
      defaultValue: 'ETB',
      comment: 'Currency code'
    },
    status: {
      type: DataTypes.ENUM('initiated', 'processing', 'completed', 'failed', 'cancelled', 'refunded'),
      allowNull: false,
      comment: 'Payment status'
    },
    gatewayReference: {
      type: DataTypes.STRING(100),
      allowNull: true,
      comment: 'Payment gateway reference'
    },
    gatewayResponse: {
      type: DataTypes.JSON,
      allowNull: true,
      comment: 'Payment gateway response data'
    },
    errorMessage: {
      type: DataTypes.TEXT,
      allowNull: true,
      comment: 'Error message if payment failed'
    },
    processedAt: {
      type: DataTypes.DATE,
      allowNull: true,
      comment: 'When payment was processed'
    },
    metadata: {
      type: DataTypes.JSON,
      allowNull: true,
      comment: 'Additional payment metadata'
    }
  }, {
    tableName: 'PaymentLogs',
    timestamps: true,
    indexes: [
      {
        fields: ['transactionId']
      },
      {
        fields: ['paymentMethod']
      },
      {
        fields: ['status']
      },
      {
        fields: ['gatewayReference']
      },
      {
        fields: ['createdAt']
      }
    ]
  });

  PaymentLog.associate = (models) => {
    // PaymentLog belongs to Transaction
    PaymentLog.belongsTo(models.Transaction, {
      foreignKey: 'transactionId',
      as: 'transaction',
      onDelete: 'CASCADE'
    });
  };

  return PaymentLog;
};
