module.exports = (sequelize, DataTypes) => {
  const FeedingLog = sequelize.define('FeedingLog', {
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
    fishStockId: {
      type: DataTypes.UUID,
      allowNull: true,
      references: {
        model: 'FishStocks',
        key: 'id'
      }
    },
    feedingDate: {
      type: DataTypes.DATE,
      allowNull: false
    },
    feedType: {
      type: DataTypes.STRING(100),
      allowNull: false,
      validate: {
        notEmpty: true
      }
    },
    feedBrand: {
      type: DataTypes.STRING(100),
      allowNull: true
    },
    feedQuantity: {
      type: DataTypes.DECIMAL(8, 3),
      allowNull: false,
      comment: 'Feed quantity in kg'
    },
    proteinContent: {
      type: DataTypes.DECIMAL(5, 2),
      allowNull: true,
      comment: 'Protein content percentage'
    },
    feedingTime: {
      type: DataTypes.TIME,
      allowNull: true
    },
    feedingMethod: {
      type: DataTypes.ENUM('manual', 'automatic', 'demand_feeder'),
      allowNull: false
    },
    feedingFrequency: {
      type: DataTypes.INTEGER,
      allowNull: true,
      comment: 'Times per day'
    },
    feedConversionRatio: {
      type: DataTypes.DECIMAL(5, 2),
      allowNull: true,
      comment: 'FCR for this feeding'
    },
    fishResponse: {
      type: DataTypes.ENUM('excellent', 'good', 'fair', 'poor'),
      allowNull: true,
      comment: 'How fish responded to feeding'
    },
    leftoverFeed: {
      type: DataTypes.DECIMAL(8, 3),
      allowNull: true,
      comment: 'Leftover feed in kg'
    },
    waterTemperature: {
      type: DataTypes.DECIMAL(5, 2),
      allowNull: true,
      comment: 'Water temperature during feeding'
    },
    weatherCondition: {
      type: DataTypes.ENUM('sunny', 'cloudy', 'rainy', 'stormy'),
      allowNull: true
    },
    cost: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: true,
      comment: 'Cost of feed in ETB'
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
    tableName: 'FeedingLogs',
    timestamps: true,
    indexes: [
      {
        fields: ['pondId']
      },
      {
        fields: ['fishStockId']
      },
      {
        fields: ['feedingDate']
      },
      {
        fields: ['feedType']
      }
    ]
  });

  return FeedingLog;
};
