module.exports = (sequelize, DataTypes) => {
  const ProductListing = sequelize.define('ProductListing', {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },
    sellerId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'Users',
        key: 'id'
      }
    },
    cropId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'Crops',
        key: 'id'
      }
    },
    regionId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'Regions',
        key: 'id'
      }
    },
    title: {
      type: DataTypes.STRING(200),
      allowNull: false,
      validate: {
        notEmpty: true,
        len: [5, 200]
      }
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true
    },
    quantity: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
      validate: {
        min: 0
      }
    },
    unit: {
      type: DataTypes.ENUM('kg', 'quintal', 'ton', 'piece', 'dozen', 'liter'),
      defaultValue: 'kg',
      allowNull: false
    },
    pricePerUnit: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
      validate: {
        min: 0
      },
      comment: 'Price per unit in ETB'
    },
    totalPrice: {
      type: DataTypes.DECIMAL(12, 2),
      allowNull: true,
      comment: 'Total price in ETB'
    },
    quality: {
      type: DataTypes.ENUM('grade_a', 'grade_b', 'grade_c', 'mixed', 'organic'),
      allowNull: true
    },
    variety: {
      type: DataTypes.STRING(100),
      allowNull: true
    },
    harvestDate: {
      type: DataTypes.DATEONLY,
      allowNull: true
    },
    expiryDate: {
      type: DataTypes.DATEONLY,
      allowNull: true
    },
    location: {
      type: DataTypes.STRING(200),
      allowNull: false
    },
    latitude: {
      type: DataTypes.DECIMAL(10, 8),
      allowNull: true
    },
    longitude: {
      type: DataTypes.DECIMAL(11, 8),
      allowNull: true
    },
    images: {
      type: DataTypes.JSON,
      allowNull: true,
      comment: 'Array of image URLs'
    },
    status: {
      type: DataTypes.ENUM('active', 'sold', 'expired', 'cancelled'),
      defaultValue: 'active',
      allowNull: false
    },
    isNegotiable: {
      type: DataTypes.BOOLEAN,
      defaultValue: true
    },
    minimumOrder: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: true,
      comment: 'Minimum order quantity'
    },
    deliveryAvailable: {
      type: DataTypes.BOOLEAN,
      defaultValue: false
    },
    deliveryRadius: {
      type: DataTypes.INTEGER,
      allowNull: true,
      comment: 'Delivery radius in km'
    },
    deliveryCost: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: true,
      comment: 'Delivery cost in ETB'
    },
    paymentMethods: {
      type: DataTypes.JSON,
      allowNull: true,
      comment: 'Array of accepted payment methods'
    },
    contactPhone: {
      type: DataTypes.STRING(20),
      allowNull: true
    },
    contactEmail: {
      type: DataTypes.STRING(255),
      allowNull: true
    },
    views: {
      type: DataTypes.INTEGER,
      defaultValue: 0
    },
    favorites: {
      type: DataTypes.INTEGER,
      defaultValue: 0
    },
    listedAt: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW
    },
    soldAt: {
      type: DataTypes.DATE,
      allowNull: true
    },
    tags: {
      type: DataTypes.JSON,
      allowNull: true,
      comment: 'Array of tags for search'
    }
  }, {
    tableName: 'ProductListings',
    timestamps: true,
    indexes: [
      {
        fields: ['sellerId']
      },
      {
        fields: ['cropId']
      },
      {
        fields: ['regionId']
      },
      {
        fields: ['status']
      },
      {
        fields: ['pricePerUnit']
      },
      {
        fields: ['listedAt']
      },
      {
        fields: ['harvestDate']
      }
    ]
  });

  return ProductListing;
};
