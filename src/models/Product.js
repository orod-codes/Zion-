/**
 * Product Model
 * Represents farm products (crops, livestock, fisheries, forestry, agro-processing)
 */

module.exports = (sequelize, DataTypes) => {
  const Product = sequelize.define('Product', {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },
    farmId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'Farms',
        key: 'id'
      },
      comment: 'Farm that produces this product'
    },
    supervisorId: {
      type: DataTypes.UUID,
      allowNull: true,
      references: {
        model: 'Supervisors',
        key: 'id'
      },
      comment: 'Supervisor managing this product'
    },
    name: {
      type: DataTypes.STRING(200),
      allowNull: false,
      comment: 'Product name'
    },
    category: {
      type: DataTypes.ENUM('crop', 'livestock', 'fishery', 'forestry', 'agro_processing'),
      allowNull: false,
      comment: 'Product category'
    },
    subcategory: {
      type: DataTypes.STRING(100),
      allowNull: true,
      comment: 'Product subcategory (e.g., vegetables, fruits, dairy, etc.)'
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true,
      comment: 'Detailed product description'
    },
    quantity: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
      comment: 'Available quantity'
    },
    unit: {
      type: DataTypes.STRING(50),
      allowNull: false,
      comment: 'Unit of measurement (kg, liters, pieces, etc.)'
    },
    pricePerUnit: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
      comment: 'Price per unit in ETB'
    },
    minOrderQuantity: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: true,
      comment: 'Minimum order quantity'
    },
    maxOrderQuantity: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: true,
      comment: 'Maximum order quantity per order'
    },
    harvestDate: {
      type: DataTypes.DATE,
      allowNull: true,
      comment: 'Date when product was harvested'
    },
    expiryDate: {
      type: DataTypes.DATE,
      allowNull: true,
      comment: 'Product expiry date (if applicable)'
    },
    qualityGrade: {
      type: DataTypes.ENUM('premium', 'standard', 'economy'),
      allowNull: false,
      defaultValue: 'standard',
      comment: 'Product quality grade'
    },
    organic: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false,
      comment: 'Whether product is organic'
    },
    certified: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false,
      comment: 'Whether product is certified'
    },
    certificationDetails: {
      type: DataTypes.TEXT,
      allowNull: true,
      comment: 'Certification details if applicable'
    },
    images: {
      type: DataTypes.JSON,
      allowNull: true,
      comment: 'Array of product image URLs'
    },
    location: {
      type: DataTypes.JSON,
      allowNull: true,
      comment: 'Product location details (region, zone, woreda, kebele)'
    },
    isAvailable: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: true,
      comment: 'Whether product is available for purchase'
    },
    isActive: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: true,
      comment: 'Whether product listing is active'
    },
    tags: {
      type: DataTypes.JSON,
      allowNull: true,
      comment: 'Product tags for search and categorization'
    },
    specifications: {
      type: DataTypes.JSON,
      allowNull: true,
      comment: 'Product specifications (size, weight, color, etc.)'
    },
    storageRequirements: {
      type: DataTypes.TEXT,
      allowNull: true,
      comment: 'Storage and handling requirements'
    },
    shippingInfo: {
      type: DataTypes.JSON,
      allowNull: true,
      comment: 'Shipping information and restrictions'
    }
  }, {
    tableName: 'Products',
    timestamps: true,
    indexes: [
      {
        fields: ['farmId']
      },
      {
        fields: ['supervisorId']
      },
      {
        fields: ['category', 'subcategory']
      },
      {
        fields: ['isAvailable', 'isActive']
      },
      {
        fields: ['pricePerUnit']
      },
      {
        fields: ['harvestDate']
      },
      {
        fields: ['qualityGrade']
      },
      {
        fields: ['organic']
      },
      {
        fields: ['certified']
      }
    ]
  });

  Product.associate = (models) => {
    // Product belongs to Farm
    Product.belongsTo(models.Farm, {
      foreignKey: 'farmId',
      as: 'farm',
      onDelete: 'CASCADE'
    });

    // Product belongs to Supervisor
    Product.belongsTo(models.Supervisor, {
      foreignKey: 'supervisorId',
      as: 'supervisor',
      onDelete: 'SET NULL'
    });

    // Product has many Transactions
    Product.hasMany(models.Transaction, {
      foreignKey: 'productId',
      as: 'transactions',
      onDelete: 'SET NULL'
    });

    // Product has many OrderItems
    Product.hasMany(models.OrderItem, {
      foreignKey: 'productId',
      as: 'orderItems',
      onDelete: 'SET NULL'
    });
  };

  return Product;
};
