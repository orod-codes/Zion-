module.exports = (sequelize, DataTypes) => {
  const Crop = sequelize.define('Crop', {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },
    name: {
      type: DataTypes.STRING(100),
      allowNull: false,
      validate: {
        notEmpty: true,
        len: [2, 100]
      }
    },
    scientificName: {
      type: DataTypes.STRING(200),
      allowNull: true
    },
    localName: {
      type: DataTypes.STRING(100),
      allowNull: true,
      comment: 'Local name in Amharic, Oromo, etc.'
    },
    category: {
      type: DataTypes.ENUM(
        'cereal', 'legume', 'vegetable', 'fruit', 'spice', 'oil_crop', 
        'fiber_crop', 'root_crop', 'forage', 'cash_crop'
      ),
      allowNull: false
    },
    variety: {
      type: DataTypes.STRING(100),
      allowNull: true
    },
    season: {
      type: DataTypes.ENUM('belg', 'meher', 'yearround'),
      allowNull: false,
      comment: 'Belg (short rains), Meher (long rains), Year-round'
    },
    plantingSeason: {
      type: DataTypes.ENUM('jan', 'feb', 'mar', 'apr', 'may', 'jun', 
                          'jul', 'aug', 'sep', 'oct', 'nov', 'dec'),
      allowNull: true
    },
    harvestingSeason: {
      type: DataTypes.ENUM('jan', 'feb', 'mar', 'apr', 'may', 'jun', 
                          'jul', 'aug', 'sep', 'oct', 'nov', 'dec'),
      allowNull: true
    },
    growthPeriod: {
      type: DataTypes.INTEGER,
      allowNull: true,
      comment: 'Growth period in days'
    },
    waterRequirement: {
      type: DataTypes.ENUM('low', 'medium', 'high'),
      allowNull: true
    },
    soilType: {
      type: DataTypes.ENUM(
        'clay', 'sandy', 'loamy', 'silty', 'peaty', 'chalky', 'black_cotton', 'red_soil'
      ),
      allowNull: true
    },
    soilPhMin: {
      type: DataTypes.DECIMAL(3, 1),
      allowNull: true
    },
    soilPhMax: {
      type: DataTypes.DECIMAL(3, 1),
      allowNull: true
    },
    temperatureMin: {
      type: DataTypes.DECIMAL(5, 2),
      allowNull: true,
      comment: 'Minimum temperature in Celsius'
    },
    temperatureMax: {
      type: DataTypes.DECIMAL(5, 2),
      allowNull: true,
      comment: 'Maximum temperature in Celsius'
    },
    rainfallMin: {
      type: DataTypes.INTEGER,
      allowNull: true,
      comment: 'Minimum rainfall in mm'
    },
    rainfallMax: {
      type: DataTypes.INTEGER,
      allowNull: true,
      comment: 'Maximum rainfall in mm'
    },
    altitudeMin: {
      type: DataTypes.INTEGER,
      allowNull: true,
      comment: 'Minimum altitude in meters'
    },
    altitudeMax: {
      type: DataTypes.INTEGER,
      allowNull: true,
      comment: 'Maximum altitude in meters'
    },
    yieldPerHectare: {
      type: DataTypes.DECIMAL(8, 2),
      allowNull: true,
      comment: 'Expected yield per hectare in kg'
    },
    marketPrice: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: true,
      comment: 'Current market price per kg in ETB'
    },
    nutritionalValue: {
      type: DataTypes.JSON,
      allowNull: true,
      comment: 'Nutritional information per 100g'
    },
    commonPests: {
      type: DataTypes.JSON,
      allowNull: true,
      comment: 'Array of common pests'
    },
    commonDiseases: {
      type: DataTypes.JSON,
      allowNull: true,
      comment: 'Array of common diseases'
    },
    isActive: {
      type: DataTypes.BOOLEAN,
      defaultValue: true
    }
  }, {
    tableName: 'Crops',
    timestamps: true,
    indexes: [
      {
        fields: ['category']
      },
      {
        fields: ['season']
      },
      {
        fields: ['isActive']
      },
      {
        fields: ['name']
      }
    ]
  });

  return Crop;
};
