module.exports = (sequelize, DataTypes) => {
  const CropCycle = sequelize.define('CropCycle', {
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
    cycleName: {
      type: DataTypes.STRING(200),
      allowNull: false,
      validate: {
        notEmpty: true
      }
    },
    season: {
      type: DataTypes.ENUM('belg', 'meher', 'year_round'),
      allowNull: false
    },
    year: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: {
        min: 2020,
        max: 2030
      }
    },
    plantingDate: {
      type: DataTypes.DATEONLY,
      allowNull: false
    },
    expectedHarvestDate: {
      type: DataTypes.DATEONLY,
      allowNull: true
    },
    actualHarvestDate: {
      type: DataTypes.DATEONLY,
      allowNull: true
    },
    areaPlanted: {
      type: DataTypes.DECIMAL(8, 2),
      allowNull: false,
      validate: {
        min: 0
      }
    },
    areaUnit: {
      type: DataTypes.ENUM('hectare', 'acre', 'square_meter'),
      defaultValue: 'hectare',
      allowNull: false
    },
    seedQuantity: {
      type: DataTypes.DECIMAL(8, 2),
      allowNull: true,
      comment: 'Seed quantity in kg'
    },
    seedCost: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: true,
      comment: 'Seed cost in ETB'
    },
    fertilizerQuantity: {
      type: DataTypes.DECIMAL(8, 2),
      allowNull: true,
      comment: 'Fertilizer quantity in kg'
    },
    fertilizerCost: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: true,
      comment: 'Fertilizer cost in ETB'
    },
    pesticideQuantity: {
      type: DataTypes.DECIMAL(8, 2),
      allowNull: true,
      comment: 'Pesticide quantity in liters'
    },
    pesticideCost: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: true,
      comment: 'Pesticide cost in ETB'
    },
    irrigationCost: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: true,
      comment: 'Irrigation cost in ETB'
    },
    laborCost: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: true,
      comment: 'Labor cost in ETB'
    },
    otherCosts: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: true,
      comment: 'Other costs in ETB'
    },
    expectedYield: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: true,
      comment: 'Expected yield in kg'
    },
    actualYield: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: true,
      comment: 'Actual yield in kg'
    },
    yieldPerHectare: {
      type: DataTypes.DECIMAL(8, 2),
      allowNull: true,
      comment: 'Yield per hectare in kg'
    },
    sellingPrice: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: true,
      comment: 'Selling price per kg in ETB'
    },
    totalRevenue: {
      type: DataTypes.DECIMAL(12, 2),
      allowNull: true,
      comment: 'Total revenue in ETB'
    },
    profit: {
      type: DataTypes.DECIMAL(12, 2),
      allowNull: true,
      comment: 'Profit in ETB'
    },
    status: {
      type: DataTypes.ENUM('planned', 'planted', 'growing', 'harvesting', 'harvested', 'completed', 'failed'),
      defaultValue: 'planned',
      allowNull: false
    },
    notes: {
      type: DataTypes.TEXT,
      allowNull: true
    },
    weatherImpact: {
      type: DataTypes.JSON,
      allowNull: true,
      comment: 'Weather impact data'
    },
    pestDiseaseImpact: {
      type: DataTypes.JSON,
      allowNull: true,
      comment: 'Pest and disease impact data'
    },
    aiRecommendations: {
      type: DataTypes.JSON,
      allowNull: true,
      comment: 'AI-generated recommendations'
    }
  }, {
    tableName: 'CropCycles',
    timestamps: true,
    paranoid: true,
    indexes: [
      {
        fields: ['farmId']
      },
      {
        fields: ['cropId']
      },
      {
        fields: ['season', 'year']
      },
      {
        fields: ['status']
      },
      {
        fields: ['plantingDate']
      }
    ]
  });

  return CropCycle;
};
