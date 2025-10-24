/**
 * Order Model
 * Represents customer orders for products
 */

module.exports = (sequelize, DataTypes) => {
  const Order = sequelize.define('Order', {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },
    orderNumber: {
      type: DataTypes.STRING(50),
      allowNull: false,
      unique: true,
      comment: 'Unique order reference number'
    },
    buyerId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'Users',
        key: 'id'
      },
      comment: 'Buyer user ID'
    },
    farmId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'Farms',
        key: 'id'
      },
      comment: 'Farm selling the products'
    },
    status: {
      type: DataTypes.ENUM('pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled', 'refunded'),
      allowNull: false,
      defaultValue: 'pending',
      comment: 'Order status'
    },
    subtotal: {
      type: DataTypes.DECIMAL(12, 2),
      allowNull: false,
      comment: 'Subtotal amount'
    },
    tax: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
      defaultValue: 0,
      comment: 'Tax amount'
    },
    shipping: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
      defaultValue: 0,
      comment: 'Shipping cost'
    },
    total: {
      type: DataTypes.DECIMAL(12, 2),
      allowNull: false,
      comment: 'Total order amount'
    },
    paymentMethod: {
      type: DataTypes.ENUM('telebirr', 'm_pesa', 'cbe_birr', 'bank_transfer', 'cash', 'other'),
      allowNull: false,
      comment: 'Payment method'
    },
    paymentStatus: {
      type: DataTypes.ENUM('pending', 'processing', 'completed', 'failed', 'refunded'),
      allowNull: false,
      defaultValue: 'pending',
      comment: 'Payment status'
    },
    shippingAddress: {
      type: DataTypes.JSON,
      allowNull: false,
      comment: 'Shipping address'
    },
    billingAddress: {
      type: DataTypes.JSON,
      allowNull: true,
      comment: 'Billing address'
    },
    notes: {
      type: DataTypes.TEXT,
      allowNull: true,
      comment: 'Order notes'
    },
    estimatedDelivery: {
      type: DataTypes.DATE,
      allowNull: true,
      comment: 'Estimated delivery date'
    },
    actualDelivery: {
      type: DataTypes.DATE,
      allowNull: true,
      comment: 'Actual delivery date'
    }
  }, {
    tableName: 'Orders',
    timestamps: true,
    indexes: [
      {
        unique: true,
        fields: ['orderNumber']
      },
      {
        fields: ['buyerId']
      },
      {
        fields: ['farmId']
      },
      {
        fields: ['status']
      },
      {
        fields: ['paymentStatus']
      },
      {
        fields: ['createdAt']
      }
    ]
  });

  Order.associate = (models) => {
    // Order belongs to User (buyer)
    Order.belongsTo(models.User, {
      foreignKey: 'buyerId',
      as: 'buyer',
      onDelete: 'CASCADE'
    });

    // Order belongs to Farm
    Order.belongsTo(models.Farm, {
      foreignKey: 'farmId',
      as: 'farm',
      onDelete: 'CASCADE'
    });

    // Order has many OrderItems
    Order.hasMany(models.OrderItem, {
      foreignKey: 'orderId',
      as: 'items',
      onDelete: 'CASCADE'
    });
  };

  return Order;
};
