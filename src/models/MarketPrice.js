module.exports = (sequelize, DataTypes) => {
  const MarketPrice = sequelize.define('MarketPrice', {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },
    regionId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'Regions',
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
    marketName: {
      type: DataTypes.STRING(200),
      allowNull: false,
      validate: {
        notEmpty: true
      }
    },
    marketLocation: {
      type: DataTypes.STRING(200),
      allowNull: true
    },
    date: {
      type: DataTypes.DATEONLY,
      allowNull: false,
      defaultValue: DataTypes.NOW
    },
    price: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
      validate: {
        min: 0
      },
      comment: 'Price per kg in ETB'
    },
    unit: {
      type: DataTypes.ENUM('kg', 'quintal', 'ton', 'piece', 'dozen', 'liter'),
      defaultValue: 'kg',
      allowNull: false
    },
    quality: {
      type: DataTypes.ENUM('grade_a', 'grade_b', 'grade_c', 'mixed', 'organic'),
      allowNull: true
    },
    variety: {
      type: DataTypes.STRING(100),
      allowNull: true
    },
    supply: {
      type: DataTypes.ENUM('abundant', 'sufficient', 'limited', 'scarce'),
      allowNull: true
    },
    demand: {
      type: DataTypes.ENUM('high', 'medium', 'low'),
      allowNull: true
    },
    source: {
      type: DataTypes.ENUM('market_survey', 'farmer_report', 'trader_report', 'api'),
      allowNull: false,
      defaultValue: 'market_survey'
    },
    reporterName: {
      type: DataTypes.STRING(200),
      allowNull: true
    },
    reporterPhone: {
      type: DataTypes.STRING(20),
      allowNull: true
    },
    notes: {
      type: DataTypes.TEXT,
      allowNull: true
    },
    isVerified: {
      type: DataTypes.BOOLEAN,
      defaultValue: false
    },
    verifiedBy: {
      type: DataTypes.UUID,
      allowNull: true,
      references: {
        model: 'Users',
        key: 'id'
      }
    },
    verifiedAt: {
      type: DataTypes.DATE,
      allowNull: true
    },
    trend: {
      type: DataTypes.ENUM('increasing', 'decreasing', 'stable'),
      allowNull: true
    },
    priceChange: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: true,
      comment: 'Price change from previous period in ETB'
    },
    priceChangePercent: {
      type: DataTypes.DECIMAL(5, 2),
      allowNull: true,
      comment: 'Price change percentage'
    }
  }, {
    tableName: 'MarketPrices',
    timestamps: true,
    indexes: [
      {
        fields: ['regionId']
      },
      {
        fields: ['cropId']
      },
      {
        fields: ['date']
      },
      {
        fields: ['marketName']
      },
      {
        fields: ['price']
      },
      {
        fields: ['isVerified']
      }
    ]
  });

  return MarketPrice;
};
