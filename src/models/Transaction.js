/**
 * Transaction Model
 * Represents all financial transactions (purchases, rentals, investments)
 */

module.exports = (sequelize, DataTypes) => {
  const Transaction = sequelize.define('Transaction', {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },
    transactionNumber: {
      type: DataTypes.STRING(50),
      allowNull: false,
      unique: true,
      comment: 'Unique transaction reference number'
    },
    buyerId: {
      type: DataTypes.UUID,
      allowNull: true,
      references: {
        model: 'Users',
        key: 'id'
      },
      comment: 'Buyer/Investor user ID'
    },
    sellerId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'Users',
        key: 'id'
      },
      comment: 'Seller/Farmer user ID'
    },
    farmId: {
      type: DataTypes.UUID,
      allowNull: true,
      references: {
        model: 'Farms',
        key: 'id'
      },
      comment: 'Farm involved in transaction'
    },
    productId: {
      type: DataTypes.UUID,
      allowNull: true,
      references: {
        model: 'Products',
        key: 'id'
      },
      comment: 'Product being purchased (if applicable)'
    },
    landId: {
      type: DataTypes.UUID,
      allowNull: true,
      references: {
        model: 'Lands',
        key: 'id'
      },
      comment: 'Land being rented/sold/invested (if applicable)'
    },
    transactionType: {
      type: DataTypes.ENUM('product_purchase', 'land_rental', 'land_sale', 'farm_investment', 'partnership'),
      allowNull: false,
      comment: 'Type of transaction'
    },
    status: {
      type: DataTypes.ENUM('pending', 'processing', 'completed', 'cancelled', 'failed', 'refunded'),
      allowNull: false,
      defaultValue: 'pending',
      comment: 'Transaction status'
    },
    amount: {
      type: DataTypes.DECIMAL(15, 2),
      allowNull: false,
      comment: 'Transaction amount in ETB'
    },
    quantity: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: true,
      comment: 'Quantity of product (if applicable)'
    },
    unit: {
      type: DataTypes.STRING(50),
      allowNull: true,
      comment: 'Unit of measurement'
    },
    unitPrice: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: true,
      comment: 'Price per unit'
    },
    duration: {
      type: DataTypes.INTEGER,
      allowNull: true,
      comment: 'Duration in months (for rentals)'
    },
    startDate: {
      type: DataTypes.DATE,
      allowNull: true,
      comment: 'Start date for rental/investment'
    },
    endDate: {
      type: DataTypes.DATE,
      allowNull: true,
      comment: 'End date for rental/investment'
    },
    paymentMethod: {
      type: DataTypes.ENUM('telebirr', 'm_pesa', 'cbe_birr', 'bank_transfer', 'cash', 'other'),
      allowNull: false,
      comment: 'Payment method used'
    },
    paymentReference: {
      type: DataTypes.STRING(100),
      allowNull: true,
      comment: 'Payment gateway reference number'
    },
    paymentStatus: {
      type: DataTypes.ENUM('pending', 'processing', 'completed', 'failed', 'refunded'),
      allowNull: false,
      defaultValue: 'pending',
      comment: 'Payment status'
    },
    paymentDate: {
      type: DataTypes.DATE,
      allowNull: true,
      comment: 'Date when payment was completed'
    },
    deliveryAddress: {
      type: DataTypes.JSON,
      allowNull: true,
      comment: 'Delivery address for products'
    },
    deliveryDate: {
      type: DataTypes.DATE,
      allowNull: true,
      comment: 'Expected delivery date'
    },
    deliveryStatus: {
      type: DataTypes.ENUM('pending', 'in_transit', 'delivered', 'failed'),
      allowNull: true,
      comment: 'Delivery status'
    },
    notes: {
      type: DataTypes.TEXT,
      allowNull: true,
      comment: 'Transaction notes'
    },
    terms: {
      type: DataTypes.JSON,
      allowNull: true,
      comment: 'Transaction terms and conditions'
    },
    metadata: {
      type: DataTypes.JSON,
      allowNull: true,
      comment: 'Additional transaction metadata'
    },
    commission: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: true,
      comment: 'Platform commission amount'
    },
    commissionRate: {
      type: DataTypes.DECIMAL(5, 2),
      allowNull: true,
      comment: 'Commission rate percentage'
    },
    isActive: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: true,
      comment: 'Whether transaction is active'
    }
  }, {
    tableName: 'Transactions',
    timestamps: true,
    indexes: [
      {
        unique: true,
        fields: ['transactionNumber']
      },
      {
        fields: ['buyerId']
      },
      {
        fields: ['sellerId']
      },
      {
        fields: ['farmId']
      },
      {
        fields: ['productId']
      },
      {
        fields: ['landId']
      },
      {
        fields: ['transactionType']
      },
      {
        fields: ['status']
      },
      {
        fields: ['paymentStatus']
      },
      {
        fields: ['paymentMethod']
      },
      {
        fields: ['createdAt']
      }
    ]
  });

  Transaction.associate = (models) => {
    // Transaction belongs to User (buyer)
    Transaction.belongsTo(models.User, {
      foreignKey: 'buyerId',
      as: 'buyer',
      onDelete: 'SET NULL'
    });

    // Transaction belongs to User (seller)
    Transaction.belongsTo(models.User, {
      foreignKey: 'sellerId',
      as: 'seller',
      onDelete: 'CASCADE'
    });

    // Transaction belongs to Farm
    Transaction.belongsTo(models.Farm, {
      foreignKey: 'farmId',
      as: 'farm',
      onDelete: 'SET NULL'
    });

    // Transaction belongs to Product
    Transaction.belongsTo(models.Product, {
      foreignKey: 'productId',
      as: 'product',
      onDelete: 'SET NULL'
    });

    // Transaction belongs to Land
    Transaction.belongsTo(models.Land, {
      foreignKey: 'landId',
      as: 'land',
      onDelete: 'SET NULL'
    });

    // Transaction has many PaymentLogs
    Transaction.hasMany(models.PaymentLog, {
      foreignKey: 'transactionId',
      as: 'paymentLogs',
      onDelete: 'CASCADE'
    });
  };

  return Transaction;
};