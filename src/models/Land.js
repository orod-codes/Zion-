/**
 * Land Model
 * Represents land listings for rental and investment
 */

module.exports = (sequelize, DataTypes) => {
  const Land = sequelize.define('Land', {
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
      comment: 'Farm that owns this land'
    },
    supervisorId: {
      type: DataTypes.UUID,
      allowNull: true,
      references: {
        model: 'Supervisors',
        key: 'id'
      },
      comment: 'Supervisor managing this land listing'
    },
    title: {
      type: DataTypes.STRING(200),
      allowNull: false,
      comment: 'Land listing title'
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true,
      comment: 'Detailed land description'
    },
    landType: {
      type: DataTypes.ENUM('agricultural', 'pasture', 'forest', 'mixed_use', 'development'),
      allowNull: false,
      comment: 'Type of land'
    },
    size: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
      comment: 'Land size in hectares'
    },
    unit: {
      type: DataTypes.STRING(20),
      allowNull: false,
      defaultValue: 'hectares',
      comment: 'Unit of measurement'
    },
    soilType: {
      type: DataTypes.STRING(100),
      allowNull: true,
      comment: 'Soil type and quality'
    },
    soilQuality: {
      type: DataTypes.ENUM('excellent', 'good', 'fair', 'poor'),
      allowNull: true,
      comment: 'Soil quality rating'
    },
    waterAvailability: {
      type: DataTypes.ENUM('abundant', 'sufficient', 'limited', 'scarce'),
      allowNull: true,
      comment: 'Water availability level'
    },
    irrigation: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false,
      comment: 'Whether land has irrigation'
    },
    irrigationType: {
      type: DataTypes.ENUM('drip', 'sprinkler', 'flood', 'manual', 'none'),
      allowNull: true,
      comment: 'Type of irrigation system'
    },
    accessRoad: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false,
      comment: 'Whether land has road access'
    },
    electricity: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false,
      comment: 'Whether land has electricity access'
    },
    listingType: {
      type: DataTypes.ENUM('rental', 'sale', 'investment', 'partnership'),
      allowNull: false,
      comment: 'Type of listing'
    },
    pricePerHectare: {
      type: DataTypes.DECIMAL(12, 2),
      allowNull: true,
      comment: 'Price per hectare in ETB'
    },
    totalPrice: {
      type: DataTypes.DECIMAL(15, 2),
      allowNull: true,
      comment: 'Total land price in ETB'
    },
    rentalPricePerMonth: {
      type: DataTypes.DECIMAL(12, 2),
      allowNull: true,
      comment: 'Monthly rental price in ETB'
    },
    minimumRentalPeriod: {
      type: DataTypes.INTEGER,
      allowNull: true,
      comment: 'Minimum rental period in months'
    },
    maximumRentalPeriod: {
      type: DataTypes.INTEGER,
      allowNull: true,
      comment: 'Maximum rental period in months'
    },
    investmentAmount: {
      type: DataTypes.DECIMAL(15, 2),
      allowNull: true,
      comment: 'Required investment amount in ETB'
    },
    expectedROI: {
      type: DataTypes.DECIMAL(5, 2),
      allowNull: true,
      comment: 'Expected return on investment percentage'
    },
    location: {
      type: DataTypes.JSON,
      allowNull: false,
      comment: 'Land location details (coordinates, address, region, zone, woreda, kebele)'
    },
    boundaries: {
      type: DataTypes.JSON,
      allowNull: true,
      comment: 'Land boundary coordinates'
    },
    images: {
      type: DataTypes.JSON,
      allowNull: true,
      comment: 'Array of land image URLs'
    },
    documents: {
      type: DataTypes.JSON,
      allowNull: true,
      comment: 'Land ownership documents and certificates'
    },
    restrictions: {
      type: DataTypes.TEXT,
      allowNull: true,
      comment: 'Land use restrictions and limitations'
    },
    features: {
      type: DataTypes.JSON,
      allowNull: true,
      comment: 'Land features and amenities'
    },
    isAvailable: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: true,
      comment: 'Whether land is available'
    },
    isActive: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: true,
      comment: 'Whether listing is active'
    },
    isVerified: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false,
      comment: 'Whether land details are verified'
    },
    verificationDate: {
      type: DataTypes.DATE,
      allowNull: true,
      comment: 'Date when land was verified'
    },
    verificationNotes: {
      type: DataTypes.TEXT,
      allowNull: true,
      comment: 'Verification notes and comments'
    },
    tags: {
      type: DataTypes.JSON,
      allowNull: true,
      comment: 'Land tags for search and categorization'
    }
  }, {
    tableName: 'Lands',
    timestamps: true,
    indexes: [
      {
        fields: ['farmId']
      },
      {
        fields: ['supervisorId']
      },
      {
        fields: ['landType']
      },
      {
        fields: ['listingType']
      },
      {
        fields: ['isAvailable', 'isActive']
      },
      {
        fields: ['pricePerHectare']
      },
      {
        fields: ['rentalPricePerMonth']
      },
      {
        fields: ['investmentAmount']
      },
      {
        fields: ['soilQuality']
      },
      {
        fields: ['waterAvailability']
      },
      {
        fields: ['isVerified']
      }
    ]
  });

  Land.associate = (models) => {
    // Land belongs to Farm
    Land.belongsTo(models.Farm, {
      foreignKey: 'farmId',
      as: 'farm',
      onDelete: 'CASCADE'
    });

    // Land belongs to Supervisor
    Land.belongsTo(models.Supervisor, {
      foreignKey: 'supervisorId',
      as: 'supervisor',
      onDelete: 'SET NULL'
    });

    // Land has many Transactions
    Land.hasMany(models.Transaction, {
      foreignKey: 'landId',
      as: 'transactions',
      onDelete: 'SET NULL'
    });

    // Land has many LandInquiries
    Land.hasMany(models.LandInquiry, {
      foreignKey: 'landId',
      as: 'inquiries',
      onDelete: 'CASCADE'
    });
  };

  return Land;
};
