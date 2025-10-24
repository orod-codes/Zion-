module.exports = (sequelize, DataTypes) => {
  const Region = sequelize.define('Region', {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },
    name: {
      type: DataTypes.STRING(100),
      allowNull: false,
      unique: true,
      validate: {
        notEmpty: true
      }
    },
    nameAmharic: {
      type: DataTypes.STRING(100),
      allowNull: true
    },
    nameOromo: {
      type: DataTypes.STRING(100),
      allowNull: true
    },
    code: {
      type: DataTypes.STRING(10),
      allowNull: false,
      unique: true
    },
    capital: {
      type: DataTypes.STRING(100),
      allowNull: true
    },
    area: {
      type: DataTypes.DECIMAL(12, 2),
      allowNull: true,
      comment: 'Area in square kilometers'
    },
    population: {
      type: DataTypes.INTEGER,
      allowNull: true
    },
    latitude: {
      type: DataTypes.DECIMAL(10, 8),
      allowNull: true
    },
    longitude: {
      type: DataTypes.DECIMAL(11, 8),
      allowNull: true
    },
    altitude: {
      type: DataTypes.INTEGER,
      allowNull: true,
      comment: 'Average altitude in meters'
    },
    climate: {
      type: DataTypes.ENUM('tropical', 'subtropical', 'temperate', 'alpine'),
      allowNull: true
    },
    rainfall: {
      type: DataTypes.INTEGER,
      allowNull: true,
      comment: 'Average annual rainfall in mm'
    },
    temperature: {
      type: DataTypes.DECIMAL(5, 2),
      allowNull: true,
      comment: 'Average temperature in Celsius'
    },
    soilTypes: {
      type: DataTypes.JSON,
      allowNull: true,
      comment: 'Array of predominant soil types'
    },
    mainCrops: {
      type: DataTypes.JSON,
      allowNull: true,
      comment: 'Array of main crops grown'
    },
    isActive: {
      type: DataTypes.BOOLEAN,
      defaultValue: true
    }
  }, {
    tableName: 'Regions',
    timestamps: true,
    indexes: [
      {
        unique: true,
        fields: ['code']
      },
      {
        fields: ['isActive']
      }
    ]
  });

  return Region;
};
