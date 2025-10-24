module.exports = (sequelize, DataTypes) => {
  const FishStock = sequelize.define('FishStock', {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },
    pondId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'Ponds',
        key: 'id'
      }
    },
    fishSpecies: {
      type: DataTypes.STRING(100),
      allowNull: false,
      validate: {
        notEmpty: true,
        len: [2, 100]
      }
    },
    localName: {
      type: DataTypes.STRING(100),
      allowNull: true,
      comment: 'Local name in Amharic, Oromo, etc.'
    },
    scientificName: {
      type: DataTypes.STRING(200),
      allowNull: true
    },
    stockDate: {
      type: DataTypes.DATE,
      allowNull: false
    },
    initialQuantity: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: {
        min: 1
      }
    },
    currentQuantity: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: {
        min: 0
      }
    },
    averageWeight: {
      type: DataTypes.DECIMAL(8, 3),
      allowNull: true,
      comment: 'Average weight in grams'
    },
    totalWeight: {
      type: DataTypes.DECIMAL(10, 3),
      allowNull: true,
      comment: 'Total weight in kg'
    },
    ageInDays: {
      type: DataTypes.INTEGER,
      allowNull: true,
      comment: 'Age in days since stocking'
    },
    expectedHarvestDate: {
      type: DataTypes.DATE,
      allowNull: true
    },
    feedType: {
      type: DataTypes.STRING(100),
      allowNull: true
    },
    feedConversionRatio: {
      type: DataTypes.DECIMAL(5, 2),
      allowNull: true,
      comment: 'Feed conversion ratio'
    },
    mortalityRate: {
      type: DataTypes.DECIMAL(5, 2),
      allowNull: true,
      comment: 'Mortality rate percentage'
    },
    growthRate: {
      type: DataTypes.DECIMAL(8, 3),
      allowNull: true,
      comment: 'Daily growth rate in grams'
    },
    healthStatus: {
      type: DataTypes.ENUM('excellent', 'good', 'fair', 'poor', 'critical'),
      defaultValue: 'good'
    },
    notes: {
      type: DataTypes.TEXT,
      allowNull: true
    },
    isActive: {
      type: DataTypes.BOOLEAN,
      defaultValue: true
    }
  }, {
    tableName: 'FishStocks',
    timestamps: true,
    indexes: [
      {
        fields: ['pondId']
      },
      {
        fields: ['fishSpecies']
      },
      {
        fields: ['stockDate']
      },
      {
        fields: ['healthStatus']
      }
    ]
  });

  return FishStock;
};
