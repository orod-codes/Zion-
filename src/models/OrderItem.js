/**
 * OrderItem Model
 * Represents individual items in an order
 */

module.exports = (sequelize, DataTypes) => {
  const OrderItem = sequelize.define('OrderItem', {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },
    orderId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'Orders',
        key: 'id'
      },
      comment: 'Order this item belongs to'
    },
    productId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'Products',
        key: 'id'
      },
      comment: 'Product being ordered'
    },
    quantity: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
      comment: 'Quantity ordered'
    },
    unitPrice: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
      comment: 'Price per unit at time of order'
    },
    totalPrice: {
      type: DataTypes.DECIMAL(12, 2),
      allowNull: false,
      comment: 'Total price for this item'
    },
    status: {
      type: DataTypes.ENUM('pending', 'confirmed', 'preparing', 'ready', 'shipped', 'delivered', 'cancelled'),
      allowNull: false,
      defaultValue: 'pending',
      comment: 'Item status'
    },
    notes: {
      type: DataTypes.TEXT,
      allowNull: true,
      comment: 'Special notes for this item'
    }
  }, {
    tableName: 'OrderItems',
    timestamps: true,
    indexes: [
      {
        fields: ['orderId']
      },
      {
        fields: ['productId']
      },
      {
        fields: ['status']
      }
    ]
  });

  OrderItem.associate = (models) => {
    // OrderItem belongs to Order
    OrderItem.belongsTo(models.Order, {
      foreignKey: 'orderId',
      as: 'order',
      onDelete: 'CASCADE'
    });

    // OrderItem belongs to Product
    OrderItem.belongsTo(models.Product, {
      foreignKey: 'productId',
      as: 'product',
      onDelete: 'CASCADE'
    });
  };

  return OrderItem;
};
